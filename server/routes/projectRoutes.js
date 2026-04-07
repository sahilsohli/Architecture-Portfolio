const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  removeImage
} = require("../controllers/projectController");

const auth = require("../middleware/authMiddleware");


// ================= PUBLIC ROUTE =================
router.get("/", getProjects);


// ================= ADMIN ROUTES =================

// create project (multi image upload)
router.post("/", auth, upload.array("images", 10), createProject);

// update project
router.put("/:id", auth, upload.array("images", 10), updateProject);

// delete project
router.delete("/:id", auth, deleteProject);

// remove single image from project
router.put("/remove-image/:id", auth, removeImage);


module.exports = router;
