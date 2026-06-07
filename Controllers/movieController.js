const Movie = require("../Models/movieModel");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/AppError");

exports.getMovies = catchAsync(async (req, res, next) => {
  const movies = await Movie.find();
  res.status(200).json({ status: "success", data: movies });
});

exports.getMovie = catchAsync(async (req, res, next) => {
  const movie = await Movie.findById(req.params.id);
  res.status(200).json({ status: "success", data: movie });
});

exports.createMovie = catchAsync(async (req, res, next) => {
  const newMovie = await Movie.create(req.body);
  res.status(201).json({ status: "success", data: newMovie });
});

exports.updateMovie = catchAsync(async (req, res, next) => {
  const updatedMovie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.status(200).json({ status: "success", data: updatedMovie });
});

exports.deleteMovie = catchAsync(async (req, res, next) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.status(200).json({ status: "success", data: null });
});

exports.searchMovies = catchAsync(async (req, res, next) => {
  const { name } = req.query;
  const movies = await Movie.find({
    title: { $regex: `^${name}`, $options: "i" },
  });
  res.status(200).json({ status: "success", data: movies });
});
