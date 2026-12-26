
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

  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const booking = {
      name: document.getElementById("customerName").value.trim(),
      phone: document.getElementById("customerPhone").value.trim(),
      service: document.getElementById("customerService").value,
      address: document.getElementById("customerAddress").value.trim(),
      problem: document.getElementById("customerProblem").value.trim()
    };

    if (!booking.name || !booking.phone || !booking.service ||
        !booking.address || !booking.problem) {
      message.textContent = "Please fill in all fields.";
      return;
    }

    if (!/^[0-9]{10}$/.test(booking.phone)) {
      message.textContent = "Enter a valid 10-digit phone number.";
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;

    message.textContent = "Submitting your booking...";

    const result = await saveBooking(booking);

    if (result.success) {
      message.textContent = "Booking submitted successfully!";
      form.reset();
    } else {
      message.textContent = "Booking failed. Please try again.";
    }

    if (submitButton) submitButton.disabled = false;
  });
});
