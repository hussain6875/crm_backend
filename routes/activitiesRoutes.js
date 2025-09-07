const express = require("express");
const activityRoutes = express.Router();
const activityController = require("../controllers/activityController");
const { jwtHandler } = require("../middleware/jwtHandler");

activityRoutes.get("/:module/:id", jwtHandler, activityController.getAllActivities);
activityRoutes.post("/:module/create/:id", jwtHandler, activityController.createNewActivity);
module.exports = activityRoutes;
