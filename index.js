import express, { request } from "express";
import mongoose from "mongoose";
import userRouter from "./router/userRouter.js";
import productRouter from "./router/productRouter.js";
import authorizeUser from "./lib/jwtMiddleware.js";

let mongoURI =
  "mongodb+srv://admin:1234@cluster0.wkw9rph.mongodb.net/?appName=Cluster0";

mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch(() => {
    console.log("Error connecting to mongodb");
  });

let app = express();

app.use(express.json());

app.use(authorizeUser);

app.use("/users", userRouter);

app.use("/products", productRouter);

function start() {
  console.log("Server is running on port 3000");
}

app.listen(3000, start);
