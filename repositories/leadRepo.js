const Lead = require("../models/Leads")

const createLead = async (data) => {
  return await Lead.create(data);
};

const getAllLeads = async () => {
  return await Lead.findAll();
};

const getLeadById = async (id) => {
  return await Lead.findByPk(id);
};

const updateLead = async (id, data) => {
  await Lead.update(data, { where: { id } });
  return await Lead.findByPk(id);
};

module.exports = {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead
};
