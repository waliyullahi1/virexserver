const express = require("express");
const router = express.Router();
const {get_rates} = require("../controllers/sms");


router.get("/apps/:country",  get_rates);


module.exports = router;
