const router =require("express").Router();
const category = require('../../../controller/admin/category');
const {verifyAdmin} = require('../../../middleware')


router.post("/create",verifyAdmin,async(req,res)=>{
    const result =await category.createCategory.CreateCategory(req);
    res.status(result.status).send(result);
});


router.delete("/delete/:id",verifyAdmin,async(req,res)=>{
    const result = await category.DeleteCategory.deleteCategory(req);
    res.status(result.status).send(result);
});


router.put("/update/:id",verifyAdmin,async(req,res)=>{
    const result = await category.updateCategory.updateCategory(req);
    res.status(result.status).send(result);
})

router.get("/list",verifyAdmin,async(req,res)=>{
    const result = await category.CategoryList.categoryList(req);
    res.status(result.status).send(result);
});



module.exports = router;