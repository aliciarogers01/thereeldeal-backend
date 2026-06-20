const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("The Reel Deal backend is running.");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "thereeldeal-backend"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
