const express = require("express");
const router = express.Router();
const mediaList = require("../data/mediaData");

// ✅ GET all media
router.get("/", (req, res) => {
  res.json(mediaList);
});

// ✅ POST new media
router.post("/", (req, res) => {
  const newMedia = { id: Date.now(), ...req.body };
  mediaList.push(newMedia);
  res.status(201).json(newMedia);
});

// ✅ PUT (update) existing media
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const index = mediaList.findIndex((item) => item.id == id);

  if (index === -1) {
    return res.status(404).json({ message: "Media not found" });
  }

  mediaList[index] = { ...mediaList[index], ...req.body };
  res.json(mediaList[index]);
});

// ✅ DELETE media
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const index = mediaList.findIndex((item) => item.id == id);

  if (index === -1) {
    return res.status(404).json({ message: "Media not found" });
  }

  const deletedItem = mediaList.splice(index, 1);
  res.json(deletedItem[0]);
});

module.exports = router;



