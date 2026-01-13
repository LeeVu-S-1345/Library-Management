const express = require('express');
const router = express.Router();
const verifyToken = require('../../middleware/auth.middleware');

const controller = require("../../controller/readers/profile.controller");
const { authorize } = require('../../middleware/authorize.middleware');

router.get("/", verifyToken, authorize('Reader'), controller.getProfile);

router.put("/update", verifyToken, authorize('Reader'), controller.updateProfile);

module.exports = router;