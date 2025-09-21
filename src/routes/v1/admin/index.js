

const router = require("express").Router();
router.use("/auth",require('./AdminAuth.routes'));
router.use("/category",require('./CreateCategory.route'));
router.use("/SubCategory",require('./CreateSubCategory.route'));
router.use("/seller",require('./SellerList.route'));
router.use("/products",require('./productList.routes'));
router.use("/coupon",require('./createCoupon.route'));
router.use("/users",require('./user.route'))


module.exports = router;