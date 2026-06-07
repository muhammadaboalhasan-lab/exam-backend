const dotenv = require("dotenv");
const mongoose = require("mongoose");
const app = require("./app");

//Injection the env on fist mount
dotenv.config({ path: "./config.env" });

//Uncating Misstyping Error
process.on("uncaughtException", (err) => {
  console.log("Uncaught Exception! 💥 Shutting down...");
  console.log(err.name, err.message);
  process.exit(1);
});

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
process.on("unhandledRejection", (err) => {
  console.log("Unhandled Rejection! 💥 Shutting down...");
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
