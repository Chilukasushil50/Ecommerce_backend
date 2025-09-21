const router = require("express").Router();
const orderStatus = require('../../../controller/seller/profile')
const{verifySeller} = require('../../../middleware');

router.post("/update/status",verifySeller,async(req,res)=>{
    const result = await orderStatus.UpdateOrderStatus.updateOrderItemStatus(req);
    res.status(result.status).send(result);
})




module.exports = router;