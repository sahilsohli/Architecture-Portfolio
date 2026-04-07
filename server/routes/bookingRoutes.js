const express = require("express");
const router = express.Router();

const {
  createBooking,
  getBookings,
  deleteBooking
} = require("../controllers/bookingController");

const auth = require("../middleware/authMiddleware");

// PUBLIC — user submits booking
router.post("/", createBooking);

// ADMIN — view bookings
router.get("/", auth, getBookings);

// ADMIN — delete booking
router.delete("/:id", auth, deleteBooking);

module.exports = router;
