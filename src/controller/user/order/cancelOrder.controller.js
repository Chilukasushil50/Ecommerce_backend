const { order } = require("../../../models");
const response = require("../../../responses");

const cancelOrder = async (req, res) => {
  try {
    const orderId = req.params.id;

    // ✅ Check if order exists
    const check = await order.findOne({ where: { id: orderId } });
    if (!check) return response.notfoundResponse("No such order was found");

    // ✅ Ensure user is authorized
    if (check.userId !== req.user.id)
      return response.notfoundResponse("You can only delete your own order");

    // ✅ Delete the order
    const deleted = await order.destroy({ where: { id: orderId } });

    return response.successResponse({
      message: "Order deleted successfully",
      deleted,
    });
  } catch (err) {
    console.log("Something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { cancelOrder };
