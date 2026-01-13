const express = require('express');
const router = express.Router();
const verifyToken = require('../../middleware/auth.middleware');

const controller = require("../../controller/readers/dashboard.controller");
const { authorize } = require('../../middleware/authorize.middleware');

router.get("/summary", verifyToken, authorize('Reader'), controller.summary);

router.get("/due-soon-books", verifyToken, authorize('Reader'), controller.dueSoonBooks);

module.exports = router;