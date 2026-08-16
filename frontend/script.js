// =====================================
// LOAD PROJECTS
// =====================================

async function loadProjects() {
  try {
    const response = await fetch(
      "http://localhost:5002/api/projects"
    );

    if (!response.ok) {
      throw new Error("Could not load projects");
    }

    const projects = await response.json();

    console.log("PROJECT DATA:", projects);

    const container =
      document.getElementById("projects-container");

    container.innerHTML = "";

    projects.forEach((project) => {

      const card = document.createElement("div");

      card.className = "project-card";

      // TITLE
      const title = document.createElement("h3");
      title.textContent = project.title;

      // DESCRIPTION
      const description = document.createElement("p");
      description.textContent = project.description;

      // TECHNOLOGIES
      const technologies = document.createElement("p");

      technologies.innerHTML =
        "<strong>Technologies:</strong> " +
        project.technologies.join(", ");

      // Add everything to card
      card.appendChild(title);
      card.appendChild(description);
      card.appendChild(technologies);

      // GitHub
      if (project.github) {
        const github = document.createElement("a");

        github.href = project.github;
        github.textContent = "GitHub";
        github.target = "_blank";

        card.appendChild(github);
      }

      // Demo
      if (project.demo) {
        const demo = document.createElement("a");

        demo.href = project.demo;
        demo.textContent = "Live Demo";
        demo.target = "_blank";

        card.appendChild(demo);
      }

      container.appendChild(card);
    });

  } catch (error) {
    console.error("PROJECT ERROR:", error);
  }
}


// =====================================
// CONTACT FORM
// =====================================

const contactForm =
  document.getElementById("contact-form");

if (contactForm) {

  contactForm.addEventListener(
    "submit",
    async function (event) {

      event.preventDefault();

      const name =
        document.getElementById("name").value;

      const email =
        document.getElementById("email").value;

      const message =
        document.getElementById("message").value;

      try {

        const response = await fetch(
          "http://localhost:5002/api/messages",
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json"
            },

            body: JSON.stringify({
              name: name,
              email: email,
              message: message
            })
          }
        );

        const result = await response.json();

        if (response.ok) {

          document.getElementById(
            "form-message"
          ).textContent =
            "Message sent successfully!";

          contactForm.reset();

        } else {

          document.getElementById(
            "form-message"
          ).textContent =
            result.message ||
            "Failed to send message.";
        }

      } catch (error) {

        console.error("CONTACT ERROR:", error);

        document.getElementById(
          "form-message"
        ).textContent =
          "Could not connect to the server.";
      }
    }
  );
}


// =====================================
// START
// =====================================

loadProjects();