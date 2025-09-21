const {
  orderItem,
  order,
  product: Product,
  notification,
  variant,
  cartItem,
  discount,
  sequelize
} = require("../../../models");
const response = require('../../../responses');

const FillOrderItemDetails = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { orderId, cartItemIds } = req.body;

    if (!cartItemIds || !Array.isArray(cartItemIds) || cartItemIds.length === 0) {
      return response.notfoundResponse("No cart items were selected");
    }

    const checkOrder = await order.findByPk(orderId);
    if (!checkOrder) return response.notfoundResponse("No such order was found");

    if (checkOrder.userId !== req.user.id)
      return response.notfoundResponse("You are not authorized to add items to this order");

    let subtotal = 0;
    const processedItems = [];
    const currentDate = new Date();

    for (const cartItemId of cartItemIds) {
      const item = await cartItem.findByPk(cartItemId, {
        include: [{
          model: variant,
          include: [{ model: discount }, { model: Product }]
        }]
      });

      if (!item) return response.notfoundResponse(`Cart item ${cartItemId} not found`);
      if (!item.variant || !item.variant.Product) return response.notfoundResponse("Incomplete product/variant data");

      const product = item.variant.Product;
      const unitPrice = parseFloat(item.variant.finalPrice || product.price); // fallback to product price
      const quantity = item.quantity || 1;

      if (product.stock < quantity) {
        return response.notfoundResponse(`Not enough stock for ${product.productName}`);
      }

      const totalPrice = unitPrice * quantity;
      subtotal += totalPrice;

      const createdItem = await orderItem.create({
        orderId,
        cartItemIds: cartItemId,
        quantity,
        unitPrice,
        totalPrice,
        settlementId: null, // initially null
        status: 'pending'
      }, { transaction: t });

      processedItems.push(createdItem);

      // Reduce stock
      await Product.decrement("stock", {
        by: quantity,
        where: { id: product.id },
        transaction: t
      });

      // Recheck stock after update
      const updatedProduct = await Product.findByPk(product.id);
      if (updatedProduct.stock <= 2) {
        await notification.create({
          sellerId: product.sellerId,
          type: "stock",
          message: `Low stock alert: ${updatedProduct.productName} has only ${updatedProduct.stock} items left.`
        }, { transaction: t });
      }

      // Notify both seller and buyer
      await notification.bulkCreate([
        {
          sellerId: product.sellerId,
          type: "order",
          message: `Order placed for ${product.productName} (OrderItem ID: ${createdItem.id})`
        },
        {
          userId: checkOrder.userId,
          type: "order",
          message: `Your order for ${product.productName} has been confirmed (OrderItem ID: ${createdItem.id})`
        }
      ], { transaction: t });

      // Handle discount expiry
      const variantDiscount = item.variant.discount;
      if (variantDiscount?.endDate) {
        const discountEnd = new Date(variantDiscount.endDate);
        if (currentDate > discountEnd) {
          await discount.update(
            { isActive: false },
            { where: { id: variantDiscount.id }, transaction: t }
          );
        }
      }
    }

    await t.commit();

    return response.successResponse(
      { items: processedItems, totalAmount: subtotal },
      "Order items added successfully from cart"
    );

  } catch (err) {
    await t.rollback();
    console.log("Order item creation error:", err);
    return response.serverError(err.message);
  }
};

module.exports = { FillOrderItemDetails };
