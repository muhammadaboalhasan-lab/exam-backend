const dotenv = require("dotenv");
const mongoose = require("mongoose");
const app = require("./app");

//Injection the env on fist mount
dotenv.config({ path: "./config.env" });

//Uncating Misstyping Error

//Initialization the connection
const DB = process.env.DATABASE.replace(
  "<PASSWORD>",
  process.env.DATABASE_PASSWORD,
);

//Create a connection with DATABASE
mongoose.connect(DB).then((con) => {
  console.log("DB Connected Successfuly 🏬");
});

//Running Server
const server = app.listen(process.env.PORT, () => {
  console.log("Server is running 🚀");
});

//Uncating Promise Error
