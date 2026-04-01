const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({ origin: ["http://localhost:5173", "https://resource-link-eight.vercel.app"], credentials: true }));
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/twits", require("./routes/twit"));
app.use("/api/users", require("./routes/user"));
app.use("/api/agreements", require("./routes/agreement"));

app.get("/", (req, res) => res.send("ResourceLink API Running"));

module.exports = app;