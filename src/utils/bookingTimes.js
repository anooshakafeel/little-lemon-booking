/**
 * bookingTimes.js
 * ----------------
 * Manages the list of available reservation time slots.
 * Exported separately (not just inline in the component) so it can be
 * unit-tested on its own, per the capstone's testing requirement.
 */

const ALL_TIMES = [
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
];

/**
 * Returns the initial list of available times.
 * In a real app this might call an API using the selected date,
 * but for the capstone we simulate that with a static list.
 */
export const initializeTimes = () => {
  return ALL_TIMES;
};

/**
 * Reducer that updates available times whenever the booking date changes.
 * Currently returns the same full list regardless of date (as the
 * capstone spec expects), but is structured so a real API call could
 * be swapped in later without changing the component.
 *
 * @param {string[]} state - current list of available times
 * @param {{type: string, date?: string}} action
 */
export const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      // Placeholder for date-based availability logic (e.g. fewer slots
      // on busy days). Kept deterministic so it stays easy to test.
      return ALL_TIMES;
    default:
      return state;
  }
};
