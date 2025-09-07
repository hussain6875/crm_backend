const fs = require("fs");

const deletePhysically = (file) => {
  if (file.filepath && fs.existsSync(file.filepath)) {
    fs.unlinkSync(file.filepath);
  }
};

module.exports = { deletePhysically };
