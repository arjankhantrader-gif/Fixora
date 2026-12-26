
const ADMIN_UID = "tk8VAnpdafgKLDtxgo3Jlq6HtZX2";

document.addEventListener("DOMContentLoaded", () => {
  const bookingList = document.getElementById("bookingList");
  const message = document.getElementById("dashboardMessage");
  const logoutButton = document.getElementById("logoutButton");

  const totalBookings = document.getElementById("totalBookings");
  const completedBookings = document.getElementById("completedBookings");
  const pendingBookings = document.getElementById("pendingBookings");
  const totalEarnings = document.getElementById("totalEarnings");
  const pendingPayments = document.getElementById("pendingPayments");

  const searchInput = document.getElementById("bookingSearch");
  const bookingFilter = document.getElementById("bookingFilter");
  const paymentFilter = document.getElementById("paymentFilter");

  let unsubscribeBookings = null;
  let allBookings = [];

  const money = amount =>
    "₹" + Number(amount || 0).toLocaleString("en-IN");

  function showMessage(text) {
    message.textContent = text;
  }

  function updateSummary() {
    totalBookings.textContent = allBookings.length;

    completedBookings.textContent =
      allBookings.filter(item => item.data.status === "Completed").length;

    pendingBookings.textContent =
      allBookings.filter(item => item.data.status !== "Completed").length;

    const paid = allBookings.reduce((sum, item) => {
      const data = item.data;
      return sum + (
        data.paymentStatus === "Paid"
          ? Number(data.price || 0)
          : 0
      );
    }, 0);

    const unpaid = allBookings.reduce((sum, item) => {
      const data = item.data;
      return sum + (
        data.paymentStatus !== "Paid"
          ? Number(data.price || 0)
          : 0
      );
    }, 0);

    totalEarnings.textContent = money(paid);
    pendingPayments.textContent = money(unpaid);
  }

  function renderBookings() {
    bookingList.replaceChildren();

    const search = (searchInput.value || "").trim().toLowerCase();
    const status = bookingFilter.value;
    const payment = paymentFilter.value;

    const filtered = allBookings.filter(({ data }) => {
      const matchesSearch =
        (data.name || "").toLowerCase().includes(search) ||
        (data.phone || "").includes(search) ||
        (data.trackingId || "").toLowerCase().includes(search);

      const matchesStatus =
        status === "All" || data.status === status;

      const matchesPayment =
        payment === "All" ||
        (payment === "Paid" && data.paymentStatus === "Paid") ||
        (payment === "Unpaid" && data.paymentStatus !== "Paid");

      return matchesSearch && matchesStatus && matchesPayment;
    });

    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "No matching bookings found.";
      bookingList.appendChild(empty);
      return;
    }

    filtered.forEach(({ id, data }) => {
      const card = document.createElement("div");
      card.className = "booking";

      const title = document.createElement("h3");
      title.textContent = data.name || "Customer";

      const details = document.createElement("p");
      details.textContent =
        "Phone: " + (data.phone || "") +
        "\nService: " + (data.service || "") +
        "\nAddress: " + (data.address || "") +
        "\nProblem: " + (data.problem || "") +
        "\nTracking ID: " + (data.trackingId || "Not available") +
        "\nStatus: " + (data.status || "New");

      details.style.whiteSpace = "pre-line";

      const date = document.createElement("p");
      const timestamp = data.createdAt?.toDate?.();

      date.textContent = timestamp
        ? "Date: " + timestamp.toLocaleString()
        : "Date: Not available";

      // LOCATION BUTTON
      const locationButton = document.createElement("a");
      const location = data.location;

      if (
        location &&
        Number.isFinite(location.latitude) &&
        Number.isFinite(location.longitude) &&
        location.latitude >= -90 &&
        location.latitude <= 90 &&
        location.longitude >= -180 &&
        location.longitude <= 180
      ) {
        locationButton.textContent = "📍 View Location on Google Maps";
        locationButton.href =
          "https://www.google.com/maps?q=" +
          location.latitude + "," + location.longitude;

        locationButton.target = "_blank";
        locationButton.rel = "noopener noreferrer";
      } else {
        locationButton.textContent = "Location Not Available";
      }

      // SERVICE PRICE
      const priceLabel = document.createElement("label");
      priceLabel.textContent = "Service Price (₹):";

      const priceInput = document.createElement("input");
      priceInput.type = "number";
      priceInput.min = "0";
      priceInput.step = "1";
      priceInput.placeholder = "Enter service price";
      priceInput.value = data.price ?? "";
      priceInput.style.display = "block";
      priceInput.style.width = "100%";
      priceInput.style.margin = "8px 0";

      const savePriceButton = document.createElement("button");
      savePriceButton.textContent = "Save Price";

      savePriceButton.addEventListener("click", async () => {
        const price = Number(priceInput.value);

        if (
          priceInput.value.trim() === "" ||
          !Number.isSafeInteger(price) ||
          price < 0
        ) {
          alert("Please enter a valid price in rupees.");
          return;
        }

        savePriceButton.disabled = true;

        try {
          await db.collection("bookings").doc(id).update({
            price: price
          });

          alert("Service price saved successfully.");
        } catch (error) {
          console.error("Price Save Error:", error);
          alert("Price save failed. Please try again.");
        } finally {
          savePriceButton.disabled = false;
        }
      });

      // PAYMENT STATUS
      const paymentLabel = document.createElement("label");
      paymentLabel.textContent = "Payment Status:";

      const paymentSelect = document.createElement("select");

      ["Unpaid", "Paid"].forEach(value => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        paymentSelect.appendChild(option);
      });

      paymentSelect.value =
        data.paymentStatus === "Paid" ? "Paid" : "Unpaid";

      paymentSelect.addEventListener("change", async () => {
        const newPayment = paymentSelect.value;
        paymentSelect.disabled = true;

        try {
          await db.collection("bookings").doc(id).update({
            paymentStatus: newPayment
          });

          alert("Payment status updated.");
        } catch (error) {
          console.error("Payment Update Error:", error);
          alert("Payment update failed.");
          paymentSelect.value =
            data.paymentStatus === "Paid" ? "Paid" : "Unpaid";
        } finally {
          paymentSelect.disabled = false;
        }
      });

      // BOOKING STATUS
      const statusLabel = document.createElement("label");
      statusLabel.textContent = "Update Booking Status:";

      const statusSelect = document.createElement("select");

      ["New", "In Progress", "Completed"].forEach(value => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        statusSelect.appendChild(option);
      });

      statusSelect.value = data.status || "New";

      statusSelect.addEventListener("change", async () => {
        const oldStatus = data.status || "New";
        const newStatus = statusSelect.value;
        statusSelect.disabled = true;

        try {
          const batch = db.batch();

          batch.update(db.collection("bookings").doc(id), {
            status: newStatus
          });

          if (data.trackingId) {
            batch.update(
              db.collection("tracking").doc(data.trackingId),
              { status: newStatus }
            );
          }

          await batch.commit();
          alert("Booking status updated successfully.");

        } catch (error) {
          console.error("Status Update Error:", error);
          alert("Status update failed.");
          statusSelect.value = oldStatus;
        } finally {
          statusSelect.disabled = false;
        }
      });

      // WHATSAPP
      const whatsapp = document.createElement("a");
      whatsapp.textContent = "Contact on WhatsApp";
      whatsapp.href =
        "https://wa.me/91" + encodeURIComponent(data.phone || "");
      whatsapp.target = "_blank";
      whatsapp.rel = "noopener noreferrer";

      card.append(
        title,
        details,
        date,
        document.createElement("hr"),
        locationButton,
        document.createElement("br"),
        priceLabel,
        priceInput,
        savePriceButton,
        document.createElement("br"),
        paymentLabel,
        paymentSelect,
        document.createElement("br"),
        statusLabel,
        statusSelect,
        document.createElement("br"),
        whatsapp
      );

      bookingList.appendChild(card);
    });
  }

  auth.onAuthStateChanged(async user => {
    if (!user || user.uid !== ADMIN_UID) {
      if (user) await auth.signOut();
      window.location.href = "admin.html";
      return;
    }

    showMessage("Loading bookings...");

    unsubscribeBookings = db.collection("bookings")
      .onSnapshot(snapshot => {
        allBookings = snapshot.docs.map(doc => ({
          id: doc.id,
          data: doc.data()
        }));

        allBookings.sort((a, b) => {
          const dateA = a.data.createdAt?.toMillis?.() || 0;
          const dateB = b.data.createdAt?.toMillis?.() || 0;
          return dateB - dateA;
        });

        updateSummary();
        renderBookings();
        showMessage("");
      }, error => {
        console.error("Booking Load Error:", error);
        showMessage("Unable to load bookings. Check Firestore Rules.");
      });
  });

  searchInput.addEventListener("input", renderBookings);
  bookingFilter.addEventListener("change", renderBookings);
  paymentFilter.addEventListener("change", renderBookings);

  logoutButton.addEventListener("click", async () => {
    try {
      if (unsubscribeBookings) unsubscribeBookings();

      await auth.signOut();
      window.location.href = "admin.html";
    } catch (error) {
      console.error(error);
      alert("Logout failed.");
    }
  });
});
