const Deal = require("../../models/Deals");
const User = require("../../models/User");

//define associations
Deal.belongsTo(User, {
  foreignKey: 'dealOwner',
  as: 'owner'
});
User.hasMany(Deal, {
  foreignKey: 'dealOwner',
  as: 'deals'
});

// GET /api/deals - Fetch all deals
const getDeals = async (req, res) => {
  try {
    const deals = await Deal.findAll(
        {
        include:{
            model:User,
            as:'owner',//as used in association
            attributes:['userName']//to fetch only usernames.
        }
    }
);

    res.status(200).json(deals);
  } catch (err) {
   console.log(err);
    res.status(500).json({ message: "Error fetching the deals data" });
  }
};

// GET /api/deals/:id - Fetch deal by ID
const getDealByID = async (req, res) => {
  try {
    const deal = await Deal.findByPk(req.params.id
        ,{
        include: [
                {
                    model: User,
                    as: 'owner',            // alias used in the association
                    attributes: ['userName'] // only fetch username
                }
            ]        
    }
);

    if (!deal) {
      return res.status(404).json({ message: "Deal not found" });
    }
    console.log(deal);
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
      leadId
    } = req.body;
console.log({dealOwner});
    const newDeal = await Deal.create({
      name,
      stage,
      amount,
      closeDate,
      priority,
      dealOwner,
      companyId:companyId||null,
      leadId: leadId || null
    });

    res.status(201).json(newDeal);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error creating Deal" });
  }
};

module.exports = {
  getDeals,
  getDealByID,
  createDeal,
};
