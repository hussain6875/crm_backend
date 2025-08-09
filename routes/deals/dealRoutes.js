const express = require("express");
const router = express.Router();
const {
  getDeals,
  getDealByID,
  createDeal,
} = require("../../controllers/deals/dealController");

router.get("/deals", getDeals);
router.get("/deals/:id", getDealByID);
router.post("/deals", createDeal);
module.exports = router;
