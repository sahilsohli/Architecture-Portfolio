import { useEffect, useState } from "react";
import API from "../api/api";

const BookingsAdmin = () => {
  const token = localStorage.getItem("token");
  const [bookings, setBookings] = useState([]);

  // FETCH BOOKINGS
  useEffect(() => {
    API.get("/bookings", {
      headers: { Authorization: token }
    })
      .then(res => setBookings(res.data))
      .catch(err => console.log(err));
  }, []);

  // DELETE BOOKING
  const deleteBooking = async id => {
    await API.delete(`/bookings/${id}`, {
      headers: { Authorization: token }
    });

    setBookings(bookings.filter(b => b._id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto py-20">

      <h1 className="text-4xl font-bold mb-12 text-center">
        Booking Requests
      </h1>

      <div className="grid gap-6">

        {bookings.map(b => (
          <div key={b._id} className="border rounded-xl p-6 shadow">

            <p><b>Name:</b> {b.name}</p>
            <p><b>Email:</b> {b.email}</p>
            <p><b>Phone:</b> {b.phone}</p>
            <p><b>Date:</b> {b.date}</p>
            <p><b>Time:</b> {b.time}</p>
            <p><b>Type:</b> {b.projectType}</p>
            <p><b>Message:</b> {b.message}</p>

            <button
              onClick={() => deleteBooking(b._id)}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Delete
            </button>

          </div>
        ))}

        {bookings.length === 0 && (
          <p className="text-center text-gray-500">
            No bookings yet
          </p>
        )}

      </div>

    </div>
  );
};

export default BookingsAdmin;
