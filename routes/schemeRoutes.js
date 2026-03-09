const express = require("express");

const router = express.Router();

const schemeController = require("../controllers/schemeController");


/* Get all schemes */

router.get("/",schemeController.getAllSchemes);


/* Recommend schemes */

router.post("/recommend",schemeController.recommendSchemes);

router.post("/life-event", schemeController.recommendByLifeEvent);


/* Add new scheme */

router.post("/add",schemeController.addScheme);


module.exports = router;