const express = require("express");
const router = express.Router();
const dealController = require("../../controllers/deals/dealController");

router.get("/",dealController.getDeals);
router.get("/:id",dealController.getDealByID);
router.post("/",dealController.createDeal);
router.put("/:id",dealController.updateDeal);
module.exports = router;
