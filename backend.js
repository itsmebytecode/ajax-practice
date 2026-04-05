
const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const dataFile = path.join(__dirname, "user.json");

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());

app.post("/user", async (req, res) => {
  try {
    const rawFile = await fs.readFile(dataFile, "utf8");
    const parsedFile = JSON.parse(rawFile);
    const users = Array.isArray(parsedFile) ? parsedFile : [parsedFile];

    users.push(req.body);

    await fs.writeFile(dataFile, JSON.stringify(users, null, 2));

    res.status(201).json({
      message: "User saved",
      data: req.body
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to save user",
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
