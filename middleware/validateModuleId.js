const Company = require("../models/Companies");
const Deal = require("../models/Deals");
const Lead = require("../models/Leads");
const Ticket = require("../models/Tickets");

const models = {
  company: Company,
  lead: Lead,
  deal: Deal,
  ticket: Ticket,
};

const validateModuleId = async (req, res, next) => {
  const { module, id } = req.params;
  const model = models[module];
  if (!model) {
    return res.status(400).json({ error: "Invalid module" });
  }

  const record = await model.findByPk(id);
  if (!record) {
    return res
      .status(404)
      .json({ error: `${module} with id ${id} not found.` });
  }

  next();
};

module.exports = validateModuleId;
