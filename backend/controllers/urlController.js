const { nanoid } = require("nanoid");
const validUrl = require("valid-url");
const Url = require("../models/Url");

const createShortUrl = async (req, res) => {
  const { longUrl, customCode } = req.body;

  if (!longUrl) {
    return res.status(400).json({ error: "longUrl is required" });
  }

  if (!validUrl.isWebUri(longUrl)) {
    return res.status(400).json({ error: "Please provide a valid URL" });
  }

  try {
    let shortCode = customCode?.trim();

    if (shortCode) {
      if (!/^[a-zA-Z0-9_-]{3,32}$/.test(shortCode)) {
        return res.status(400).json({
          error: "Custom code must be 3-32 characters and use only letters, numbers, _ or -",
        });
      }

      const existingCustomCode = await Url.findOne({ shortCode });
      if (existingCustomCode) {
        return res.status(409).json({ error: "Custom code is already in use" });
      }
    } else {
      let existingUrl;
      do {
        shortCode = nanoid(7);
        existingUrl = await Url.findOne({ shortCode });
      } while (existingUrl);
    }

    const url = await Url.create({ longUrl, shortCode });

    return res.json({
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
      longUrl: url.longUrl,
      clicks: url.clicks,
    });
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong, try again" });
  }
};

const redirectUrl = async (req, res) => {
  const { shortCode } = req.params;

  try {
    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).send("URL not found");
    }

    url.clicks += 1;
    await url.save();

    return res.redirect(url.longUrl);
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong, try again" });
  }
};

const getAllUrls = async (req, res) => {
  try {
    const urls = await Url.find().sort({ clicks: -1, createdAt: -1 });
    const mapped = urls.map((url) => ({
      _id: url._id,
      longUrl: url.longUrl,
      shortCode: url.shortCode,
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
      clicks: url.clicks,
      createdAt: url.createdAt,
    }));
    return res.json(mapped);
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong, try again" });
  }
};

module.exports = {
  createShortUrl,
  redirectUrl,
  getAllUrls,
};
