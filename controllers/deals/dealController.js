const DealRepository = require('../../repositories/deals/DealRepository');



// GET /api/deals - Fetch all deals
const getDeals = async (req, res) => {
  try {
    const deals = await DealRepository.findAll();
    res.status(200).json(deals);
  } catch (err) {
    res.status(500).json({ message: "Error fetching the deals data" });
  }
};

// GET /api/deals/:id - Fetch deal by ID
const getDealByID = async (req, res) => {
  try {
 
 
    const deal = await DealRepository.findById(req.params.id);
    if (!deal) {
      return res.status(404).json({ message: "Deal not found" });
    }
    
    res.status(200).json(deal);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching the deal data" });
  }
};
// POST /api/deals - Create new deal
const createDeal = async (req, res) => {
  try {
    const {
      name,
      stage,
      amount,
      closeDate,
      priority,
      dealOwner,
      companyId,
      leadId,
    } = req.body;
    const newDeal = await DealRepository.createDeal({
      name,
      stage,
      amount,
      closeDate,
      priority,
      dealOwner,
      companyId: companyId || null,
      leadId: leadId || null,
    });

    res.status(201).json(newDeal);
  } catch (err) {
    res.status(500).json({ message: "Error creating Deal" });
  }
};
// PUT /api/deals/:id - Update deal by ID
const updateDeal = async (req, res) => {
  try {
 
 const dealId = req.params.id;
 const updatedData = req.body;
    const updatedDeal = await DealRepository.updateDeal(dealId,updatedData);
    if (!updatedDeal) {
      return res.status(404).json({ message: "Deal not found" });
    }
    
    res.status(200).json(updatedDeal);
  } catch (err) {
    console.error("Error updating deal:", err);
 res.status(500).json({ message: "Server error updating deal" });  }
};

module.exports = {
  getDeals,
  getDealByID,
  createDeal,
  updateDeal
};
