import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import employeeRoutes from "./routes/employees.routes.js";
dotenv.config();
const PORT = process.env.PORT || 5000;
const app = express();
app.use(express.json());
app.use("/api/employees/", employeeRoutes);
app.get("/", (req, res) => {
  res.send("Hello am running fine....");
});
const startServer = async () => {
  await connectDb();
  app.listen(PORT, () => {
    console.log(`HRMS server running on port ${PORT}`);
  });
};
startServer();
