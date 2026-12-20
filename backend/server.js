import express from "express";
import "dotenv/config";
import connectDb from "./database/db.js";
import userRoute from "./routes/userRoute.js";
import cors from "cors";

const app = express();

const PORT = process.env.PORT || 8000;

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);

// Routes
app.use("/user", userRoute);

// Start server
app.listen(PORT, async () => {
  try {
    await connectDb();
    console.log(`Server running at http://localhost:${PORT}`);
  } catch (error) {
    console.log("Database connection failed:", error);
  }
});
