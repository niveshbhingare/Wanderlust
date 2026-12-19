const express = require("express");
const router = express.Router({mergeParams : true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const { isLoggedin, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer')
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });


// Index Route
router.get("/", wrapAsync(listingController.index));

//New Route
router.get("/new", isLoggedin, listingController.renderNewForm);

//Show Route
router.get("/:id", wrapAsync(listingController.showListings));

//Create Route
router.post("/", isLoggedin, validateListing, upload.single("listing[image]"), wrapAsync(listingController.createListing));

//Edit Route
router.get("/:id/edit", isLoggedin, isOwner, wrapAsync(listingController.renderEditForm));

//Update Route
router.put("/:id", isLoggedin, isOwner, validateListing, upload.single("listing[image]"), wrapAsync(listingController.updateListing));

//Delete Route
router.delete("/:id", isLoggedin, isOwner, wrapAsync(listingController.destroyListing));

module.exports = router;