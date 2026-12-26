
const ADMIN_UID = "tk8VAnpdafgKLDtxgo3Jlq6HtZX2";

document.addEventListener("DOMContentLoaded", () => {
  const bookingList = document.getElementById("bookingList");
  const message = document.getElementById("dashboardMessage");

  let allBookings = [];

  const money = value =>
    "₹" + Number(value || 0).toLocaleString("en-IN");

  const safe = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));

  function showMessage(text) {
    if (message) message.textContent = text;
  }

  function updateSummary() {
    const completed = allBookings.filter(
      b => b.status === "Completed"
    ).length;

    const pending = allBookings.length - completed;

    const earnings = allBookings
      .filter(b => b.paymentStatus === "Paid")
      .reduce((sum, b) => sum + Number(b.price || 0), 0);

    const unpaid = allBookings
      .filter(b => b.paymentStatus !== "Paid")
      .reduce((sum, b) => sum + Number(b.price || 0), 0);

    document.getElementById("totalBookings").textContent =
      allBookings.length;

    document.getElementById("completedBookings").textContent =
      completed;

    document.getElementById("pendingBookings").textContent =
      pending;

    document.getElementById("totalEarnings").textContent =
      money(earnings);

    document.getElementById("pendingPayments").textContent =
      money(unpaid);
  }

  function renderBookings() {
    updateSummary();

    const search = (
      document.getElementById("bookingSearch")?.value || ""
    ).toLowerCase();

    const statusFilter =
      document.getElementById("bookingFilter")?.value || "All";

    const paymentFilter =
      document.getElementById("paymentFilter")?.value || "All";

    const filtered = allBookings.filter(b => {
      const searchText = [
        b.name, b.phone, b.trackingId, b.service
      ].join(" ").toLowerCase();

      const matchesSearch = searchText.includes(search);
      const matchesStatus =
        statusFilter === "All" || b.status === statusFilter;

      const matchesPayment =
        paymentFilter === "All" ||
        (b.paymentStatus || "Unpaid") === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });

    if (!filtered.length) {
      bookingList.innerHTML = "<p>No bookings found.</p>";
      return;
    }

    bookingList.innerHTML = filtered.map(b => {
      const location = b.location;
      let locationHTML = "Location Not Available";

      if (
        location &&
        Number.isFinite(Number(location.latitude)) &&
        Number.isFinite(Number(location.longitude))
      ) {
        const url =
          `https://www.google.com/maps?q=${location.latitude},${location.longitude}`;

        locationHTML =
          `<a href="${url}" target="_blank" rel="noopener">View Customer Location</a>`;
      }

      let date = "Date unavailable";

      if (b.createdAt?.toDate) {
        date = b.createdAt.toDate().toLocaleString("en-IN");
      }

      const phone = String(b.phone || "").replace(/\D/g, "");
      const whatsapp =
        `https://wa.me/91${phone}?text=${encodeURIComponent(
          "Hello, this is FIXORA regarding your service booking. Tracking ID: " +
          (b.trackingId || "")
        )}`;

      return `
        <div class="booking-card"
             style="background:#14233d;color:white;padding:18px;margin:15px 0;border-radius:12px;border:1px solid #c5a46d;">

          <h3>${safe(b.name)}</h3>

          <p><b>Phone:</b> ${safe(b.phone)}</p>
          <p><b>Service:</b> ${safe(b.service)}</p>
          <p><b>Address:</b> ${safe(b.address)}</p>
          <p><b>Problem:</b> ${safe(b.problem)}</p>
          <p><b>Tracking ID:</b> ${safe(b.trackingId)}</p>
          <p><b>Booking Date:</b> ${safe(date)}</p>
          <p><b>Customer Location:</b> ${locationHTML}</p>

          <hr>

          <label>Service Price (₹)</label>
          <input
            type="number"
            min="0"
            step="1"
            id="price-${safe(b.id)}"
            value="${Number(b.price || 0)}"
            placeholder="Enter service price"
            style="width:100%;padding:12px;margin:8px 0;border-radius:6px;"
          >

          <button
            type="button"
            data-action="save-price"
            data-id="${safe(b.id)}"
            style="padding:10px 16px;background:#c5a46d;color:#10100f;border:0;border-radius:6px;">
            Save Price
          </button>

          <p><b>Payment Status:</b></p>
          <select
            data-action="payment"
            data-id="${safe(b.id)}"
            style="width:100%;padding:10px;margin-bottom:12px;">
            <option value="Unpaid" ${(b.paymentStatus || "Unpaid") === "Unpaid" ? "selected" : ""}>Unpaid</option>
            <option value="Paid" ${b.paymentStatus === "Paid" ? "selected" : ""}>Paid</option>
          </select>

          <p><b>Booking Status:</b></p>
          <select
            data-action="status"
            data-id="${safe(b.id)}"
            style="width:100%;padding:10px;margin-bottom:12px;">
            <option value="New" ${b.status === "New" ? "selected" : ""}>New</option>
            <option value="In Progress" ${b.status === "In Progress" ? "selected" : ""}>In Progress</option>
            <option value="Completed" ${b.status === "Completed" ? "selected" : ""}>Completed</option>
          </select>

          <p><b>Current Price:</b> ${money(b.price)}</p>

          <a href="${whatsapp}" target="_blank" rel="noopener"
             style="display:inline-block;background:#25D366;color:white;padding:10px 15px;border-radius:6px;text-decoration:none;">
            Contact on WhatsApp
          </a>
        </div>
      `;
    }).join("");
  }

  // Save service price
  bookingList.addEventListener("click", async event => {
    const button = event.target.closest('[data-action="save-price"]');
    if (!button) return;

    const id = button.dataset.id;
    const input = document.getElementById("price-" + id);
    const price = Number(input?.value);

    if (!Number.isFinite(price) || price < 0) {
      alert("Please enter a valid price.");
      return;
    }

    button.disabled = true;

    try {
      await db.collection("bookings").doc(id).update({
        price: price
      });

      showMessage("Service price saved successfully.");
    } catch (error) {
      console.error(error);
      showMessage("Price save failed: " + error.message);
    }

    button.disabled = false;
  });

  // Update payment and booking status
  bookingList.addEventListener("change", async event => {
    const select = event.target.closest("select[data-action]");
    if (!select) return;

    const id = select.dataset.id;
    const action = select.dataset.action;
    const value = select.value;

    try {
      if (action === "payment") {
        await db.collection("bookings").doc(id).update({
          paymentStatus: value
        });

        showMessage("Payment status updated.");
      }

      if (action === "status") {
        const batch = db.batch();

        batch.update(db.collection("bookings").doc(id), {
          status: value
        });

        const booking = allBookings.find(b => b.id === id);

        if (booking?.trackingId) {
          batch.update(
            db.collection("tracking").doc(booking.trackingId),
            { status: value }
          );
        }

        await batch.commit();
        showMessage("Booking status updated.");
      }
    } catch (error) {
      console.error(error);
      showMessage("Update failed: " + error.message);
    }
  });

  // Search and filters
  ["bookingSearch", "bookingFilter", "paymentFilter"].forEach(id => {
    document.getElementById(id)?.addEventListener(
      id === "bookingSearch" ? "input" : "change",
      renderBookings
    );
  });

  // Admin authentication
  auth.onAuthStateChanged(user => {
    if (!user) {
      window.location.href = "admin.html";
      return;
    }

    if (user.uid !== ADMIN_UID) {
      alert("Access denied. Admin only.");
      auth.signOut();
      return;
    }

    db.collection("bookings")
      .orderBy("createdAt", "desc")
      .onSnapshot(snapshot => {
        allBookings = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        renderBookings();
        showMessage("Dashboard updated successfully.");
      }, error => {
        console.error(error);
        showMessage("Could not load bookings: " + error.message);
      });
  });

  // Logout
  document.getElementById("logoutButton")?.addEventListener(
    "click",
    () => auth.signOut().then(() => {
      window.location.href = "admin.html";
    })
  );
});
