import React, { useReducer } from "react";
import { useNavigate } from "react-router-dom";
import BookingForm from "./BookingForm";
import { initializeTimes, updateTimes } from "../utils/bookingTimes";

/**
 * BookingPage
 * -----------
 * Container component: owns the available-times state (via the
 * bookingTimes reducer) and the submit-to-API logic, and hands
 * both down to the presentational BookingForm.
 */
function BookingPage() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const navigate = useNavigate();

  /**
   * Simulates submitting the reservation to an API.
   * Swap this out for a real fetch() call when a backend is available.
   */
  const submitForm = (formData) => {
    try {
      console.log("Submitting booking:", formData);
      // On success, move the user to the confirmation page.
      navigate("/booking-confirmed");
    } catch (error) {
      console.error("Booking submission failed:", error);
    }
  };

  return (
    <main>
      <BookingForm
        availableTimes={availableTimes}
        dispatchOnDateChange={dispatch}
        submitForm={submitForm}
      />
    </main>
  );
}

export default BookingPage;
