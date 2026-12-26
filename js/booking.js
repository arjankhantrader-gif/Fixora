
async function saveBooking(booking) {
  try {
    await db.collection("bookings").add({
      name: booking.name,
      phone: booking.phone,
      service: booking.service,
      address: booking.address,
      problem: booking.problem,
      status: "New",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    return { success: true };
  } catch (error) {
    console.error("Booking Error:", error);
    return { success: false, message: error.message };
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
      showMessage(
        "Booking submitted successfully!",
        "आपकी बुकिंग सफलतापूर्वक जमा हो गई है!"
      );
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
