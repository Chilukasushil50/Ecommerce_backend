const router = require("express").Router();
router.use("/admin",require('./admin'));
router.use("/seller",require('./seller'));
router.use("/user",require('./user'));

module.exports = router;