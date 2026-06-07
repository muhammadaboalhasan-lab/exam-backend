const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "A movie must have a title"],
  },
  genre: {
    type: String,
    required: [true, "A movie must have a genre"],
  },
  description: {
    type: String,
    required: [true, "A movie must have a description"],
  },
});

movieSchema.set("toJSON", {
  getters: true,
  versionKey: false,
  transform: function (doc, ret) {
    ret.id = ret._id;
    delete ret._id;
  },
});

const Movie = mongoose.model("Movie", movieSchema);

module.exports = Movie;
