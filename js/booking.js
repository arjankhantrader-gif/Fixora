
function generateTrackingId() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const randomValues = new Uint8Array(20);

  crypto.getRandomValues(randomValues);

  return Array.from(randomValues)
    .map(value => chars[value % chars.length])
    .join("");
}

async function saveBooking(booking) {
  try {
    const trackingId = generateTrackingId();

    const bookingRef = db.collection("bookings").doc();
    const trackingRef = db.collection("tracking").doc(trackingId);

    const batch = db.batch();

    batch.set(bookingRef, {
      name: booking.name,
      phone: booking.phone,
      phoneE164: "+91" + booking.phone,
      trackingId: trackingId,
      service: booking.service,
      address: booking.address,
      problem: booking.problem,
      status: "New",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    batch.set(trackingRef, {
      service: booking.service,
      status: "New",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    await batch.commit();

    return {
      success: true,
      trackingId: trackingId
    };

  } catch (error) {
    console.error("Booking Error:", error);

    return {
      success: false,
      message: error.message
    };
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookingForm");
  const message = document.getElementById("bookingMessage");

  if (!form || !message) return;

  function isHindi() {
    return localStorage.getItem("fixoraLanguage") === "hi";
  }

  function showMessage(english, hindi) {
    message.textContent = isHindi() ? hindi : english;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const booking = {
      name: document.getElementById("customerName").value.trim(),
      phone: document.getElementById("customerPhone").value.trim(),
      service: document.getElementById("customerService").value,
      address: document.getElementById("customerAddress").value.trim(),
      problem: document.getElementById("customerProblem").value.trim()
    };

    if (
      !booking.name ||
      !booking.phone ||
      !booking.service ||
      !booking.address ||
      !booking.problem
    ) {
      showMessage(
        "Please fill in all fields.",
        "कृपया सभी जानकारी भरें।"
      );
      return;
    }

    if (!/^[0-9]{10}$/.test(booking.phone)) {
      showMessage(
        "Enter a valid 10-digit phone number.",
        "कृपया सही 10 अंकों का मोबाइल नंबर डालें।"
      );
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');

    if (submitButton) submitButton.disabled = true;

    showMessage(
      "Submitting your booking...",
      "आपकी बुकिंग जमा हो रही है..."
    );

    const result = await saveBooking(booking);

    if (result.success) {
      const trackingId = result.trackingId;

      showMessage(
        "Booking successful! Your Tracking ID: " + trackingId,
        "बुकिंग सफल! आपकी ट्रैकिंग आईडी: " + trackingId
      );

      const whatsapp = document.createElement("a");

      whatsapp.href =
        "https://wa.me/7900728170?text=" +
        encodeURIComponent(
          "Hello FIXORA, my booking is submitted. My Tracking ID is: " +
          trackingId
        );

      whatsapp.target = "_blank";
      whatsapp.rel = "noopener noreferrer";
      whatsapp.textContent = isHindi()
        ? " WhatsApp पर भेजें"
        : " Send on WhatsApp";

      message.appendChild(document.createElement("br"));
      message.appendChild(whatsapp);

      form.reset();

    } else {
      showMessage(
        "Booking failed. Please try again.",
        "बुकिंग जमा नहीं हुई। कृपया दोबारा कोशिश करें।"
      );
    }

    if (submitButton) submitButton.disabled = false;
  });
});
