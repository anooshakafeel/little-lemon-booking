# Little Lemon – Table Booking App

A React web app for the Little Lemon restaurant that lets customers reserve
a table online. Built as the capstone project for the Meta Front-End
Developer Certificate on Coursera.

## Features

- **Booking form** with date, time, number of guests, and occasion fields
- **Client-side validation** with accessible, inline error messages
- **Dynamic time slots** managed via a `useReducer` hook
- **Confirmation page** shown after a successful booking
- **Accessibility**: semantic HTML, associated `<label>`s, `aria-required`,
  `aria-invalid`, `aria-describedby`, and `role="alert"` on error messages
- **Unit tests** for validation logic, the times reducer, and the form
  component (React Testing Library + Jest)

## Tech Stack

- React 18 (functional components + hooks)
- React Router v6
- Jest & React Testing Library

## Project Structure

```
little-lemon-booking/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── BookingForm.js       # Presentational form component
│   │   ├── BookingForm.css
│   │   ├── BookingPage.js       # Container: owns state, submit logic
│   │   └── ConfirmedBooking.js  # Confirmation screen
│   ├── utils/
│   │   ├── bookingTimes.js      # initializeTimes / updateTimes reducer
│   │   └── validateBooking.js   # Pure validation function
│   ├── __tests__/
│   │   ├── BookingForm.test.js
│   │   ├── bookingTimes.test.js
│   │   └── validateBooking.test.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or later
- npm (comes with Node.js)

### Installation

```bash
git clone <your-repo-url>
cd little-lemon-booking
npm install
```

### Run the app locally

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### Run the tests

```bash
npm test
```

This runs all unit tests in watch mode. Press `a` to run the full suite once.

### Build for production

```bash
npm run build
```

Outputs an optimized production build to the `build/` folder.

## How Booking Works

1. The customer picks a date — this dispatches `UPDATE_TIMES` to refresh
   the list of available time slots.
2. They select a time, number of guests, and an occasion.
3. On submit, `validateBooking()` checks all fields (required fields,
   no past dates, guest count between 1–10).
4. If valid, the data is passed to `submitForm()` (currently logged to the
   console as a stand-in for a real API call) and the user is redirected
   to `/booking-confirmed`.
5. If invalid, inline error messages appear next to the relevant fields.

## Known Edge Cases Handled

- Empty required fields are blocked with a clear message per field
- Past dates are rejected
- Guest count of 0, negative numbers, or non-integers are rejected
- Large parties (>10) are redirected to call the restaurant directly

## Author

Anoosha — Front-End Development student, AshreiTech Academy (NASTP, Pakistan)
