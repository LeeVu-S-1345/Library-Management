const express = require('express');
const router = express.Router();
const verifyToken = require('../../middleware/auth.middleware');

const controller = require("../../controller/readers/borrowing.controller");
const { authorize } = require('../../middleware/authorize.middleware');

router.get("/borrowing", verifyToken, authorize("Reader"), controller.borrowing);

router.get("/history", verifyToken, authorize('Reader'), controller.borrowed);

router.get("/", verifyToken, authorize("Reader"), controller.getBooks);

module.exports = router;