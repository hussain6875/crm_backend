const DealRepository = require('../../repositories/deals/DealRepository');


  
 //Get all deals
   
   const getAllDeals=async ()=> {
    try {
      const deals = await DealRepository.findAll();
      return {
        success: true,
        data: deals,
        count: deals.length
      };
    } catch (error) {
      throw new Error(`Failed to fetch deals: ${error.message}`);
    }
  }

  
    // Get deal by ID with validation
   
  const getDealById=async (dealId)=> {
    if (!dealId || isNaN(dealId)) {
      throw new Error('Invalid deal ID provided');
    }

    try {
      const deal = await DealRepository.findById(dealId);
     if (!deal) {
        throw new Error('Deal not found');
      }

      return {
        success: true,
        data: deal
      };
    } catch (error) {
      throw new Error(`Failed to fetch deal: ${error.message}`);
    }
  }

  
    // Create new deal with logic validation
   
  const createDeal=async (dealData)=> {
    // Validate required fields
    const requiredFields = ['name', 'stage', 'amount', 'dealOwner'];
    const missingFields = requiredFields.filter(field => !dealData[field]);
    
    if (missingFields.length > 0) {
      throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }

    // fields validations
    if (dealData.amount <= 0) {
      throw new Error('Deal amount must be greater than 0');
    }

    if (dealData.closeDate && new Date(dealData.closeDate) < new Date()) {
      throw new Error('Close date cannot be in the past');
    }

    // Validate stage
    const validStages = [
      'appointment Scheduled',
      'Contract Sent',
      'Closed Won',
      'Nagotiation',
      'Closed Lost ',
      'Decision Maker Bought In',
      'Presentation Scheduled',
      'Qualified to Buy'
    ];
    if (!validStages.includes(dealData.stage)) {
      throw new Error(`Invalid stage. Must be one of: ${validStages.join('')}`);
    }

    // Validate priority
    if (dealData.priority) {
      const validPriorities = ['Low', 'Medium', 'High'];
      if (!validPriorities.includes(dealData.priority)) {
        throw new Error(`Invalid priority.`);
      }
    }

    try {
      const newDeal = await DealRepository.createDeal({
        name: dealData.name.trim(),
        stage: dealData.stage,
        amount: parseFloat(dealData.amount),
        closeDate: dealData.closeDate || null,
        priority: dealData.priority,
        dealOwner: dealData.dealOwner,
        companyId: dealData.companyId || null,
        leadId: dealData.leadId || null
      });

      return {
        success: true,
        data: newDeal,
        message: 'Deal created successfully'
      };
    } catch (error) {
      throw new Error(`Failed to create deal: ${error.message}`);
    }
  }

  
    // Update deal with validation

  const updateDeal=async (dealId, updateData)=> {
    if (!dealId || isNaN(dealId)) {
      throw new Error('Invalid deal ID provided');
    }

    // Check if deal exists
    const existingDeal = await DealRepository.findById(dealId);
    if (!existingDeal) {
      throw new Error('Deal not found');
    }

    // Validate update data
    if (updateData.amount !== undefined && updateData.amount <= 0) {
      throw new Error('Deal amount must be greater than 0');
    }

    if (updateData.closeDate && new Date(updateData.closeDate) < new Date()) {
      throw new Error('Close date cannot be in the past');
    }

    if (updateData.stage) {
      const validStages = [
        'appointment Scheduled',
        'Contract Sent',
        'Closed Won',
        'Nagotiation',
        'Closed Lost ',
        'Decision Maker Bought In',
        'Presentation Scheduled',
        'Qualified to Buy'
      ];
      if (!validStages.includes(updateData.stage)) {
        throw new Error(`Invalid stage. Must be one of: ${validStages.join(', ')}`);
      }
    }

    if (updateData.priority) {
      const validPriorities = ['Low', 'Medium', 'High', 'Critical'];
      if (!validPriorities.includes(updateData.priority)) {
        throw new Error(`Invalid priority. Must be one of: ${validPriorities.join(', ')}`);
      }
    }

    // cleaning before updating deal data
    const cleanUpdateData = {};
    if (updateData.name) cleanUpdateData.name = updateData.name.trim();
    if (updateData.stage) cleanUpdateData.stage = updateData.stage;
    if (updateData.amount !== undefined) cleanUpdateData.amount = parseFloat(updateData.amount);
    if (updateData.closeDate !== undefined) cleanUpdateData.closeDate = updateData.closeDate;
    if (updateData.priority) cleanUpdateData.priority = updateData.priority;
    if (updateData.dealOwner) cleanUpdateData.dealOwner = updateData.dealOwner;
    if (updateData.companyId !== undefined) {
      cleanUpdateData.companyId = updateData.companyId === '' ? null : updateData.companyId;
    }
    if (updateData.leadId !== undefined) {
      cleanUpdateData.leadId = updateData.leadId === '' ? null : updateData.leadId;
    }

    try {
      const updatedDeal = await DealRepository.updateDeal(dealId, cleanUpdateData);
      
      return {
        success: true,
        data: updatedDeal,
        message: 'Deal updated successfully'
      };
    } catch (error) {
      throw new Error(`Failed to update deal: ${error.message}`);
    }
  }
 


module.exports = {
    getAllDeals,
    getDealById,
    createDeal,
    updateDeal  
}
