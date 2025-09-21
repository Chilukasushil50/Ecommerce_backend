const router = require("express").Router();
const wishlist = require('../../../controller/user/wishlist');
const{verifyUser } = require('../../../middleware')


router.post("/Add",verifyUser,async(req,res)=>{
    const result = await wishlist.AddToWishlist.Wishlist(req);
    res.status(result.status).send(result);
});


router.get("/list",verifyUser,async(req,res)=>{
   const result = await wishlist.wishListDetails.wishlistDetails(req);
   res.status(result.status).send(result)
});


router.delete("/delete/:id",verifyUser,async(req,res)=>{
   const result = await wishlist.DeleteWishlistItem.DeleteWishListItem(req);
   res.status(result.status).send(result);
});

module.exports = router;
