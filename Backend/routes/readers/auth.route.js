const express = require('express');
const router = express.Router();
const verifyToken = require('../../middleware/auth.middleware');

const controller = require("../../controller/readers/auth.controller");
const { authorize } = require('../../middleware/authorize.middleware');

router.post("/login", controller.login);

router.post("/signup", controller.signup);

router.post("/logout", controller.logout);

router.put("/change-password",verifyToken, authorize('Reader'), controller.changePassword);

module.exports = router;