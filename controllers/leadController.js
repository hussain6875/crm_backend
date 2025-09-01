const leadRepository = require('../repositories/leadRepo');

exports.createLead = async (req, res) => {
  try {
    console.log( req.body)
    const lead = await leadRepository.createLead(req.body); 
    res.status(201).json(lead);
  } catch (error) {
    console.log("create lead erro",error);
    
    res.status(500).json({ message: "Failed to create lead", error: error.message });
  }
};

exports.getAllLeads = async (req, res) => {
  try {
    const leads = await leadRepository.getAllLeads();
    res.status(200).json(leads);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch leads", error: error.message });
  }
};

exports.getLeadById = async (req, res) => {
  try {
    const lead = await leadRepository.getLeadById(req.params.id);
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    res.status(200).json(lead);
  } catch (error) {
    res.status(500).json({ message: "Error fetching lead", error: error.message });
  }
};

exports.updateLead = async (req, res) => {
  console.log(req);
  try {
    const updatedLead = await leadRepository.updateLead(req.params.id, req.body);
    
    res.status(200).json(updatedLead);
  } catch (error) {
    res.status(500).json({ message: "Failed to update lead", error: error.message });
  }
};

