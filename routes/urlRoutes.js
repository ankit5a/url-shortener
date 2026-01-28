const express = require("express");
const router = express.Router();

const {
  createShortUrl,
  getOriginalUrl,
  updateUrl,
  deleteUrl,
  getStats,
} = require("../controllers/urlController");

router.post("/shorten", createShortUrl);

router.get("/shorten/:shortCode", getOriginalUrl);

router.put("/shorten/:shortCode", updateUrl);

router.delete("/shorten/:shortCode", deleteUrl);

router.get("/shorten/:shortCode/stats", getStats);

module.exports = router;
