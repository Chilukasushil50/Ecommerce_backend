const router = require("express").Router();
const discount = require('../../../controller/seller/createDiscount');
const{verifySeller} = require('../../../middleware')

router.post("/create",verifySeller,async(req,res)=>{
    const result = await discount.createDiscount.createDiscount(req);
    res.status(result.status).send(result);
});
router.delete("/delete/:id",verifySeller,async(req,res)=>{
    const result = await discount.deleteDiscount.deleteDiscount(req);
    res.status(result.status).send(result);
});

module.exports =router;

