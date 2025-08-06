

const AsyncLock = require('async-lock');

const cloudscraper = require('cloudscraper');





const get_rates = async (req, res) => {
  const country = req.query.country || req.params.country;

  if (!country) {
    return res.status(400).json({ message: "Country is required" });
  }

  try {


    // Use cloudscraper to bypass Cloudflare and get response as text
    const response = await cloudscraper.get(`https://pvacodes.com/user/api/get_rates.php?country=${encodeURIComponent(country)}`);

    // Parse response into JSON (it’s a JSON string)
    const data = JSON.parse(response);

    // Send response to frontend
    return res.status(200).json(data);

  } catch (error) {
    console.error("Error fetching rates:", error.message);

    if (error.response) {
      return res.status(error.response.status).json({
        message: error.response.data || "Error from external API",
        status: error.response.status,
      });
    } else if (error.request) {
      return res.status(502).json({ message: "No response from external server" });
    } else {
      return res.status(500).json({ message: "Internal server error" });
    }
  }
};
























module.exports = { get_rates };
