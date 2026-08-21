import React, { useState } from "react";
import PropTypes from "prop-types";
import { validateBooking } from "../utils/validateBooking";
import "./BookingForm.css";

/**
 * BookingForm
 * -----------
 * Renders the "reserve a table" form for Little Lemon.
 *
 * Props:
 *  - availableTimes: string[]   list of bookable time slots
 *  - dispatchOnDateChange: fn   called when the date changes, so the
 *                               parent can refresh availableTimes
 *  - submitForm: fn             called with the validated form data
 *                               when the user successfully submits
 */
function BookingForm({ availableTimes, dispatchOnDateChange, submitForm }) {
  const todayISO = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 1,
    occasion: "",
  });
  const [errors, setErrors] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    if (name === "date") {
      dispatchOnDateChange({ type: "UPDATE_TIMES", date: value });
    }

    // Re-validate live once the user has already tried to submit once,
    // so error messages clear as soon as they're fixed.
    if (submitAttempted) {
      setErrors(validateBooking(updated));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitAttempted(true);
    const validationErrors = validateBooking(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      submitForm(formData);
    }
  };

  const isFormValid = Object.keys(validateBooking(formData)).length === 0;

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="booking-form-heading"
    >
      <h2 id="booking-form-heading">Reserve a Table</h2>

      <div className="form-field">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          name="date"
          min={todayISO}
          value={formData.date}
          onChange={handleChange}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.date)}
          aria-describedby={errors.date ? "date-error" : undefined}
        />
        {errors.date && (
          <span className="error-message" id="date-error" role="alert">
            {errors.date}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.time)}
          aria-describedby={errors.time ? "time-error" : undefined}
        >
          <option value="">Select a time</option>
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {errors.time && (
          <span className="error-message" id="time-error" role="alert">
            {errors.time}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          name="guests"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.guests)}
          aria-describedby={errors.guests ? "guests-error" : undefined}
        />
        {errors.guests && (
          <span className="error-message" id="guests-error" role="alert">
            {errors.guests}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={formData.occasion}
          onChange={handleChange}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.occasion)}
          aria-describedby={errors.occasion ? "occasion-error" : undefined}
        >
          <option value="">Select an occasion</option>
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Engagement">Engagement</option>
          <option value="Other">Other</option>
        </select>
        {errors.occasion && (
          <span className="error-message" id="occasion-error" role="alert">
            {errors.occasion}
          </span>
        )}
      </div>

      <button type="submit" className="submit-btn" disabled={submitAttempted && !isFormValid}>
        Make Your Reservation
      </button>
    </form>
  );
}

BookingForm.propTypes = {
  availableTimes: PropTypes.arrayOf(PropTypes.string).isRequired,
  dispatchOnDateChange: PropTypes.func.isRequired,
  submitForm: PropTypes.func.isRequired,
};

export default BookingForm;
