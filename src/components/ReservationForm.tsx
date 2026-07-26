import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { rooms } from "../data/rooms";
import { attractions } from "../data/attractions";

type ReservationRequest = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  arrival: string;
  departure: string;
  guests: string;
  room: string;
  activity: string;
  occasion: string;
  dietaryNeeds: string;
  message: string;
};

const initialFormData: ReservationRequest = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  arrival: "",
  departure: "",
  guests: "2",
  room: "",
  activity: "",
  occasion: "",
  dietaryNeeds: "",
  message: "",
};

function getToday() {
  const today = new Date();
  const timezoneOffset = today.getTimezoneOffset() * 60 * 1000;

  return new Date(today.getTime() - timezoneOffset)
    .toISOString()
    .split("T")[0];
}

function getNumberOfNights(arrival: string, departure: string) {
  if (!arrival || !departure) {
    return 0;
  }

  const arrivalDate = new Date(`${arrival}T00:00:00`);
  const departureDate = new Date(`${departure}T00:00:00`);

  const differenceInMilliseconds =
    departureDate.getTime() - arrivalDate.getTime();

  const nights = Math.round(
    differenceInMilliseconds / (1000 * 60 * 60 * 24),
  );

  return nights > 0 ? nights : 0;
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

type ReservationFormProps = {
  preferredRoom: string;
  preferredActivity: string;
};

function ReservationForm({
  preferredRoom,
  preferredActivity,
}: ReservationFormProps) {
  const [formData, setFormData] =
    useState<ReservationRequest>(initialFormData);

  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const today = getToday();

  useEffect(() => {
  if (!preferredRoom) return;

  setFormData((currentFormData) => ({
    ...currentFormData,
    room: preferredRoom,
  }));

  setSubmitted(false);
  setFormError("");
}, [preferredRoom]);

useEffect(() => {
  if (!preferredActivity) return;

  setFormData((currentFormData) => ({
    ...currentFormData,
    activity: preferredActivity,
  }));

  setSubmitted(false);
  setFormError("");
}, [preferredActivity]);

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));

    setFormError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (new Date(formData.departure) <= new Date(formData.arrival)) {
      setFormError("Departure must be later than the arrival date.");
      return;
    }

    setSubmitted(true);
  }

  function resetForm() {
    setFormData(initialFormData);
    setFormError("");
    setSubmitted(false);
  }

  const selectedRoom = rooms.find(
    (room) => room.name === formData.room,
  );

  const numberOfNights = useMemo(
  () => getNumberOfNights(formData.arrival, formData.departure),
  [formData.arrival, formData.departure],
);

