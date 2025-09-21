const{user} = require("../../../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const response = require('../../../responses')

const UserDetailUpdate = async (req, res) => {
  try {
    const userId = req.params.id;
    const { name, email, password, phone, address } = req.body;

    // Find user with associated role(s)
    const check = await user.findOne({
      where: { id: userId },
      include: {
        model: role,
        attributes: ['name'],
        through: { attributes: [] }
      }
    });

    
    const isUser = check?.Roles?.some(r => r.name === 'user');
    if (!check || !isUser) {
      return response.notfoundResponse("User not found or not authorized to update");
    }

  
    const genSalt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, genSalt);

    // Update user
    const updated = await user.update(
      { name, email, password: hashPassword, phone, address },
      { where: { id: userId } }
    );

    return response.successResponse('Updated successfully', updated);
  } catch (err) {
    console.log("Something went wrong", err);
    return response.serverError(err.message);
  }
};



module.exports = {UserDetailUpdate};