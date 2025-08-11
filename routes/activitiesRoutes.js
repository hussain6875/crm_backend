const express = require("express");
const activityRoutes = express.Router();
const activityController = require("../controllers/activityController");

activityRoutes.get("/:module/:id", activityController.getAllActivities);
activityRoutes.post("/:module/create/:id", activityController.createNewActivity);

module.exports = activityRoutes;
