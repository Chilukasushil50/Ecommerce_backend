const router = require("express").Router();
const user = require('../../../controller/user/productDetails');
const review = require('../../../controller/user/Review')
const{verifyUser } = require('../../../middleware')

router.get("/Details",async(req,res)=>{
    const result = await user.product.productList(req);
    res.status(result.status).send(result)
});

router.get("/categoryList",async(req,res)=>{
   const result = await user.categoryList.categoryList(req);
   res.status(result.status).send(result);
});

router.get("/BestSeller",async(req,res)=>{
    const result = await  user.bestSeller.BestSeller(req);
    res.status(result.status).send(result)
});

router.get("/search",async(req,res)=>{
    const result = await user.searchProduct.SearchProduct(req);
    res.status(result.status).send(result);
});

router.post("/review",verifyUser,async(req,res)=>{
    const result = await review.review.GiveReview(req);
    res.status(result.status).send(result)
});

module.exports = router;

