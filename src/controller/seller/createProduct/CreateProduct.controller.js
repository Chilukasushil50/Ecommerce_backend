const{product,user,category,subcategory,role,notification, sequelize} = require("../../../models");
const response = require('../../../responses');


const CreateProduct = async(req,res)=>{
  const t = await sequelize.transaction();
    try{
    const{productName,description,price,stock,sellerId,categoryId,subCategoryId} = req.body;

    const checkSeller = await user.findOne({where:{id:sellerId},
    include:{
        model:role,
        attributes:['name'],
        through:{attributes:[]}
    }
    });
    const isSeller = checkSeller?.roles?.some(r=> r.name ==="seller")
    if(!checkSeller || !isSeller) return response.notfoundResponse("Not such Seller was found");

    const checkCategory = await category.findOne({where:{id:categoryId}});
    if(!checkCategory) return response.notfoundResponse("Not such Category was found");

    
     const checkSubCategory = await subcategory.findOne({where:{id:subCategoryId}});
    if(!checkSubCategory) return response.notfoundResponse("Not such SubCategory was found");

     const image = req.file ? `/images/${req.file.filename}` : null;

    if (price <= 0 || stock < 0) {
  return response.notfoundResponse( "Invalid price or stock value" );
}

  const users = await user.findAll({include:[{
    model:role,
    where:{name:"user"},
    attributes:["name"],
    through:{attributes:[]}
  }]});

  const notifications = users.map(u =>({
    userId:u.id,
    type:"product",
    sellerId: sellerId,
    message:`New product added:${productName}`
  }))

  await notification.bulkCreate(notifications,{transaction:t})
    const Details = await product.create({message:"Product Created Successfully",productName,description,price,stock,sellerId,categoryId,subCategoryId,image},{transaction:t});
      await t.commit(); 
    return response.successResponse(Details);
    }
    catch(err){
      await t.rollback();
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }
};

module.exports = {CreateProduct};