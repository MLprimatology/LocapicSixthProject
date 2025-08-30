var express = require("express");
var router = express.Router();

require("../models/connection");
const Place = require("../models/places");

router.post("/", (req, res) => {
  const { nickname, name, longitude, latitude } = req.body;


  const newPlace = new Place({
    nickname,
    name,
    longitude,
    latitude,
  });

  newPlace.save().then(() => {
    res.json({ result: true });
  });
});

router.get("/:nickname", (req, res) => {
  const nickname = req.params.nickname;

  Place.find({ nickname }).then((places) => {
    res.json({ result: true, places });
  });
});

router.delete("/", (req, res) => {
  const { nickname, name } = req.body;
  Place.deleteOne({ nickname, name }).then((resp) => {
    res.json({ result: true });
  });
});

module.exports = router;
