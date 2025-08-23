const Deal = require('../../models/Deals');
const User = require('../../models/Users');

   const createDeal =  async (deal)=>{
        return await Deal.create(deal);
    }
   const findAll =  async ()=>{
            return await Deal.findAll({ include: [{ model: User, as: 'owner' }] });
    }
   const findById =  async (id)=>{
        return await Deal.findByPk(id,{include:[{model:User,as:'owner'}]});
    }
const updateDeal = async (id, updatedData) => {
  const deal = await Deal.findByPk(id);
  if (!deal) return null;

  await deal.update(updatedData);
  return deal;
};

module.exports = {
    createDeal,
    findAll,
    findById,
    updateDeal
};
