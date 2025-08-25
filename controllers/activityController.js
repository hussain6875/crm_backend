const activityRepo = require("../repositories/activityRepo");

const getAllActivities = async (req, res, next) => {
  try {
    const { id, module } = req.params;
    const activities = await activityRepo.getAllActivities(module, id);
    res.status(200).json({ activities: activities });
  } catch (error) {
    next(error);
  }
};

const createNewActivity = async (req, res, next) => {
  try {
    const { module, id } = req.params;
    const { activity } = req.query;   
    const values = req.body;
    const result = await activityRepo.createNewActivity(
      module,
      id,
      activity,
      values
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllActivities, createNewActivity };
