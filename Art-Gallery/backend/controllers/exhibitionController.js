const Exhibition = require("../models/Exhibition");

// GET all exhibitions
exports.getAllExhibitions = async (req, res) => {
  try {
    const exhibitions = await Exhibition.find().sort({ date: 1 });
    res.status(200).json(exhibitions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single exhibition by ID
exports.getExhibitionById = async (req, res) => {
  try {
    const exhibition = await Exhibition.findById(req.params.id);
    if (!exhibition) {
      return res.status(404).json({ message: "Exhibition not found" });
    }
    res.status(200).json(exhibition);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE exhibition (Admin use)
exports.createExhibition = async (req, res) => {
  try {
    const exhibition = new Exhibition(req.body);
    await exhibition.save();
    res.status(201).json(exhibition);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE exhibition
exports.deleteExhibition = async (req, res) => {
  try {
    await Exhibition.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Exhibition deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
