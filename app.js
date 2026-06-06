const cors = require("cors");
const express = require("express");
const ai = require("ai");

//Initialization the Express Server
const app = express();

//Middleware Hooks
app.use(cors());
app.use(express.json());

app.get("/", (req, res, next) => {
  res.status(200).json({ replay: "Good afternoon" });
});

module.exports = app;
