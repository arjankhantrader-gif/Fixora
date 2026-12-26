
async function saveBooking(booking) {
  try {
    if (!window.db) {
      throw new Error("Firebase is not connected.");
    }

    await db.collection("bookings").add({
      name: booking.name.trim(),
      phone: booking.phone.trim(),
      service: booking.service,
      address: booking.address.trim(),
      problem: booking.problem.trim(),
      status: "New",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    return {
      success: true,
      message: "Booking submitted successfully!"
    };

  } catch (error) {
    console.error("FIXORA booking error:", error);

    return {
      success: false,
      message: "Booking could not be submitted. Please try again."
    };
  }
}
