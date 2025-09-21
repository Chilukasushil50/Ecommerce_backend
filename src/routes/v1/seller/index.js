const router = require("express").Router();
router.use("/auth",require('./sellerAuth.routes'));
router.use("/product",require('./CreateProduct.route'));
router.use("/profile",require('./Sellerprofile.route'));
router.use("/notification",require('./notification.route'));
router.use("/discount",require('./createDiscount.route'));
router.use('/order',require('./updateOrderStatus.route'));



module.exports = router;