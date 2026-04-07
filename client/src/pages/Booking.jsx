import { useState, forwardRef } from "react";
import API from "../api/api";
import Antigravity from "../ui/backgrounds/Antigravity";
import TextPressure from "../ui/text/TextPressure";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import "../styles/datepicker.css";

/* =========================
   CUSTOM INPUT BUTTON
========================= */
const CustomInput = forwardRef(({ value, onClick }, ref) => (
  <button
    type="button"
    onClick={onClick}
    ref={ref}
    className="premium-input flex justify-between items-center"
  >
    {value || "Select Date & Time"}
    <span className="text-purple-400 text-lg">📅</span>
  </button>
));

/* =========================
   COMPONENT
========================= */
const Booking = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    projectType: "",
    message: "",
  });

  const [selectedDate, setSelectedDate] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  /* INPUT CHANGE */
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* SUBMIT */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await API.post("/bookings", form);
      setSuccess(true);

      setForm({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        projectType: "",
        message: "",
      });

      setSelectedDate(null);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-20 pointer-events-none">
        <Antigravity
          count={700}
          magnetRadius={8}
          ringRadius={10}
          waveSpeed={2}
          waveAmplitude={2}
          particleSize={1.8}
          lerpSpeed={0.25}
          color="#5227FF"
          autoAnimate
          particleVariance={2}
          rotationSpeed={1.5}
          depthFactor={2}
          pulseSpeed={8}
          particleShape="capsule"
          fieldStrength={25}
        />
      </div>

      {/* OVERLAY */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90 -z-10" />

      {/* CONTENT */}
      <div className="max-w-xl mx-auto py-24 px-6">
        {/* TITLE */}
        <div className="mb-16 text-center">
          <TextPressure
            text="Book Consultation"
            flex
            stroke={false}
            textColor="#ffffff"
            strokeColor="#5227FF"
            minFontSize={42}
          />
        </div>

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="mb-6 text-center bg-green-500/10 border border-green-400/30 rounded-xl py-3">
            Booking submitted successfully ✓
          </div>
        )}

        {/* FORM CARD */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-[0_0_40px_rgba(82,39,255,0.15)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* INPUTS */}
            {[
              { name: "name", placeholder: "Name" },
              { name: "email", placeholder: "Email" },
              { name: "phone", placeholder: "Phone" },
            ].map((field) => (
              <input
                key={field.name}
                name={field.name}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={handleChange}
                required
                className="premium-input"
              />
            ))}

            {/* DATE + TIME PICKER */}
            <DatePicker
              selected={selectedDate}
              onChange={(date) => {
                setSelectedDate(date);

                setForm((prev) => ({
                  ...prev,
                  date: date.toISOString().split("T")[0],
                  time: date.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                }));
              }}
              showTimeSelect
              timeIntervals={30}
              dateFormat="MMMM d, yyyy h:mm aa"
              customInput={<CustomInput />}
              calendarClassName="premium-calendar"
              popperClassName="premium-popper"
              dayClassName={() => "premium-day"}
              popperPlacement="bottom-end"
              required
            />

            {/* PROJECT TYPE */}
            <select
              name="projectType"
              value={form.projectType}
              onChange={handleChange}
              required
              className="premium-input"
            >
              <option value="">Select Project Type</option>
              <option>Interior</option>
              <option>Exterior</option>
              <option>Commercial</option>
              <option>Residential</option>
            </select>

            {/* MESSAGE */}
            <textarea
              name="message"
              placeholder="Message"
              value={form.message}
              onChange={handleChange}
              className="premium-input"
            />

            {/* SUBMIT BUTTON */}
            <button
              disabled={loading}
              className="w-full py-4 rounded-xl font-semibold
              bg-gradient-to-r from-purple-600 to-indigo-600
              hover:scale-[1.02] active:scale-95 transition
              shadow-lg shadow-purple-700/30
              disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Submitting...
                </span>
              ) : (
                "Submit Booking"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Booking;
