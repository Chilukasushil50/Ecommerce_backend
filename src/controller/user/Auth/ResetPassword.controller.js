const{user}= require('../../../models');
  const response = require('../../../responses');
  const jwt = require("jsonwebtoken")
  const bcrypt = require("bcrypt")
  
  const ResetPassword = async(req,res)=>{
    const{token} = req.params;
    const{newPassword} = req.body;
    try{
        const decoded = jwt.verify(token,process.env.JWT_TOKEN);
        const userId= decoded.id;
        const check = await user.findOne({where:{id:userId}});
        if(!check) return response.notfoundResponse("Not such user was found");

        const hashPassword = await bcrypt.hash(newPassword,10);
        await user.update({password:hashPassword},{where:{id:userId}});
        return response.successResponse("password updated successfully")
    }
    catch(err){
        console.log("Something went wrong",err);
        return response.serverError(err.message);

    }
}
module.exports ={ResetPassword}