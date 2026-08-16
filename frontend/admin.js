// =====================================
// ADMIN DASHBOARD - PROJECTS & MESSAGES
// =====================================

const projectForm = document.getElementById("project-form");
const projectsContainer = document.getElementById(
  "admin-projects-container"
);
const messagesContainer = document.getElementById(
  "messages-container"
);
const projectMessage = document.getElementById(
  "project-message"
);


// =====================================
// ADD PROJECT
// =====================================

projectForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();

  const description =
    document.getElementById("description").value.trim();

  const technologies = document
    .getElementById("technologies")
    .value
    .split(",")
    .map((technology) => technology.trim())
    .filter((technology) => technology !== "");

  const github =
    document.getElementById("github").value.trim();

  const demo =
    document.getElementById("demo").value.trim();

  try {
    const response = await fetch(
      "http://localhost:5002/api/projects",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          title: title,
          description: description,
          technologies: technologies,
          github: github,
          demo: demo
        })
      }
    );

    const result = await response.json();

    if (response.ok) {

      projectMessage.textContent =
        "Project added successfully!";

      projectForm.reset();

      loadAdminProjects();

    } else {

      projectMessage.textContent =
        result.message || "Failed to add project.";
    }

  } catch (error) {

    console.error("Add project error:", error);

    projectMessage.textContent =
      "Could not connect to the server.";
  }
});


// =====================================
// LOAD PROJECTS
// =====================================

async function loadAdminProjects() {

  try {

    const response = await fetch(
      "http://localhost:5002/api/projects"
    );

    if (!response.ok) {
      throw new Error("Failed to load projects");
    }

    const projects = await response.json();

    projectsContainer.innerHTML = "";

    if (projects.length === 0) {

      projectsContainer.innerHTML =
        "<p>No projects found.</p>";

      return;
    }

    projects.forEach((project) => {

      const card = document.createElement("div");

      card.className = "project-card";

      card.innerHTML = `
        <h3>${project.title}</h3>

        <p>
          ${project.description}
        </p>

        <p>
          <strong>Technologies:</strong>
          ${
            Array.isArray(project.technologies)
              ? project.technologies.join(", ")
              : ""
          }
        </p>

        ${
          project.github
            ? `
              <p>
                <a
                  href="${project.github}"
                  target="_blank"
                >
                  GitHub
                </a>
              </p>
            `
            : ""
        }

        ${
          project.demo
            ? `
              <p>
                <a
                  href="${project.demo}"
                  target="_blank"
                >
                  Live Demo
                </a>
              </p>
            `
            : ""
        }

        <button
          onclick="deleteProject('${project._id}')"
        >
          Delete Project
        </button>
      `;

      projectsContainer.appendChild(card);
    });

  } catch (error) {

    console.error("Load projects error:", error);

    projectsContainer.innerHTML =
      "<p>Failed to load projects.</p>";
  }
}



async function deleteProject(id) {

  const confirmDelete = confirm(
    "Are you sure you want to delete this project?"
  );

  if (!confirmDelete) {
    return;
  }

  try {

    const response = await fetch(
      `http://localhost:5002/api/projects/${id}`,
      {
        method: "DELETE"
      }
    );

    const result = await response.json();

    if (response.ok) {

      projectMessage.textContent =
        "Project deleted successfully!";

      loadAdminProjects();

    } else {

      projectMessage.textContent =
        result.message ||
        "Failed to delete project.";
    }

  } catch (error) {

    console.error("Delete project error:", error);

    projectMessage.textContent =
      "Could not connect to the server.";
  }
}


async function loadMessages() {

  try {

    const response = await fetch(
      "http://localhost:5002/api/messages"
    );

    if (!response.ok) {
      throw new Error("Failed to load messages");
    }

    const messages = await response.json();

    messagesContainer.innerHTML = "";

    if (messages.length === 0) {

      messagesContainer.innerHTML =
        "<p>No contact messages yet.</p>";

      return;
    }

    messages.forEach((message) => {

      const card = document.createElement("div");

      card.className = "project-card";

      card.innerHTML = `
        <h3>${message.name}</h3>

        <p>
          <strong>Email:</strong>
          ${message.email}
        </p>

        <p>
          <strong>Message:</strong>
          ${message.message}
        </p>

        <p>
          <strong>Date:</strong>
          ${
            message.createdAt
              ? new Date(
                  message.createdAt
                ).toLocaleString()
              : "Unknown"
          }
        </p>

        <button
          onclick="deleteMessage('${message._id}')"
        >
          Delete Message
        </button>
      `;

      messagesContainer.appendChild(card);
    });

  } catch (error) {

    console.error("Load messages error:", error);

    messagesContainer.innerHTML =
      "<p>Failed to load messages.</p>";
  }
}




async function deleteMessage(id) {

  const confirmDelete = confirm(
    "Are you sure you want to delete this message?"
  );

  if (!confirmDelete) {
    return;
  }

  try {

    const response = await fetch(
      `http://localhost:5002/api/messages/${id}`,
      {
        method: "DELETE"
      }
    );

    const result = await response.json();

    if (response.ok) {

      projectMessage.textContent =
        "Message deleted successfully!";

      loadMessages();

    } else {

      projectMessage.textContent =
        result.message ||
        "Failed to delete message.";
    }

  } catch (error) {

    console.error("Delete message error:", error);

    projectMessage.textContent =
      "Could not connect to the server.";
  }
}
loadAdminProjects();
loadMessages();
const logoutButton =
  document.getElementById("logout-button");

if (logoutButton) {

  logoutButton.addEventListener("click", function () {

    sessionStorage.removeItem("adminLoggedIn");

    window.location.href = "login.html";

  });

}