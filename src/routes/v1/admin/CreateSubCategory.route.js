const router = require("express").Router();
const subcategory = require('../../../controller/admin/category');
const{verifyAdmin} = require('../../../middleware')

router.post("/create",verifyAdmin,async(req,res)=>{
    const result = await subcategory.createSubCategory.CreateSubCategory(req);
    res.status(result.status).send(result);
});

router.delete("/delete/:id",verifyAdmin,async(req,res)=>{
    const result = await subcategory.DeleteSubCategory.DeleteSubCategory(req);
    res.status(result.status).send(result);
});

router.put("/update/:id",verifyAdmin,async(req,res)=>{
    const result = await subcategory.updateSubCategory.updateSubCategory(req);
    res.status(result.status).send(result);
})


router.get("/list",verifyAdmin,async(req,res)=>{
    const result = await subcategory.SubCategoryList.SubCategoryList(req);
    res.status(result.status).send(result);
});


module.exports = router;