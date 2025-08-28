const express = require("express");
const router = express.Router();
const dealController = require("../../controllers/deals/dealController");
const { jwtHandler} = require('../../middleware/jwtHandler');


router.get("/",jwtHandler,dealController.getDeals);
router.get("/:id",jwtHandler,dealController.getDealByID);
router.post("/",jwtHandler,dealController.createDeal);
router.put("/:id",jwtHandler, dealController.updateDeal);
module.exports = router;
