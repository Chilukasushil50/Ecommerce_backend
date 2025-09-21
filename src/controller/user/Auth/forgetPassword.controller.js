const{user} = require('../../../models');
const response = require('../../../responses');
const jwt = require('jsonwebtoken')

const forgetPassword = async(req,res)=>{
    try{
    const{email} = req.body;
    const check = await user.findOne({where:{email}});
    if(!check) return response.notfoundResponse("Not such email was found");
    const token = jwt.sign({id:check.id},process.env.JWT_TOKEN,{expiresIn:'3d'});
    const resetLink =`http://localhost:3000/forget-password/${token}`;
    console.log("ResetLink:",resetLink);
    return response.successResponse("Reset password link sent your email",resetLink)
    }
    catch(err){
        console.log("Something went wrong",err);
        return response.serverError(err.message);
    }
}

module.exports = {forgetPassword};