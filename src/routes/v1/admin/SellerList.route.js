const router = require("express").Router();
const Admin = require('../../../controller/admin/Details');
const settlement = require('../../../controller/admin/settlements')

const{verifyAdmin} = require('../../../middleware');


router.get("/List",verifyAdmin,async(req,res)=>{
    const result = await Admin.sellerList.GetSellerList(req);
    res.status(result.status).send(result);
});

router.post("/settlement",verifyAdmin,async(req,res)=>{
    const result = await settlement.settlement.createSettlements(req);
    return res.status(result.status).send(result);
});

router.put("/settlement/update/:id",verifyAdmin,async(req,res)=>{
    const result = await settlement.update.updateSettlement(req);
    return res.status(result.status).send(result);
});

router.get("/BestSeller",async(req,res)=>{
    const result = await Admin.bestSeller.getBestSeller(req);
    res.status(result.status).send(result);
})



module.exports = router;