const router = require("express").Router();
const Admin = require('../../../controller/admin/Details');
const{verifyAdmin} = require('../../../middleware')

router.get("/List",verifyAdmin,async(req,res)=>{
    const result = await Admin.ProductList.GetProductList(req);
    res.status(result.status).send(result);
});

module.exports = router;