const{user,role} = require("../../../models");
const bcrypt = require("bcrypt");
const response = require('../../../responses')

const sellerDetailUpdate = async(req)=>{
    try{
    const sellerId = req.params.id;
    const sellerCheck = await user.findOne({where:{id:sellerId},
    include:{
        model:role,
        attributes:['name'],
        through:{attributes:[]}
    }
});
    const isSeller = sellerCheck?.role?.some(r=>r.name === "seller")
    if(!sellerCheck || isSeller ) return response.notfoundResponse("Not such Id was found or not authorize to update");
    const{name,email,password,phone,address} = req.body;
    const genSalt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password,genSalt);
        const Details = await user.update({name,email,password:hashPassword,phone,address},{where:{id:sellerId}});
        return response.successResponse("updated successfully",Details);
    }
    catch(err){
        console.log("Something went wrong", err);
        return response.serverError(err.message);
    }
};




module.exports = {sellerDetailUpdate};