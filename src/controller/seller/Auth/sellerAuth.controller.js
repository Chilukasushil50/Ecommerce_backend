const{user,role} = require("../../../models");
const response = require('../../../responses');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

const register = async(req)=>{
    try{
    const{name,email,password,phone,address} = req.body;
    const check = await user.findOne({where:{email},
    include:{
        model:role,
        attributes:['name'],
        through:{attributes:[]}
    }});
    if(check) return response.foundResponse("It already register")
    const genSalt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password,genSalt);
    const newSeller = await user.create({name,email,password:hashPassword,phone,address});
    const userRole = await role.findOne({where:{name:"seller"}});
    if(!userRole) return response.notfoundResponse("Not such role was found");

    //
    await newSeller.addRole(userRole);

    return response.successResponse(newSeller,"seller register successfully")


    }
    catch(err){
        console.log("something went wrong", err);
        return response.serverError(null,err.message);
    }
    
};

const login = async(req)=>{
    try{
    const{email,password} = req.body;
    const check  = await user.findOne({where:{email},
    include:{
        model:role,
        attributes:['name'],
        through:{attributes:[]}
    }
    
    });
    if(!check) return response.notfoundResponse("No such email was found");
    const verify = await bcrypt.compare(password,check.password);
    if(!verify) return response.notMatchResponse("Invalid Password");
     const userRole =check?.roles?.[1]?.name || "seller"
    const token =  jwt.sign({username:check.name,id:check.id,email:check.email,role:userRole},process.env.JWT_TOKEN,{expiresIn:'6d'});
    return response.successResponse({username:check.sellerName,id:check.id,Email:check.email,role:userRole},token);

    }
    catch(err){
        console.log("Something went wrong",err);
        return response.serverError(err.message);
    }
};

module.exports = {
    register,login
}