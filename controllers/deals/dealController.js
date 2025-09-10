const DealService = require('../../services/deals/DealService');
const errorHandler = require('../../middleware/errorHandler');

// GET /api/deals - Fetch all deals
const getDeals = async (req, res, next) => {
  try {
    const result = await DealService.getAllDeals();
    res.status(200).json(result);
  } catch (err) {
    err.status = 500;
    return errorHandler(err, req, res, next);
  }
};

// GET /api/deals/:id - Fetch deal by ID
const getDealByID = async (req, res, next) => {
  try {
    const result = await DealService.getDealById(req.params.id);
    res.status(200).json(result);
  } catch (err) {
    if (err.message.includes('not found')) {
      err.status = 404;
    } else {
      err.status = 500;
    }
    return errorHandler(err, req, res, next);
  }
};
// POST /api/deals - Create new deal
const createDeal = async (req, res, next) => {
    console.log("Received body:", req.body);
  try {
    const result = await DealService.createDeal(req.body);
    res.status(201).json(result);
  } catch (err) {
    if (err.message.includes('Missing required fields') || 
        err.message.includes('Invalid stage') || 
        err.message.includes('Invalid priority') ||
        err.message.includes('amount must be greater than 0') ||
        err.message.includes('Close date cannot be in the past')) {
      err.status = 400;
    } else {
      err.status = 500;
    }
    return errorHandler(err, req, res, next);
  }
};
// PUT /api/deals/:id - Update deal by ID
const updateDeal = async (req, res, next) => {
  try {
    const result = await DealService.updateDeal(req.params.id, req.body);
    res.status(200).json(result);
  } catch (err) {
    if (err.message.includes('not found')) {
      err.status = 404;
    } else if (err.message.includes('Invalid') || 
               err.message.includes('amount must be greater than 0') ||
               err.message.includes('Close date cannot be in the past')) {
      err.status = 400;
    } else {
      err.status = 500;
    }
    return errorHandler(err, req, res, next);
  }
};



module.exports = {
  getDeals,
  getDealByID,
  createDeal,
  updateDeal  
};
