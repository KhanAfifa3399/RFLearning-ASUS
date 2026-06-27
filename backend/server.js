require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = require("./src/app");

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});