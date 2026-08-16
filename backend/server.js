const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Message = require("./models/Message");

const app = express();
const PORT = 5002;

// ===============================
// MIDDLEWARE
// ===============================

app.use(cors());
app.use(express.json());


// ===============================
// PROJECT SCHEMA
// ===============================

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    technologies: {
      type: [String],
      default: []
    },

    github: {
      type: String,
      default: ""
    },

    demo: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Project = mongoose.model("Project", projectSchema);


// ===============================
// HOME ROUTE
// ===============================

app.get("/", (req, res) => {
  res.json({
    message: "Portfolio API is running"
  });
});


// ===============================
// GET ALL PROJECTS
// ===============================

app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find().sort({
      createdAt: -1
    });

    res.json(projects);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch projects"
    });
  }
});


// ===============================
// ADD PROJECT
// ===============================

app.post("/api/projects", async (req, res) => {
  try {
    const project = await Project.create(req.body);

    res.status(201).json(project);

  } catch (error) {
    console.error(error);

    res.status(400).json({
      message: "Invalid project data",
      error: error.message
    });
  }
});
// ===============================
// DELETE PROJECT
// ===============================

app.delete("/api/projects/:id", async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    res.json({
      message: "Project deleted successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to delete project"
    });
  }
});


// ===============================
// ADD CONTACT MESSAGE
// ===============================

app.post("/api/messages", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newMessage = await Message.create({
      name,
      email,
      message
    });

    res.status(201).json({
      message: "Message sent successfully",
      data: newMessage
    });

  } catch (error) {
    console.error(error);

    res.status(400).json({
      message: "Failed to send message",
      error: error.message
    });
  }
});


// ===============================
// GET CON// ===============================
// DELETE CONTACT MESSAGE
// ===============================

app.delete("/api/messages/:id", async (req, res) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);

    if (!message) {
      return res.status(404).json({
        message: "Message not found"
      });
    }

    res.json({
      message: "Message deleted successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to delete message"
    });
  }
});

app.get("/api/messages", async (req, res) => {
  try {
    const messages = await Message.find().sort({
      createdAt: -1
    });

    res.json(messages);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch messages"
    });
  }
});


// ===============================
// START SERVER + CONNECT MONGODB
// ===============================

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);

  if (!process.env.MONGODB_URI) {
    console.log("MONGODB_URI is missing from .env");
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected successfully");

  } catch (error) {
    console.error("MongoDB connection failed:");
    console.error(error.message);
  }
});

    