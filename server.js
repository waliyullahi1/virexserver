require("dotenv").config();
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3500;
const path = require("path");
const { logger } = require("./middleware/logEvent");
const cors = require("cors");
const errorHandle = require("./middleware/erroHandle");
// const corsOptions = require("./config/corsOptions");
const verifyJWT = require("./middleware/verifyJWT");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const credentials = require("./middleware/credentials");

connectDB();


app.use(logger);



const corsOptions = {

  origin: ['https://virex.codes','https://www.virex.codes', 'http://localhost:3000'],
  credentials: true,
   optionsSuccessStatus:200

};
app.use(cors(corsOptions));

//Build-in middleware to handle urlencoded form data
app.use(express.urlencoded({ extended: false }));

app.use(express.json());

//middleware for cookies
app.use(cookieParser());

// serve static  public
app.use("/", express.static(path.join(__dirname, "/public")));

// //routes
// app.use("/", require("./route/root"));


app.use("/getRates", require("./route/sms"));

 


//handle error
app.use(errorHandle);

mongoose.connection.once("open", () => {
  console.log("connected to mangoosedb");

  app.listen(PORT, () => console.log(`serves run on Port ${PORT}`));
});
