const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  createItem,
  getItems,
  getItem,
  updateItem,
  deleteItem,
} = require("../controllers/itemController");

router.post("/", auth, createItem);

router.get("/", auth, getItems);

router.get("/:id", auth, getItem);

router.put("/:id", auth, updateItem);

router.delete("/:id", auth, deleteItem);

module.exports = router;