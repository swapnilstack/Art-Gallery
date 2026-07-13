const express = require("express");
const router = express.Router();
const {
  getAllExhibitions,
  getExhibitionById,
  createExhibition,
  deleteExhibition,
} = require("../controllers/exhibitionController");

router.get("/", getAllExhibitions);
router.get("/:id", getExhibitionById);
router.post("/", createExhibition);
router.delete("/:id", deleteExhibition);

module.exports = router;
