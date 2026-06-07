const express = require("express");
const { generateText } = require("../Controllers/aiController");

const router = express.Router();
router.route("/generate-text").post(generateText);

module.exports = router;
