const setAllActivities = (calls, emails, meetings, notes, tasks) => {
  const activities = {
    calls,
    emails,
    meetings,
    notes,
    tasks,
  };
  return activities;
};

const newAddingActivity = (data, module, id) => {
  const moduleType = `${module}_id`;
  return {
    ...data,
    [moduleType]: id,
  };
};

module.exports = { setAllActivities, newAddingActivity };
