import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";
import Antigravity from "../ui/backgrounds/Antigravity";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);

  useEffect(() => {
    API.get("/projects")
      .then((res) => {
        const found = res.data.find((p) => p._id === id);
        setProject(found);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!project)
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <Antigravity
          count={700}
          color="#5227FF"
          autoAnimate
          rotationSpeed={1.6}
          depthFactor={3}
          pulseSpeed={8}
        />
      </div>

      {/* MAIN WRAPPER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-5 pb-5">
        {/* NAV ROW */}
        <div className="flex items-center justify-between mb-14">
          {/* LEFT — BACK BUTTON */}
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 rounded-full border border-white/20 hover:bg-white/10 transition backdrop-blur"
          >
            ← Back To Projects
          </button>

          {/* CENTER — TITLE */}
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center flex-1">
            {project.title}
          </h1>

          {/* RIGHT SPACER (balances layout) */}
          <div className="w-[120px]" />
        </div>

        {/* FEATURE IMAGE */}
        <div className="mb-28">
          <div className="rounded-[2rem] overflow-hidden shadow-[0_0_80px_rgba(82,39,255,0.35)]">
            <img
              src={project.images[0]}
              className="w-full h-[520px] object-cover"
              alt=""
            />
          </div>
        </div>

        {/* GALLERY GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-28">
          {project.images.slice(1).map((img, i) => (
            <div
              key={i}
              className="group relative rounded-3xl overflow-hidden
                         shadow-[0_0_40px_rgba(82,39,255,0.18)]"
            >
              <img
                src={img}
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition duration-500" />

              <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-purple-500/70 transition duration-500" />
            </div>
          ))}
        </div>

        {/* DESCRIPTION SECTION */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-12 shadow-[0_0_80px_rgba(82,39,255,0.2)]">
            <h2 className="text-2xl mb-6 text-purple-300 tracking-wide">
              About This Project
            </h2>

            <p className="text-white/80 leading-relaxed text-lg">
              {project.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
