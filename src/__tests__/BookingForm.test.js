import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import BookingForm from "../components/BookingForm";

describe("BookingForm", () => {
  const availableTimes = ["17:00", "18:00", "19:00"];

  test("renders the heading and all expected fields", () => {
    render(
      <BookingForm
        availableTimes={availableTimes}
        dispatchOnDateChange={() => {}}
        submitForm={() => {}}
      />
    );

    expect(screen.getByRole("heading", { name: /reserve a table/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
  });

  test("populates the time dropdown from availableTimes prop", () => {
    render(
      <BookingForm
        availableTimes={availableTimes}
        dispatchOnDateChange={() => {}}
        submitForm={() => {}}
      />
    );

    availableTimes.forEach((slot) => {
      expect(screen.getByRole("option", { name: slot })).toBeInTheDocument();
    });
  });

  test("shows validation errors and blocks submit when fields are empty", () => {
    const submitForm = jest.fn();
    render(
      <BookingForm
        availableTimes={availableTimes}
        dispatchOnDateChange={() => {}}
        submitForm={submitForm}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /make your reservation/i }));

    expect(submitForm).not.toHaveBeenCalled();
    expect(screen.getByRole("alert", { name: "" }) || screen.getAllByRole("alert")[0]).toBeInTheDocument();
  });

  test("calls submitForm with form data when all fields are valid", () => {
    const submitForm = jest.fn();
    render(
      <BookingForm
        availableTimes={availableTimes}
        dispatchOnDateChange={() => {}}
        submitForm={submitForm}
      />
    );

    fireEvent.change(screen.getByLabelText(/choose date/i), {
      target: { value: "2099-12-31" },
    });
    fireEvent.change(screen.getByLabelText(/choose time/i), {
      target: { value: "18:00" },
    });
    fireEvent.change(screen.getByLabelText(/number of guests/i), {
      target: { value: "4" },
    });
    fireEvent.change(screen.getByLabelText(/occasion/i), {
      target: { value: "Birthday" },
    });

    fireEvent.click(screen.getByRole("button", { name: /make your reservation/i }));

    expect(submitForm).toHaveBeenCalledWith({
      date: "2099-12-31",
      time: "18:00",
      guests: "4",
      occasion: "Birthday",
    });
  });

  test("calls dispatchOnDateChange when the date field changes", () => {
    const dispatchOnDateChange = jest.fn();
    render(
      <BookingForm
        availableTimes={availableTimes}
        dispatchOnDateChange={dispatchOnDateChange}
        submitForm={() => {}}
      />
    );

    fireEvent.change(screen.getByLabelText(/choose date/i), {
      target: { value: "2099-06-15" },
    });

    expect(dispatchOnDateChange).toHaveBeenCalledWith({
      type: "UPDATE_TIMES",
      date: "2099-06-15",
    });
  });
});
