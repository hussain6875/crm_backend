const { Sequelize } = require("sequelize");
const Call = require("../models/Calls");
const Email = require("../models/Emails");
const Meeting = require("../models/Meetings");
const Note = require("../models/Notes");
const Task = require("../models/Tasks");
const {
  setAllActivities,
  newAddingActivity,
} = require("../services/activityService");
const User = require("../models/Users");

const getAllActivities = async (module, id) => {
  try {
    // Validate module parameter
    if (!module || module === 'undefined') {
      throw new Error('Module parameter is required and cannot be undefined');
    }
    
    const moduleType = `${module}_id`;
    const callTable = await Call.findAll({
      attributes: [
        "id",
        "outcome",
        "call_time",
        "note",
        "createdAt",
        moduleType,
        [Sequelize.col("connectedUser.username"), "connected"],
      ],
      where: { [moduleType]: id },
      include: [
        {
          model: User,
          as: "connectedUser",
          attributes: [],
        },
      ],
      raw: true,
    });
    const emailTable = await Email.findAll({
      attributes: [
        "id",
        "sender_id",
        "recipients",
        "cc_recipients",
        "bcc_recipients",
        "subject",
        "body_text",
        "createdAt",
        moduleType,
      ],
      where: { [moduleType]: id },
    });
    const meetingTable = await Meeting.findAll({
      attributes: [
        "id",
        "title",
        "start_date",
        "start_time",
        "end_time",
        "location",
        "note",
        "meeting_attendees",
        "createdAt",
        moduleType,
      ],
      where: { [moduleType]: id },
    });
    const noteTable = await Note.findAll({
      attributes: ["id", "content", "createdAt", moduleType],
      where: { [moduleType]: id },
    });
    const taskTable = await Task.findAll({
      attributes: [
        "id",
        "name",
        "due_date",
        "priority",
        "task_type",
        "note",
        "assigned",
        "createdAt",
        moduleType,
      ],
      where: { [moduleType]: id },
    });
    const activities = setAllActivities(
      callTable,
      emailTable,
      meetingTable,
      noteTable,
      taskTable
    );
    return activities;
  } catch (error) {
    throw error;
  }
};

const createNewActivity = async (module, id, activity, values) => {
  try {
  
    const models = { Call, Email, Meeting, Note, Task };
    function capitalize(str) {
      if (!str) return "";
      return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }
     // Singularize if needed
    activity = activity.endsWith('s') ? activity.slice(0, -1) : activity;
   
    activity = capitalize(activity);
    const newValue = newAddingActivity(values, module, id);
    const Model = models[activity];
      const result = await Model.create(newValue);
    return activity;
  } catch (error) {
    throw error;
  }
};

module.exports = { getAllActivities, createNewActivity };
