const fileRepo = require("../repositories/fileRepo");

const addNewImage = async (req, res, next) => {
  try {
    const { module, id } = req.params;
    const files = req.files.map((f) => ({
      filename: f.filename,
      filepath: `uploads/${module}/${f.filename}`,
      image: `http://localhost:8080/uploads/${module}/${f.filename}`,
      filetype: f.mimetype,
      [`${module}_id`]: id,
    }));
    const result = await fileRepo.addNewImage(files);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

const getImageById = async (req, res, next) => {
  try {
    const { module, id } = req.params;
    const data = await fileRepo.getImages(module, id);
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

const deleteImage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await fileRepo.deleteImage(id);
    if (result === 0) {
      res.status(404).json({ message: "Image not found" });
    }
    res.status(200).json({ message: "Image Deleted Successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { addNewImage, getImageById, deleteImage };

