const express = require("express");
const { createShortUrl, redirectUrl, getAllUrls } = require("../controllers/urlController");

const router = express.Router();

router.post("/api/shorten", createShortUrl);
router.get("/api/urls", getAllUrls);
router.get("/:shortCode", redirectUrl);

module.exports = router;

