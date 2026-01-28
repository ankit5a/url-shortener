const Url = require("../models/Url");
const generateCode = require("../utils/generateCode");

// CREATE SHORT URL
exports.createShortUrl = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ message: "URL is required" });
    }

    let shortCode = generateCode();

    // Ensure unique code
    while (await Url.findOne({ shortCode })) {
      shortCode = generateCode();
    }

    const newUrl = await Url.create({
      url,
      shortCode,
    });

    res.status(201).json(newUrl);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// RETRIEVE ORIGINAL URL
exports.getOriginalUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const urlData = await Url.findOne({ shortCode });

    if (!urlData) {
      return res.status(404).json({ message: "URL not found" });
    }

    // increase access count
    urlData.accessCount += 1;
    await urlData.save();

    // send response WITHOUT accessCount
    res.status(200).json({
      id: urlData._id,
      url: urlData.url,
      shortCode: urlData.shortCode,
      createdAt: urlData.createdAt,
      updatedAt: urlData.updatedAt,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE URL
exports.updateUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ message: "URL is required" });
    }

    const updatedUrl = await Url.findOneAndUpdate(
      { shortCode },
      { url },
      { new: true },
    );

    if (!updatedUrl) {
      return res.status(404).json({ message: "URL not found" });
    }

    res.status(200).json(updatedUrl);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE URL
exports.deleteUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const deleted = await Url.findOneAndDelete({ shortCode });

    if (!deleted) {
      return res.status(404).json({ message: "URL not found" });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET STATS
exports.getStats = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const urlData = await Url.findOne({ shortCode });

    if (!urlData) {
      return res.status(404).json({ message: "URL not found" });
    }

    res.status(200).json(urlData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
