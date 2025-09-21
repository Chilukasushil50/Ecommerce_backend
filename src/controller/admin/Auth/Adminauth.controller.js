const { user, role } = require('../../../models');
const bcrypt = require('bcrypt');
const response = require('../../../responses');
const jwt = require("jsonwebtoken")


const AdminRegister = async (req) => {
  try {
    const { name, email, password, phone, address } = req.body;

    const check = await user.findOne({
      where: { email },
      include: {
        model: role,
        attributes: ['name'],
        through: { attributes: [] }
      }
    });

    if (check) {
      return response.foundResponse("This Email is already registered");
    }

    const genSalt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, genSalt);

    const newAdmin = await user.create({
      name,
      email,
      password: hashPassword,
      phone,
      address
    });

    const userRole = await role.findOne({ where: { name: "admin" } });

    await newAdmin.addRole(userRole); 

    return response.successResponse({
      id: newAdmin.id,
      name,
      email,
      phone,
      address
    }, "Admin created successfully");

  } catch (err) {
    console.error("Error in AdminRegister:", err);
    return response.serverError("Something went wrong", null, err.message);
  }
};





const AdminLogin = async (req) => {
  try {
    const { email, password } = req.body;

    const check = await user.findOne({
      where: { email },
      include: {
        model: role,
        attributes: ['name'],
        through: { attributes: [] }
      }
    });

    if (!check) return response.notfoundResponse("No such email was found");

    const verify = await bcrypt.compare(password, check.password);
    if (!verify) return response.notMatchResponse("Invalid Password");

    const userRole = check?.roles?.[0]?.name || "admin"; // updated key from check.role → check.roles
    const token = jwt.sign(
      { username: check.name, id: check.id, email: check.email, role: userRole },
      process.env.JWT_TOKEN,
      { expiresIn: '6d' }
    );

    return response.successResponse( {
      token,
      username: check.name,
      email: check.email,
      role: userRole
    },"Login successful");

  } catch (err) {
    console.error("Error in AdminLogin:", err);
    return response.serverError("Something went wrong", null, err.message);
  }
};



const deleteUser = async(req)=>{
    try{
    const userId = req.params.id;
    const DeleteUser = await user.destroy({where:{id:userId}});
    return response.successResponse("deleted successfully");
    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message)
    }
}


module.exports = {
  AdminRegister,
  AdminLogin,
  deleteUser
};
