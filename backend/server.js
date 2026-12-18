const path = require("path");
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const Contact = require("./models/Contact");

const app = express();

app.use(cors());
app.use(express.json());
app.use(
  express.static(path.join(__dirname, "../frontend/dist"))
);

app.get("/", (req, res) => {
  res.sendFile(
    path.join(__dirname, "../frontend/dist/index.html")
  );
});

app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const newContact = new Contact({
      name,
      email,
      message,
    });

    await newContact.save();

    res.status(201).json({
      success: true,
      message: "Contact saved successfully",
    });

  } catch (error) {
    console.error("Contact error:", error);

    res.status(500).json({
      success: false,
      message: "Error saving contact",
    });
  }
});

const startServer = async () => {
  await connectDB();

  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
};

startServer();
