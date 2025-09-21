const{user} = require('../../../models');
const response = require('../../../responses');
const bcrypt = require("bcrypt");


const changePassword = async(req,res)=>{
    try{
    const userId = req.params.id;
    const{currentPassword,newPassword} =req.body;
    const userCheck = await user.findOne({where:{id:userId},
    include:{
        model:role,
        attributes:['name'],
        through:{attributes:[]}
    }
    });

     const isSeller = userCheck?.role?.some(r=>r.name ==="seller");
    if(!check || !isSeller) return response.notfoundResponse("Not such Id was found and no authorize to change it");
    const passwordCheck = await bcrypt.compare(currentPassword,userCheck.password);
    if(!passwordCheck) return response.notMatchResponse("Incorrect currentPassword");
    const hashPassword = await bcrypt.hash(newPassword,10);

    const Update = await user.Update({password:hashPassword},{where:{id:userId}});
    return response.successResponse("Password updated successfully");
    }
    catch(err){
        console.log("Something went wrong",err);
        return response.serverError(err.message);
    }

}

module.exports = {changePassword}