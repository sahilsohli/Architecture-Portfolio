const Project = require("../models/Project");


// ======================
// GET ALL PROJECTS
// ======================
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ======================
// CREATE PROJECT
// ======================
exports.createProject = async (req, res) => {
  try {
    const imagePaths = req.files.map(
      file => `http://localhost:5000/uploads/${file.filename}`
    );

    const project = new Project({
      title: req.body.title,
      category: req.body.category,
      description: req.body.description,
      images: imagePaths
    });

    await project.save();
    res.status(201).json(project);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ======================
// UPDATE PROJECT
// ======================
exports.updateProject = async (req, res) => {
  try {

    const project = await Project.findById(req.params.id);

    if (!project)
      return res.status(404).json({ message: "Project not found" });

    // new uploaded images
    let newImages = [];
    if (req.files && req.files.length > 0) {
      newImages = req.files.map(
        file => `http://localhost:5000/uploads/${file.filename}`
      );
    }

    // update fields
    project.title = req.body.title || project.title;
    project.category = req.body.category || project.category;
    project.description = req.body.description || project.description;

    // append images instead of replacing
    project.images = [...project.images, ...newImages];

    await project.save();

    res.json(project);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ======================
// DELETE PROJECT
// ======================
exports.deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ======================
// REMOVE SINGLE IMAGE
// ======================
exports.removeImage = async (req, res) => {
  try {
    const { image } = req.body;

    const project = await Project.findById(req.params.id);

    if (!project)
      return res.status(404).json({ message: "Project not found" });

    project.images = project.images.filter(img => img !== image);

    await project.save();

    res.json(project);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
