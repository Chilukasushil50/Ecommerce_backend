const router = require("express").Router();
const seller = require('../../../controller/seller/profile');
const{verifySeller}= require('../../../middleware')

router.get("/info/:id",verifySeller,async(req,res)=>{
    const result = await seller.sellerProductDetail.SellerProductDetails(req);
    res.status(result.status).send(result);
});


router.get('/mySettlement/:id',verifySeller,async(req,res)=>{
    const result = await seller.mySettlementList.settlements(req);
    res.status(result.status).send(result);
})


module.exports = router;