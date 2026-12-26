
const ADMIN_UID = "tk8VAnpdafgKLDtxgo3Jlq6HtZX2";

document.addEventListener("DOMContentLoaded", () => {
  const bookingList = document.getElementById("bookingList");
  const message = document.getElementById("dashboardMessage");
  const totalBookings = document.getElementById("totalBookings");
  const logoutButton = document.getElementById("logoutButton");

  let unsubscribeBookings = null;

  function showMessage(text) {
    message.textContent = text;
  }

  auth.onAuthStateChanged(async (user) => {
    if (!user || user.uid !== ADMIN_UID) {
      if (user) await auth.signOut();
      window.location.href = "admin.html";
      return;
    }

    showMessage("Loading bookings...");

    unsubscribeBookings = db.collection("bookings")
      .onSnapshot((snapshot) => {

        bookingList.replaceChildren();
        totalBookings.textContent = snapshot.size;

        if (snapshot.empty) {
          showMessage("No customer bookings yet.");
          return;
        }

        showMessage("");

        const bookings = snapshot.docs.sort((a, b) => {
          const dateA = a.data().createdAt?.toMillis?.() || 0;
          const dateB = b.data().createdAt?.toMillis?.() || 0;
          return dateB - dateA;
        });

        bookings.forEach((doc) => {
          const data = doc.data();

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

          // CUSTOMER LOCATION
          const locationTitle = document.createElement("p");
          locationTitle.textContent = "Customer Location:";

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
            locationButton.href = "#";
            locationButton.style.color = "#c5a46d";

            locationButton.addEventListener("click", (event) => {
              event.preventDefault();
              alert(
                "Customer location is not available. Customer may have denied location permission or this is an older booking."
              );
            });
          }

          const statusLabel = document.createElement("label");
          statusLabel.textContent = "Update Status: ";

          const statusSelect = document.createElement("select");

          ["New", "In Progress", "Completed"].forEach((status) => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            statusSelect.appendChild(option);
          });

          statusSelect.value = data.status || "New";

          statusSelect.addEventListener("change", async () => {
            const newStatus = statusSelect.value;
            const oldStatus = data.status || "New";

            statusSelect.disabled = true;

            try {
              const batch = db.batch();

              batch.update(
                db.collection("bookings").doc(doc.id),
                { status: newStatus }
              );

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

              alert(
                "Status update failed. Please check Firebase Rules."
              );

              statusSelect.value = oldStatus;
            }

            statusSelect.disabled = false;
          });

          const whatsapp = document.createElement("a");

          whatsapp.textContent = "Contact on WhatsApp";

          whatsapp.href =
            "https://wa.me/91" +
            encodeURIComponent(data.phone || "");

          whatsapp.target = "_blank";
          whatsapp.rel = "noopener noreferrer";

          card.append(
            title,
            details,
            date,
            locationTitle,
            locationButton,
            document.createElement("br"),
            statusLabel,
            statusSelect,
            document.createElement("br"),
            whatsapp
          );

          bookingList.appendChild(card);
        });

      }, (error) => {
        console.error("Booking Load Error:", error);
        showMessage(
          "Unable to load bookings. Check Firestore Rules."
        );
      });
  });

  logoutButton.addEventListener("click", async () => {
    try {
      if (unsubscribeBookings) {
        unsubscribeBookings();
      }

      await auth.signOut();
      window.location.href = "admin.html";

    } catch (error) {
      console.error(error);
      alert("Logout failed.");
    }
  });
});
