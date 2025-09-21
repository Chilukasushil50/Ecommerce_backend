const { cart, cartItem } = require("../../../models");
const response =require('../../../responses');

const DeleteCart = async (req, res) => {
  try {
    const cartId = req.params.id;

    if(cartId !== req.user.id) return response.notfoundResponse("you do not have authorize to delete another cart")

    const existingCart = await cart.findOne({ where: { id: cartId } });
    if (!existingCart) {
      return response.notfoundResponse("No such cart found");
    }

    const deleted = await cart.destroy({ where: { id: cartId } });

    if (deleted === 0) {
      return response.notfoundResponse({ message: "No such cart ID was found" });
    }

    return response.successResponse({ message: "Cart and related items deleted successfully" });

  } catch (err) {
    console.error("Something went wrong", err);
    return response.serverError(err.message);
  }
};


module.exports = {DeleteCart};