const router = require("express").Router();

const coupon = require('../../../controller/admin/createCoupon');

router.post("/create",async(req,res)=>{
    const result = await coupon.makeCoupon.createCoupon(req);
    res.status(result.status).send(result);
});
router.delete("/delete/:id",async(req,res)=>{
    const result  = await coupon.deleteCoupon.deleteCoupon(req);
    res.status(result.status).send(result);
});

module.exports = router;
