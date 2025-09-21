const router = require("express").Router();
const cart = require('../../../controller/user/cart');
const{verifyUser} = require('../../../middleware')
//cart routes
router.post("/create",verifyUser,async(req,res)=>{
    const result = await cart.createCart.createCart(req);
    res.status(result.status).send(result);
});

router.delete("/delete/:id",verifyUser,async(req,res)=>{
    const result = await cart.DeleteCart.DeleteCart(req);
    res.status(result.status).send(result);
});

router.get("/list",verifyUser,async(req,res)=>{
    const result = await cart.cartList.CartList(req);
    res.status(result.status).send(result);
});

//cartItem routes

router.post("/Add",verifyUser,async(req,res)=>{
    const result = await cart.AddItem.AddCartItem(req);
    res.status(result.status).send(result);
});

router.delete("/delete/:id",verifyUser,async(req,res)=>{
    const result =await cart.DeleteItem.DeleteCartItem(req);
    res.status(result.status).send(result);
});

router.get("/list",verifyUser,async(req,res)=>{
    const result = await cart.cartItemList.CartItemList(req);
    res.status(result.status).send(result);
})

module.exports = router;