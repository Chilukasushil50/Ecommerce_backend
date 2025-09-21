
const{user,role} = require("../../../models");
const response = require('../../../responses')

const GetSellerList = async(req,res)=>{

    try{
    const Details = await user.findAll({attributes:['id','name','email'],
    include:{
        model:role,
        where:{name:"seller"},
        attributes:['name'],
        through:{attributes:[]}
    }
    });
        

    
    return response.successResponse(Details);
}
catch(err){
    console.log("something went wrong",err);
    return response.serverError(err.message);
}
};

module.exports= {GetSellerList};
