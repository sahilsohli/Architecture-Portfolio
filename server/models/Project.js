const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["Interior", "Exterior", "Commercial", "Residential"],
    },

    description: {
      type: String,
      required: true,
    },

    // MULTIPLE IMAGES
    images: {
      type: [String],
      required: true,
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
