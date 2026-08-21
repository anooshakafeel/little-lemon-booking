import React from "react";

/**
 * ConfirmedBooking
 * ----------------
 * Simple confirmation view shown after a booking is submitted successfully.
 * Kept as its own component so BookingPage stays easy to read and test.
 */
function ConfirmedBooking() {
  return (
    <main className="confirmed-booking" aria-labelledby="confirmed-heading">
      <h1 id="confirmed-heading">Booking Confirmed!</h1>
      <p>Thank you for reserving a table with Little Lemon. We look forward to seeing you.</p>
    </main>
  );
}

export default ConfirmedBooking;
