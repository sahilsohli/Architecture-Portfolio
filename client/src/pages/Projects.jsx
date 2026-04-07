import { useEffect, useState } from "react";
import API from "../api/api";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Antigravity from "../ui/backgrounds/Antigravity";
import TextPressure from "../ui/text/TextPressure";

const categories = ["All", "Interior", "Exterior"];

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [active, setActive] = useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    API.get("/projects")
      .then(res => setProjects(res.data))
      .catch(err => console.log(err));
  }, []);

  const filtered =
    active === "All"
      ? projects
      : projects.filter(p => p.category === active);

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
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
      <div className="max-w-7xl mx-auto py-20 px-6">

        {/* TITLE */}
        <div className="max-w-md mx-auto">
          <TextPressure
             text="Our Projects"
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


        {/* FILTER BUTTONS — FIXED */}
        <div className="flex justify-center mb-16">

          {/* THIS WRAPPER CONTROLS SPACING */}
          <div className="flex gap-2 bg-white/10 backdrop-blur px-3 py-2 rounded-full">

            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full transition text-sm
                  ${
                    active === cat
                      ? "bg-white text-black"
                      : "text-white hover:bg-white/20"
                  }
                `}
              >
                {cat}
              </button>
            ))}

          </div>
        </div>


        {/* MASONRY GRID */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-10 space-y-10">

          {filtered.map(project => (
            <motion.div
              key={project._id}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              onClick={() => navigate(`/project/${project._id}`)}
              className="break-inside-avoid rounded-3xl overflow-hidden shadow-xl bg-white cursor-pointer"
            >
              <img
                src={project.images?.[0]}
                alt={project.title}
                className="w-full object-cover"
                loading="lazy"
              />
            </motion.div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Projects;