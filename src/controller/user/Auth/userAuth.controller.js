const{user,role} = require("../../../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const response = require('../../../responses');


const register = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    // Check if email already exists
    const check = await user.findOne({ where: { email } });
    if (check) return response.foundResponse("Email already registered");

    // Hash the password
    const genSalt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, genSalt);

    // Create new user
    const newUser = await user.create({
      name,
      email,
      password: hashPassword,
      phone,
      address,
    });

    const userRole = await role.findOne({ where: { name: "user" } });
    if (!userRole) return response.notfoundResponse("No such role was found");

    
    await newUser.addRole(userRole);

 
    return response.successResponse(newUser, "User registered successfully");
  } catch (err) {
    console.log("Something went wrong", err);
    return response.serverError(err.message);
  }
};


const login = async(req,res)=>{
    try{
  
    const{email,password} = req.body;
    const check  = await user.findOne({where:{email},
     include:{
        model:role,
        attributes:['name'],
        through:{attributes:[]}
     }
    }) ;
    if(!check) return response.notfoundResponse("No such email was found");
    const verify = await bcrypt.compare(password,check.password);
    if(!verify) return response.notMatchResponse("Invalid Password");

    const userRole = check.roles[2]?.name || "user";
    const token =  jwt.sign({username:check.name,id:check.id,Email:check.email,role:userRole},process.env.JWT_TOKEN,{expiresIn:'6d'});
    return response.successResponse({username:check.name,id:check.id,Email:check.email,role:userRole},token);
    }
    catch(err){
        console.log("Something went wrong",err);
        return response.serverError(err.message);
    }
};

module.exports = {
    register,login
}