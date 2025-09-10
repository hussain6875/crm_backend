const express = require("express");
const upload = require("../middleware/upload");
const File = require("../models/Files");
const fileRoutes = express.Router();
const fileController = require("../controllers/fileController");
const validateModuleId = require("../middleware/validateModuleId");
const { jwtHandler } = require("../middleware/jwtHandler");

fileRoutes.post(
  "/:module/:id",
  jwtHandler,
  validateModuleId,
  upload.array("attachments", 10),
  fileController.addNewImage
);
fileRoutes.get("/:module/:id", jwtHandler, fileController.getImageById);
fileRoutes.delete("/:id", jwtHandler, fileController.deleteImage);

module.exports = fileRoutes;

