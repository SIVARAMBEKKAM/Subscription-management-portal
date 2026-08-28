const express=require("express");
const app=express();
const mongoose=require('mongoose')
const cors=require("cors")
require('dotenv').config();
const bodyparser=require("body-parser");
const authRoutes = require("./authroutes");
const subscriptionRoutes=require("./subscriptionrouter")
const dashboardRoutes = require("./DashboardRouter");
const usageRoutes=require("./UsageRoutes");
const emailRoutes = require("./emailRoutes");
const mongodb=require("./db");
const cron = require("./cron");

const PORT=process.env.PORT || 8000;
mongodb();
app.use(cors());
app.use(bodyparser.json());
app.use("/api/auth", authRoutes);
app.use("/api/subscription",subscriptionRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/usage",usageRoutes);
app.use("/api/cron",cron);
app.listen(PORT,()=>{
    console.log("backend started");
})
