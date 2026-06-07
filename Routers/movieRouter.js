const express = require("express");
const router = express.Router();
const {
  getMovies,
  createMovie,
  getMovie,
  updateMovie,
  deleteMovie,
  searchMovies,
} = require("../Controllers/movieController");

router.route("/search").post(searchMovies);

router.route("/").get(getMovies).post(createMovie);
router.route("/:id").get(getMovie).patch(updateMovie).delete(deleteMovie);

module.exports = router;
