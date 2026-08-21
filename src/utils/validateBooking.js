/**
 * validateBooking.js
 * -------------------
 * Pure validation function for the booking form. Kept separate from the
 * component so it can be unit-tested without rendering React, and reused
 * for inline field errors.
 *
 * Returns an object where each key is a field name and each value is a
 * human-readable error message. An empty object means the form is valid.
 */
export function validateBooking(formData) {
  const errors = {};
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Date: required, and cannot be in the past
  if (!formData.date) {
    errors.date = "Please choose a reservation date.";
  } else {
    const chosenDate = new Date(formData.date);
    if (chosenDate < today) {
      errors.date = "Reservation date cannot be in the past.";
    }
  }

  // Time: required
  if (!formData.time) {
    errors.time = "Please choose a reservation time.";
  }

  // Guests: required, must be a whole number between 1 and 10
  const guests = Number(formData.guests);
  if (!formData.guests) {
    errors.guests = "Please enter the number of guests.";
  } else if (!Number.isInteger(guests) || guests < 1) {
    errors.guests = "Number of guests must be at least 1.";
  } else if (guests > 10) {
    errors.guests = "For parties larger than 10, please call the restaurant directly.";
  }

  // Occasion: required
  if (!formData.occasion) {
    errors.occasion = "Please select an occasion.";
  }

  return errors;
}
