const File = require("../models/Files");
const { deletePhysically } = require("../services/fileService");

const addNewImage = async (fileDetails) => {
  try {
    const file = await File.bulkCreate(fileDetails, { returning: true });
    return file;
  } catch (error) {
    throw error;
  }
};

const getImages = async (module, id) => {
  try {
    const data = await File.findAll({
      where: {
        [`${module}_id`]: id,
      },
      attributes: ["id", "filename", "filepath", "image", `${module}_id`, "createdAt"],
      raw: true,
    });

    const convertData = data.map((file) => {
      return {
        id: file.id,
        name: file.filename.replace(/^[^-]+-/, ""),
        image: file.image,
        path: file.filepath,
        [`${module}_id`]: file[`${module}_id`],
        upload_time: file.createdAt,
      };
    });

    return convertData;
  } catch (error) {
    throw error;
  }
};

const deleteImage = async (id) => {
  try {
    const file = await File.findByPk(id);
    if(!file) {
      throw new Error("File not found")
    }
    deletePhysically(file);
    const result = await File.destroy({ where: { id } });
    return result;
  } catch (error) {
    throw error;
  }
};

module.exports = { addNewImage, getImages, deleteImage };

