const { orderItem, order, product, sequelize } = require("../../../models");
const response = require("../../../responses");

const DeleteOrderItem = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const orderItemId = req.params.id;

    const item = await orderItem.findOne({
      where: { id: orderItemId },
      include: {
        model: order,
        attributes: ['id', 'userId'],
      }
    });

    if (!item) return response.notfoundResponse("No such order item found");

    // Check ownership
    if (item.order.userId !== req.user.id) {
      return response.unauthorizedResponse("You are not authorized to delete this order item");
    }

    // Increment stock back
    await product.increment("stock", {
      by: item.quantity,
      where: { id: item.productId },
      transaction: t,
    });

    // Delete order item
    await orderItem.destroy({ where: { id: orderItemId }, transaction: t });

    await t.commit();
    return response.successResponse({ message: "Order item removed successfully" });

  } catch (err) {
    await t.rollback();
    console.log("something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { DeleteOrderItem };
