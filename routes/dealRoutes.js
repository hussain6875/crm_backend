const express = require('express');
const router = express.Router();
const{getDeals,getDealByID,createDeal} = require('../controllers/dealController');

router.get('/deals',getDeals);
router.get('/deals/:id',getDealByID);
router.post('/deals',createDeal);
module.exports= router;

// import express from 'express';
// import { getDeals, getDealByID, createDeal } from '../controllers/dealController.js';

// const router = express.Router();

// router.get('/deals', getDeals);
// router.get('/deals/:id', getDealByID);
// router.post('/deals', createDeal);

// export default router;
