const router = require("express").Router();
const notification = require('../../../controller/seller/profile');
const{ verifySeller} = require('../../../middleware')


router.get("/:id", verifySeller,async(req,res)=>{
    const result =await notification.notifications.getAllSellerNotification(req);
    res.status(result.status).send(result);
});

module.exports = router;
