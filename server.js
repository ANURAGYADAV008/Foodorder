const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = 3000;

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36",
  Accept: "application/json",
  Referer: "https://www.swiggy.com/",
  "Accept-Language": "en-US,en;q=0.9",
};

app.use(
  cors({
    origin: "http://localhost:1234",
    methods: ["GET"],
  })
);

app.get("/api/restaurants", async (req, res) => {
  try {
    const { lat, lng } = req.query;

    const response = await axios.get(
      "https://www.swiggy.com/dapi/restaurants/list/v5",
      {
        params: {
          lat,
          lng,
          "is-seo-homepage-enabled": true,
          page_type: "DESKTOP_WEB_LISTING",
        },
        headers: HEADERS,
      }
    );

    console.log(response);

    res.status(200).json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(400).json({ message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/api/restaurant/menu/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { lat, lng } = req.query;

    const response = await axios.get(
      "https://www.swiggy.com/mapi/menu/pl",
      {
        params: {
          "page-type": "REGULAR_MENU",
          "complete-menu": true,
          lat,
          lng,
          restaurantId: id,
        },
        headers: HEADERS,
      }
    );

    res.status(200).json(response.data);

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(400).json({ message: error.message });
  }
});

app.listen(PORT, () => {
    console.log(`server Start Runningf at PORT ${PORT}`);
})