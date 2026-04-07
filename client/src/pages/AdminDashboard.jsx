import { useEffect, useState } from "react";
import Antigravity from "../ui/backgrounds/Antigravity";
import SpotlightCard from "../ui/cards/SpotlightCard";
import TextPressure from "../ui/text/TextPressure";
import API from "../api/api";
import { motion } from "framer-motion";
import { Folder, CalendarCheck, User } from "lucide-react";

const AdminDashboard = () => {
  const token = localStorage.getItem("token");

  const [projects, setProjects] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH DATA =================
  useEffect(() => {
    const fetchData = async () => {
      try {
        const proj = await API.get("/projects");
        const book = await API.get("/bookings", {
          headers: { Authorization: token },
        });

        setProjects(proj.data);
        setBookings(book.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ================= COUNTER ANIMATION =================
  const Counter = ({ value }) => (
    <motion.span
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {value}
    </motion.span>
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 pointer-events-none ">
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

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto py-24 px-6">
        {/* HEADER */}
       <div className="max-w-md mx-auto mb-10">
          <TextPressure
             text="Admin Dashboard"
            flex
            alpha={false}
            stroke={false}
            width
            weight
            italic
            textColor="#ffffff"
            strokeColor="#5227FF"
            minFontSize={42}
          />
        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* PROJECTS */}
          <SpotlightCard
            className="rounded-3xl p-12 text-center shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20 transition hover:scale-105"
            spotlightColor="rgba(0, 229, 255, 0.2)"
          >
            <Folder className="mx-auto mb-4 text-cyan-300" size={42} />

            <h2 className="text-6xl font-bold text-white">
              {loading ? "..." : <Counter value={projects.length} />}
            </h2>

            <p className="mt-4 text-lg text-white/70">Total Projects</p>
          </SpotlightCard>

          {/* BOOKINGS */}
          <SpotlightCard
            className="rounded-3xl p-12 text-center shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20 transition hover:scale-105"
            spotlightColor="rgba(255, 0, 200, 0.2)"
          >
            <CalendarCheck className="mx-auto mb-4 text-pink-300" size={42} />

            <h2 className="text-6xl font-bold text-white">
              {loading ? "..." : <Counter value={bookings.length} />}
            </h2>

            <p className="mt-4 text-lg text-white/70">Total Bookings</p>
          </SpotlightCard>

          {/* LAST BOOKING */}
          <SpotlightCard
            className="rounded-3xl p-12 text-center shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20 transition hover:scale-105"
            spotlightColor="rgba(255, 200, 0, 0.2)"
          >
            <User className="mx-auto mb-4 text-yellow-300" size={42} />

            <h2 className="text-2xl font-bold text-white">
              {loading
                ? "Loading..."
                : bookings.length > 0
                  ? bookings[0].name
                  : "No bookings"}
            </h2>

            <p className="mt-4 text-lg text-white/70">Latest Booking</p>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
