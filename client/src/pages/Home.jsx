import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Hyperspeed from "../ui/backgrounds/Hyperspeed";
import CountUp from "../ui/animations/CountUp";
import MagicBento from "../ui/layout/MagicBento";
import TextPressure from "../ui/text/TextPressure";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-black text-white overflow-hidden">
      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Hyperspeed
            effectOptions={{
              distortion: "turbulentDistortion",
              length: 400,
              roadWidth: 10,
              islandWidth: 2,
              lanesPerRoad: 3,
              fov: 90,
              fovSpeedUp: 150,
              speedUp: 2,
              carLightsFade: 0.4,
              totalSideLightSticks: 20,
              lightPairsPerRoadWay: 40,
              shoulderLinesWidthPercentage: 0.05,
              brokenLinesWidthPercentage: 0.1,
              brokenLinesLengthPercentage: 0.5,
              lightStickWidth: [0.12, 0.5],
              lightStickHeight: [1.3, 1.7],
              movingAwaySpeed: [60, 80],
              movingCloserSpeed: [-120, -160],
              carLightsLength: [12, 80],
              carLightsRadius: [0.05, 0.14],
              carWidthPercentage: [0.3, 0.5],
              carShiftX: [-0.8, 0.8],
              carFloorSeparation: [0, 5],
              colors: {
                roadColor: 526344,
                islandColor: 657930,
                background: 0,
                shoulderLines: 1250072,
                brokenLines: 1250072,
                leftCars: [14177983, 6770850, 12732332],
                rightCars: [242627, 941733, 3294549],
                sticks: 242627,
              },
            }}
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 z-10" />

        {/* Glow */}
        <div className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-blue-600/20 blur-[170px] rounded-full z-10" />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-20 max-w-4xl w-full px-12 text-center -mt-20 ml-10 md:ml-20"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Designing Spaces <br />
            <span className="text-gray-400">That Inspire</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            We craft modern architecture blending aesthetics, innovation, and
            precision engineering to create spaces that define lifestyle.
          </p>

          <div className="flex justify-center mt-6">
            <div className="flex items-center gap-12">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate("/projects")}
                className="bg-white text-black px-12 py-3 ml-20 rounded-full font-semibold shadow-lg hover:shadow-xl transition"
              >
                Explore Projects
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate("/book")}
                className="border border-white px-12 py-3 rounded-full backdrop-blur-md hover:bg-white hover:text-black transition"
              >
                Book Consultation
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= STATS ================= */}
      <section className="bg-gray-950 py-16 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          {[
            [120, "+", "Projects Completed"],
            [10, "+", "Years Experience"],
            [98, "%", "Client Satisfaction"],
          ].map(([num, symbol, text], i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <h2 className="text-4xl font-bold mb-2">
                <CountUp to={num} duration={2} />
                {symbol}
              </h2>
              <p className="text-gray-400">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="py-32 px-6 text-center max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-8"
        >
          Architecture With Purpose
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-400 leading-relaxed text-lg"
        >
          Our philosophy is simple — architecture should not only look
          beautiful, it should feel meaningful. Every structure we design
          reflects balance, light, space, and emotion.
        </motion.p>
      </section>

      {/* ================= SERVICES ================= */}
      <MagicBento
        textAutoHide
        enableStars
        enableSpotlight
        enableBorderGlow
        enableTilt={false}
        enableMagnetism={false}
        clickEffect
        spotlightRadius={400}
        particleCount={12}
        glowColor="132, 0, 255"
      />

      {/* ================= CTA ================= */}
      <section className="py-20 text-center px-6 border-t border-gray-800">
        <div className="relative mx-auto w-full max-w-3xl h-[150px]">
          <TextPressure
            text="Ready to Build Your Vision?"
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

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/book")}
          className="mt-10 bg-white text-black px-10 py-4 rounded-full text-lg shadow-xl hover:bg-gray-200"
        >
          Schedule Consultation
        </motion.button>
      </section>
    </div>
  );
};

export default Home;
