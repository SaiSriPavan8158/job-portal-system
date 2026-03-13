const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);

app.get("/", (req,res)=>{
res.send("Job Portal API Running");
});
app.post("/test", (req,res)=>{
    res.send("Test route working");
});
app.listen(5000, ()=>{
console.log("Server running on port 5000");
});