const{product,user,subcategory,category,role} = require('../../../models');

const response = require('../../../responses');


const updateProductDetails = async(req,res)=>{
    try{
    const productId = req.params.id;
    const checkProduct = await product.findOne({where:{id:productId}});
    if(!checkProduct) return response.notfoundResponse("Invalid Id");

    const{productName,description,price,stock,discountPercent,sellerId,categoryId,subCategoryId} = req.body;
    const checkSeller = await user.findOne({where:{id:sellerId},
        include:{
            model:role,
            attributes:["name"],
            through:{attributes:[]}
        }
    });

    const isSeller =checkSeller?.roles?.some(r => r.name ==="seller");
    if(!checkSeller || !isSeller) return response.notfoundResponse("seller was not found");

    const checkCategory = await category.findOne({where:{id:categoryId}});
    if(!checkCategory) return response.notfoundResponse("Not Found category");

    const checkSubCategory =await subcategory.findOne({where:{id:checkCategory}});
    if(!checkSubCategory) return response.notfoundResponse({where:{id:checkSubCategory}});

    const image = req.file ? `/images/${req.file.filename}` : null;
    
        if (price <= 0 || stock < 0) {
      return response.notfoundResponse( "Invalid price or stock value" );
    }
      if(checkProduct.sellerId !== req.user.id) return response.notfoundResponse("you do not have permission to update another seller product")
    const updatedProduct = await product.create({productName,description,price,stock,discountPercent,sellerId,categoryId,subCategoryId,image});
    return response.successResponse("updated successfully");

}
catch(err){
    console.log("Something went wrong",err);
    response.serverError(err.message)
}
}

module.exports ={updateProductDetails}