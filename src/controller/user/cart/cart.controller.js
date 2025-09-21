const { cart } = require("../../../models");
const response = require("../../../responses");

const createCart = async (req, res) => {
  try {
    const { userId } = req.body;

    
    if (userId !== req.user.id) {
      return response.notfoundResponse("You can only create your own cart");
    }

   
    const check = await cart.findOne({ where: { userId } });

    if (check) {
      return response.notfoundResponse("Cart already exists for this user");
    }

    const newCart = await cart.create({ userId });

    return response.successResponse({
      message: "Cart created successfully",
      cart: newCart,
    });
  } catch (err) {
    console.log("Something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { createCart };
