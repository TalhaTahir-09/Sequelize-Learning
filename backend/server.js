const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const sequelize= require("./config/database.js")
require("dotenv").config();

const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use(express.json());
// async function databaseFn() {
//   try {
//     console.log(sequelize.models.User)
//     await sequelize.authenticate()
//     console.log("Connections was successfully established")
//   } catch (error) {
//     console.log("Something went wrong with the db")

//   }
// }databaseFn();

app.use("/api/users", userRoutes);
console.log(`App is running on port ${process.env.PORT}`)