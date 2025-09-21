const router = require("express").Router();

router.use("/auth",require('./userAuth.route'));
router.use("/products",require('./products.route'));
router.use("/Order",require('./order.route'));
router.use("/OrderItem",require('./order.route'));
router.use("/Cart",require('./CreateCart.route'));
router.use("/CartItem",require('./CreateCart.route'));
router.use("/wishlist",require('./wishlist.route'));
router.use("/notification",require('./notification.route'));



module.exports = router;