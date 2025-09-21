const router = require("express").Router();
const Order = require('../../../controller/user/order');
const{verifyUser} = require('../../../middleware')

router.post("/create",verifyUser,async(req,res)=>{
    const result =await Order.OrderDetail.OrderDetails(req);
    res.status(result.status).send(result);
});

router.delete("/delete/:id",verifyUser,async(req,res)=>{
    const result =await Order.cancelOrder.cancelOrder(req);
    res.status(result.status).send(result);
});

router.get("/list",verifyUser,async(req,res)=>{
    const result = await Order.orderList.OrderList(req);
    res.status(result.status).send(result);
});


router.post("/Add",verifyUser,async(req,res)=>{
    const result = await Order.orderItem.FillOrderItemDetails(req);
    res.status(result.status).send(result);
});


router.delete("/item/delete/:id",verifyUser,async(req,res)=>{
    const result = await Order.DeleteItem.DeleteOrderItem(req);
    res.status(result.status).send(result);
});


router.get("/item/list/:userId",verifyUser,async(req,res)=>{
    const result = await Order.orderItemList.OrderItemList(req);
    res.status(result.status).send(result);
});

module.exports = router;