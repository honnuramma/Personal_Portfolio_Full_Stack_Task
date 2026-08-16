const http = require("http");

const data = JSON.stringify({
  title: "My Portfolio Website",
  description: "A personal portfolio website showcasing my skills and projects.",
  technologies: [
    "HTML",
    "CSS",
    "JavaScript",
    "Node.js",
    "MongoDB"
  ],
  github: "",
  demo: ""
});

const options = {
  hostname: "localhost",
  port: 5001,
  path: "/api/projects",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(data)
  }
};

const request = http.request(options, (response) => {
  let result = "";

  response.on("data", (chunk) => {
    result += chunk;
  });

  response.on("end", () => {
    console.log("Status:", response.statusCode);
    console.log("Response:", result);
  });
});

request.on("error", (error) => {
  console.error("Error:", error.message);
});

request.write(data);
request.end();