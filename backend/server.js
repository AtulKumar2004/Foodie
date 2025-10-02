 footer
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import paymentRoute from "./routes/paymentRoute.js";
import restaurantRoutes from "./routes/restaurantRoutes.js";
import authRoutes from './routes/authRoute.js';
import cookieParser from 'cookie-parser';



import "dotenv/config";

import express from 'express'
import cors from 'cors'
import { connectDB } from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRouter from "./routes/authRoute.js"


dotenv.config();

 main
// app config
const app = express();
const port = 4000;

 footer

app.use(cookieParser());

 main
// middleware
app.use(express.json());
app.use(cookieParser());

// CORS setup for cookies
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true // allow cookies to be sent
}));



// db connection
await connectDB();

// api endpoints
 footer
app.use("/api/food", foodRouter);
app.use("/api/cart", cartRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/payment", paymentRoute);
app.use("/api/restaurant", restaurantRoutes);
app.use("/api/auth", authRoutes);


app.use("/api/auth",authRouter);
app.use("/api/food",foodRouter);
 main

app.get("/", (req, res) => {
  res.send("api working");
});

footer
app.listen(port, () => {
  console.log(`server started on port ${port}`);
});

app.listen(port, async()=>{
    console.log(`server started on port ${port}`);
    await connectDB();
});
 main
