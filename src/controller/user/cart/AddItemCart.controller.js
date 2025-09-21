const { cartItem, cart, variant } = require("../../../models");
const response = require('../../../responses');

const AddCartItem = async (req, res) => {
  try {
    const { cartId, productId, variantId, quantity } = req.body;

    const existingCart = await cart.findOne({
      where: { id: cartId },
      include: [{ model: cartItem }]
    });

    if (!existingCart) {
      return response.notfoundResponse("No cart found with the given cartId");
    }

    if (existingCart.userId !== req.user.id) {
      return response.notfoundResponse("You are not authorized to add items to another user's cart");
    }

    const foundVariant = await variant.findByPk(variantId, {
      include: ["discount", "Product"]
    });

    if (!foundVariant || foundVariant.productId !== productId) {
      return response.notfoundResponse("Variant not found or doesn't match product");
    }

    
    const unitPrice = parseFloat(foundVariant.finalPrice);

    // Final total = unitPrice * quantity
    const finalTotal = unitPrice * quantity;

    const insertedItem = await cartItem.create({
      cartId: existingCart.id,
      productId: foundVariant.productId,
      price: finalTotal,
      quantity,
      variantId
    });

    return response.successResponse({
      message: "Cart item added successfully",
      data: insertedItem
    });

  } catch (err) {
    console.error("Something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { AddCartItem };
