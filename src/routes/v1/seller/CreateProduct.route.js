const router = require("express").Router();
const product = require('../../../controller/seller/createProduct');
const upload = require('../../../utilities/upload');
const variantController= require('../../../controller/seller/createVariant');
const{verifySeller} = require('../../../middleware')

router.post("/create",verifySeller,upload.single('image'),async(req,res)=>{
    const result = await product.createProduct.CreateProduct(req);
    res.status(result.status).send(result);
});

router.delete("/delete/:id", verifySeller, async (req, res) => {
  const result = await product.DeleteProduct.DeleteProduct(req, res);
  res.status(result.status).send(result);
});


router.get("/list",verifySeller,async(req,res)=>{
    const result = await product.ProductList.ProductList(req);
    res.status(result.status).send(result);
});

router.put("/restock/:id",verifySeller,async(req,res)=>{
    const result = await product.RestockProduct.ReStock(req);
    res.status(result.status).send(result);
});



router.post("/variant/create",verifySeller,async(req,res)=>{
    const result = await variantController.create(req,res);
    return res.status(result.status).send(result);
})

router.delete("/variant/delete/:id",verifySeller,async(req,res)=>{
    const result = await variantController.deleteVariant(req);
    return res.status(result.status).send(result);
});

// router.put("/variant/update/:id",async(req,res)=>{
//     const result = await product.updateProduct.updateProductDetails(req);
//     return res.status(result.status).send(result);
// })





module.exports = router;