const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();


// =========================
// MIDDLEWARE
// =========================

app.use(cors());
app.use(express.json());


// =========================
// PROJECT SCHEMA
// =========================

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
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


// =========================
// MESSAGE SCHEMA
// =========================

const messageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      trim: true
    },

    message: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true
  }
);


const Message = mongoose.model("Message", messageSchema);


// =========================
// HOME ROUTE
// =========================

app.get("/", (req, res) => {
  res.json({
    message: "Portfolio API is running"
  });
});


// =========================
// GET ALL PROJECTS
// =========================

app.get("/api/projects", async (req, res) => {
  try {

    const projects = await Project
      .find()
      .sort({ createdAt: -1 });

    res.json(projects);

  } catch (error) {

    console.error("Error fetching projects:", error);

    res.status(500).json({
      message: "Failed to fetch projects"
    });

  }
});


// =========================
// ADD PROJECT
// =========================

app.post("/api/projects", async (req, res) => {
  try {

    const {
      title,
      description,
      technologies,
      github,
      demo
    } = req.body;


    const project = await Project.create({
      title,
      description,
      technologies: Array.isArray(technologies)
        ? technologies
        : [],
      github: github || "",
      demo: demo || ""
    });


    res.status(201).json(project);

  } catch (error) {

    console.error("Error creating project:", error);

    res.status(400).json({
      message: "Invalid project data",
      error: error.message
    });

  }
});


// =========================
// DELETE PROJECT
// =========================

app.delete("/api/projects/:id", async (req, res) => {
  try {

    const project = await Project.findByIdAndDelete(
      req.params.id
    );


    if (!project) {

      return res.status(404).json({
        message: "Project not found"
      });

    }


    res.json({
      message: "Project deleted successfully"
    });

  } catch (error) {

    console.error("Error deleting project:", error);

    res.status(500).json({
      message: "Failed to delete project"
    });

  }
});


// =========================
// GET ALL CONTACT MESSAGES
// =========================

app.get("/api/messages", async (req, res) => {
  try {

    const messages = await Message
      .find()
      .sort({ createdAt: -1 });

    res.json(messages);

  } catch (error) {

    console.error("Error fetching messages:", error);

    res.status(500).json({
      message: "Failed to fetch messages"
    });

  }
});


// =========================
// ADD CONTACT MESSAGE
// =========================

app.post("/api/messages", async (req, res) => {
  try {

    const {
      name,
      email,
      message
    } = req.body;


    if (!name || !email || !message) {

      return res.status(400).json({
        message: "Name, email and message are required"
      });

    }


    const newMessage = await Message.create({
      name,
      email,
      message
    });


    res.status(201).json({
      message: "Message sent successfully!",
      data: newMessage
    });

  } catch (error) {

    console.error("Error saving message:", error);

    res.status(500).json({
      message: "Failed to send message",
      error: error.message
    });

  }
});


// =========================
// DELETE CONTACT MESSAGE
// =========================

app.delete("/api/messages/:id", async (req, res) => {
  try {

    const message = await Message.findByIdAndDelete(
      req.params.id
    );


    if (!message) {

      return res.status(404).json({
        message: "Message not found"
      });

    }


    res.json({
      message: "Message deleted successfully"
    });

  } catch (error) {

    console.error("Error deleting message:", error);

    res.status(500).json({
      message: "Failed to delete message"
    });

  }
});


// =========================
// MONGODB CONNECTION
// =========================

const PORT = process.env.PORT || 5002;


async function startServer() {

  if (!process.env.MONGODB_URI) {

    console.error(
      "MONGODB_URI is missing from .env"
    );

    process.exit(1);

  }


  try {

    await mongoose.connect(
      process.env.MONGODB_URI
    );

    console.log(
      "MongoDB connected successfully"
    );


    app.listen(
      PORT,
      "0.0.0.0",
      () => {
        console.log(
          `Server running on port ${PORT}`
        );
      }
    );

  } catch (error) {

    console.error(
      "MongoDB connection failed:"
    );

    console.error(error.message);

    process.exit(1);

  }
}


startServer();

    