const estimatedRoomTotal =
  selectedRoom && numberOfNights > 0
    ? selectedRoom.price * numberOfNights
    : 0;

  return (
    <section className="reservation-section" id="reserve">
      <div className="reservation-layout">
        <div className="reservation-intro" id="contact">
          <div>
            <p className="section-eyebrow">Plan Your Stay</p>

            <h2>Your quiet getaway begins here.</h2>

            <p>
              Tell us a little about your preferred stay. We will help you
              choose the right room and create a visit that feels comfortably
              your own.
            </p>
          </div>

          <div className="reservation-contact">
            <div>
              <span>Call the Inn</span>
              <strong>(775) 555-0147</strong>
            </div>

            <div>
              <span>Email</span>
              <strong>stay@juniperhouseinn.example</strong>
            </div>

            <div>
              <span>Location</span>
              <strong>Northern Nevada</strong>
            </div>
          </div>

          <p className="demo-note">
            Juniper House Inn is a fictional property created as a portfolio
            demonstration.
          </p>
        </div>

        <div className="reservation-card">
          {submitted ? (
            <div className="reservation-confirmation">
              <span
                className="confirmation-icon"
                aria-hidden="true"
              >
                ✓
              </span>

              <p className="section-eyebrow">Inquiry Received</p>

              <h2>
                Thank you, {formData.firstName}.
              </h2>

              <p className="confirmation-message">
                Your stay request has been prepared for{" "}
                <strong>{formData.arrival}</strong> through{" "}
                <strong>{formData.departure}</strong>.
              </p>

              <div className="confirmation-summary">
                <div>
                  <span>Room Preference</span>
                  <strong>
                    {selectedRoom?.name || "Best available room"}
                  </strong>
                </div>

                <div>
                  <span>Guests</span>
                  <strong>{formData.guests}</strong>
                </div>

                <div>
                    <span>Length of Stay</span>

                    <strong>
                        {numberOfNights > 0
                        ? `${numberOfNights} ${
                            numberOfNights === 1 ? "night" : "nights"
                            }`
                        : "To be confirmed"}
                    </strong>
                    </div>

                    <div>
                    <span>Estimated Room Total</span>

                    <strong>
                        {selectedRoom && numberOfNights > 0
                        ? formatCurrency(estimatedRoomTotal)
                        : "To be confirmed"}
                    </strong>
                </div>

                <div>
                    <span>Experience of Interest</span>
                    <strong>{formData.activity || "None selected"}</strong>
                </div>

                <div>
                  <span>Contact Email</span>
                  <strong>{formData.email}</strong>
                </div>
              </div>

              <p className="confirmation-disclaimer">
                This portfolio demonstration does not submit or store an
                actual reservation.
              </p>

              <button
                className="reservation-button"
                type="button"
                onClick={resetForm}
              >
                Start Another Request
              </button>
            </div>
          ) : (
            <>
              <div className="form-heading">
                <p className="section-eyebrow">
                  Check Availability
                </p>

                <h2>Tell us about your visit.</h2>

                <p>
                  Complete the form below to create a reservation inquiry.
                </p>
              </div>

              <form
                className="reservation-form"
                onSubmit={handleSubmit}
              >
                <div className="form-grid">
                  <label className="form-field">
                    <span>First Name</span>

                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      autoComplete="given-name"
                      required
                    />
                  </label>

                  <label className="form-field">
                    <span>Last Name</span>

                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      autoComplete="family-name"
                      required
                    />
                  </label>

                  <label className="form-field">
                    <span>Email Address</span>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </label>

                  <label className="form-field">
                    <span>Phone Number</span>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                    />
                  </label>

                  <label className="form-field">
                    <span>Arrival</span>

                    <input
                      type="date"
                      name="arrival"
                      min={today}
                      value={formData.arrival}
                      onChange={handleChange}
                      required
                    />
                  </label>

                  <label className="form-field">
                    <span>Departure</span>

                    <input
                      type="date"
                      name="departure"
                      min={formData.arrival || today}
                      value={formData.departure}
                      onChange={handleChange}
                      required
                    />
                  </label>

                  <label className="form-field">
                    <span>Number of Guests</span>

                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                    </select>
                  </label>

                  <label className="form-field">
                    <span>Room Preference</span>

                    <select
                      name="room"
                      value={formData.room}
                      onChange={handleChange}
                    >
                      <option value="">
                        Best available room
                      </option>

                      {rooms.map((room) => (
                        <option
                          value={room.name}
                          key={room.id}
                        >
                          {room.name} — ${room.price}/night
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="form-field full-width">
                    <span>Experience of Interest</span>

                    <select
                        name="activity"
                        value={formData.activity}
                        onChange={handleChange}
                    >
                        <option value="">No activity selected</option>

                        {attractions.map((attraction) => (
                        <option value={attraction.title} key={attraction.id}>
                            {attraction.title}
                        </option>
                        ))}
                    </select>
                    </label>

                  <label className="form-field full-width">
                    <span>Are You Celebrating Something?</span>

                    <select
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleChange}
                    >
                      <option value="">No special occasion</option>
                      <option value="Anniversary">
                        Anniversary
                      </option>
                      <option value="Birthday">Birthday</option>
                      <option value="Honeymoon">Honeymoon</option>
                      <option value="Weekend getaway">
                        Weekend getaway
                      </option>
                      <option value="Other">
                        Something else
                      </option>
                    </select>
                  </label>

                  <label className="form-field full-width">
                    <span>Dietary or Accessibility Needs</span>

                    <input
                      type="text"
                      name="dietaryNeeds"
                      value={formData.dietaryNeeds}
                      onChange={handleChange}
                      placeholder="Gluten-free breakfast, first-floor room, or other requests"
                    />
                  </label>

                  <label className="form-field full-width">
                    <span>Anything Else We Should Know?</span>

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Share questions, arrival details, or preferences."
                    />
                  </label>
                </div>

                {selectedRoom && numberOfNights > 0 && (
                <div className="stay-estimate" aria-live="polite">
                    <div className="stay-estimate-heading">
                    <div>
                        <p>Estimated Stay</p>
                        <h3>{selectedRoom.name}</h3>
                    </div>

                    <span>Room Only</span>
                    </div>

                    <div className="stay-estimate-details">
                    <div>
                        <span>Nightly Rate</span>
                        <strong>{formatCurrency(selectedRoom.price)}</strong>
                    </div>

                    <div>
                        <span>Length of Stay</span>
                        <strong>
                        {numberOfNights} {numberOfNights === 1 ? "night" : "nights"}
                        </strong>
                    </div>
                    </div>

                    <div className="stay-estimate-total">
                    <span>Estimated Room Total</span>
                    <strong>{formatCurrency(estimatedRoomTotal)}</strong>
                    </div>

                    <p>
                    This estimate does not include taxes, optional additions, or other
                    charges that would be confirmed before booking.
                    </p>
                </div>
                )}

                {formError && (
                  <p className="form-error" role="alert">
                    {formError}
                  </p>
                )}

                <button
                  className="reservation-button"
                  type="submit"
                >
                  Request Your Stay
                </button>

                <p className="form-disclaimer">
                  No payment is collected. This form demonstrates an
                  interactive reservation experience.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default ReservationForm;