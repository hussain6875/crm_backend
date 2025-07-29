const Deal = require('../models/Deals');

// GET /api/deals - Fetch all deals

const getDeals = async (req,res)=>{
    try{
        const deals = await Deal.findAll();
        res.status(200).json(deals);
    }
    catch(err){
        console.log(err);
        res.status(500).json({message:"Error fetching the deals data"});
    }
};

// GET /api/deals/:id - Fetch deal by ID

const getDealByID = async(req,res)=>{
    try{
        
        const deal = await Deal.findByPk(req.params.id);
        
        if(!deal){
            res.status(404).json({message:"Deal not found"});
        }
        res.status(200).json(deal);
    }
    catch(err){
        console.log(err);
        res.status(500).json({message:"error fetching the deal data"});
    }
};

// POST /api/deals - Create new deal
const createDeal = async(req,res)=>{
    try{
        const {
            name,
            stage,
            amount,
            closeDate,
            priority,
            dealOwner,
            companyId,
            leadId
        } = req.body;
console.log(req.body);
        const newDeal = await Deal.create({
            name,
            stage,amount,
            closeDate,
            priority,
            dealOwner,
            companyId,
            leadId:leadId||null
        });
        res.status(201).json(newDeal);
    }
    catch(err){
        console.log(err);
        res.status(500).json({message:"Error creating Deal"});
    }
};

module.exports = {
    getDeals,
    getDealByID,
    createDeal
};