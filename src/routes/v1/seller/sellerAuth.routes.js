const router = require("express").Router();
const Auth = require('../../../controller/seller/Auth');
const{verifySeller} = require('../../../middleware')


router.post("/register",async(req,res)=>{
    const result = await Auth.sellerRegister(req)
    res.status(result.status).send(result);
});


router.post("/login",async(req,res)=>{
    const result = await Auth.sellerLogin(req);
    res.status(result.status).send(result);
});


router.put("/update/:id",async(req,res)=>{
    const result = await Auth.updateDetails(req)
    res.status(result.status).send(result);
});

module.exports = router;