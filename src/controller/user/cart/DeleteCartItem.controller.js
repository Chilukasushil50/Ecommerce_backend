const { cartItem, cart } = require("../../../models");
const response = require('../../../responses');

const DeleteCartItem = async (req, res) => {
  try {
    const cartItemId = req.params.id;

    // First, find the cartItem and include its cart
    const check = await cartItem.findOne({
      where: { id: cartItemId },
      include: {
        model: cart,  
        attributes: ['userId']  
      }
    });

    // Check if the cartItem exists
    if (!check) {
      return response.notfoundResponse("No such cartItem found");
    }

    // Verify ownership
    if (check.cart.userId !== req.user.id) {
      return response.notfoundResponse("You are not authorized to delete another user's cart item");
    }

    // Delete the cartItem
    const deleted = await cartItem.destroy({ where: { id: cartItemId } });
    return response.successResponse("Cart item deleted successfully", deleted);

  } catch (err) {
    console.log("Something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { DeleteCartItem };
