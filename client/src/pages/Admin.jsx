import { useEffect, useState } from "react";
import TextPressure from "../ui/text/TextPressure";
import Antigravity from "../ui/backgrounds/Antigravity";
import ConfirmModal from "../components/ConfirmModal";
import API from "../api/api";

const Admin = () => {
  const token = localStorage.getItem("token");

  const [projects, setProjects] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [existingImages, setExistingImages] = useState([]);
  const [modal, setModal] = useState({
    open: false,
    action: null,
    payload: null,
  });
  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    images: [],
  });

  // ================= FETCH =================
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await API.get("/projects");
        setProjects(res.data || []);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchProjects();
  }, []);

  // ================= INPUT =================
  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // ================= FILE SELECT =================
  const handleFiles = (e) => {
    const files = Array.from(e.target.files);

    const urls = files.map((file) => URL.createObjectURL(file));

    setForm((prev) => ({
      ...prev,
      images: [...prev.images, ...files],
    }));

    setPreviews((prev) => [...prev, ...urls]);
  };

  // ================= REMOVE NEW =================
  const removeImage = (index) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));

    setPreviews((prev) => {
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  };

  // ================= REMOVE EXISTING =================
  const removeExistingImage = async (img) => {
    try {
      const res = await API.put(
        `/projects/remove-image/${editingId}`,
        { image: img },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setExistingImages(res.data.images);

      setProjects((prev) =>
        prev.map((p) => (p._id === editingId ? res.data : p)),
      );
    } catch (err) {
      console.error("Remove image error:", err);
    }
  };

  // ================= EDIT =================
  const startEdit = (project) => {
    setEditingId(project._id);
    setExistingImages(project.images || []);

    setForm({
      title: project.title || "",
      category: project.category || "",
      description: project.description || "",
      images: [],
    });

    setPreviews([]);
  };

  // ================= ADD / UPDATE =================
  const addProject = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("category", form.category);
      formData.append("description", form.description);
      form.images.forEach((img) => formData.append("images", img));

      let res;

      if (editingId) {
        res = await API.put(`/projects/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setProjects((prev) =>
          prev.map((p) => (p._id === editingId ? res.data : p)),
        );

        setEditingId(null);
        setExistingImages([]);
      } else {
        res = await API.post("/projects", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setProjects((prev) => [res.data, ...prev]);
      }

      setForm({ title: "", category: "", description: "", images: [] });
      setPreviews([]);
    } catch (err) {
      console.error("Submit error:", err);
    }
  };

  // ================= DELETE =================
  const deleteProject = async (id) => {
    try {
      await API.delete(`/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // ================= UI =================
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
      <div className="max-w-6xl mx-auto py-24 px-6">
        {/* TITLE */}
        <div className="max-w-md mx-auto mb-16">
          <TextPressure
            text="Admin Dashboard"
            flex
            stroke={false}
            textColor="#ffffff"
            strokeColor="#5227FF"
            minFontSize={42}
          />
        </div>

        {/* FORM PANEL */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 shadow-[0_0_40px_rgba(82,39,255,0.15)] mb-20">
          <form
            onSubmit={(e) => {
              e.preventDefault();

              if (editingId) {
                setModal({
                  open: true,
                  action: "update",
                  payload: null,
                });
              } else {
                addProject(e);
              }
            }}
            className="space-y-6"
          >
            <input
              name="title"
              placeholder="Project Title"
              value={form.title}
              onChange={handleChange}
              className="w-full bg-black/40 border border-white/10 focus:border-purple-500 p-4 rounded-xl outline-none"
              required
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full bg-black/40 border border-white/10 focus:border-purple-500 p-4 rounded-xl outline-none"
              required
            >
              <option value="">Select Category</option>
              <option>Interior</option>
              <option>Exterior</option>
            </select>

            {/* EXISTING IMAGES */}
            {editingId && existingImages.length > 0 && (
              <div>
                <p className="mb-4 text-sm text-purple-300">Existing Images</p>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 justify-items-center">
                  {existingImages.map((img) => (
                    <div
                      key={img}
                      className="relative group w-28 h-28 rounded-xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur"
                    >
                      <img
                        src={img}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-110 transition"
                      />

                      <button
                        type="button"
                        onClick={() => removeExistingImage(img)}
                        className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 w-7 h-7 rounded-full shadow-lg"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FILE INPUT */}
            <div className="border border-dashed border-white/20 p-12 rounded-2xl text-center hover:border-purple-500">
              Drag & Drop images
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFiles}
                className="hidden"
                id="fileUpload"
              />
              <label
                htmlFor="fileUpload"
                className="block mt-4 text-purple-400 cursor-pointer hover:underline"
              >
                Browse Files
              </label>
            </div>

            {/* PREVIEWS */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 justify-items-center">
              {previews.map((img, i) => (
                <div
                  key={img}
                  className="relative group w-28 h-28 rounded-xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur"
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition"
                  />

                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute -top-0 -right-0 bg-red-500 hover:bg-red-600 w-7 h-7 rounded-full shadow-lg"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <textarea
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              className="w-full bg-black/40 border border-white/10 focus:border-purple-500 p-4 rounded-xl outline-none"
              required
            />

            <button className="w-full py-4 rounded-xl font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-[1.02] active:scale-95 transition shadow-lg shadow-purple-700/30">
              {editingId ? "Update Project" : "Add Project"}
            </button>
          </form>
        </div>

        {/* PROJECT LIST */}
        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((p) => (
            <div
              key={p._id}
              className="group bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-purple-500/30 transition hover:-translate-y-2"
            >
              <img
                src={p.images?.[0] || ""}
                alt={p.title}
                className="h-52 w-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="p-6 text-black">
                <h3 className="font-bold text-lg">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.category}</p>

                <div className="flex gap-3 mt-5">
                  <button
                    type="button"
                    onClick={() =>
                      setModal({
                        open: true,
                        action: "edit",
                        payload: p,
                      })
                    }
                    className="flex-1 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setModal({
                        open: true,
                        action: "delete",
                        payload: p,
                      })
                    }
                    className="flex-1 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ConfirmModal
        open={modal.open}
        title={
          modal.action === "delete"
            ? "Delete Project"
            : modal.action === "edit"
              ? "Edit Project"
              : "Update Project"
        }
        message={
          modal.action === "delete"
            ? `Delete "${modal.payload?.title}" permanently?`
            : modal.action === "edit"
              ? `Edit "${modal.payload?.title}" project?`
              : "Save changes to this project?"
        }
        onCancel={() => setModal({ open: false, action: null, payload: null })}
        onConfirm={() => {
          if (modal.action === "delete") {
            deleteProject(modal.payload._id);
          } else if (modal.action === "edit") {
            startEdit(modal.payload);
          } else if (modal.action === "update") {
            addProject({ preventDefault: () => {} });
          }

          setModal({ open: false, action: null, payload: null });
        }}
      />
    </div>
  );
};

export default Admin;
