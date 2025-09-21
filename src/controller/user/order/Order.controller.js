const { order, user, notification, coupon, orderItem } = require("../../../models");
const response = require("../../../responses");

const OrderDetails = async (req, res) => {
  try {
    const { userId, couponId, shippingAddress } = req.body;

    if (userId !== req.user.id) {
      return response.notfoundResponse("Unauthorized: Use your own user ID");
    }

    const checkUser = await user.findByPk(userId);
    if (!checkUser) {
      return response.notfoundResponse("No such user found");
    }

    // Step 1: Create order first (initial amount will be 0 temporarily)
    const createdOrder = await order.create({
      userId,
      totalAmount: 0,
      shippingAddress,
      couponId,
      status: "pending"
    });

    // Step 2: Get all related orderItems for that order
    const items = await orderItem.findAll({
      where: { orderId: createdOrder.id }
    });

    if (!items) {
      return response.notfoundResponse("No items found for this order.");
    }

    // Step 3: Calculate subtotal
    const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
    let finalAmount = subtotal;

    // Step 4: Apply coupon logic if applicable
    if (couponId) {
      const appliedCoupon = await coupon.findByPk(couponId);

      if (!appliedCoupon) {
        return response.notfoundResponse("Invalid coupon ID");
      }

      const currentDate = new Date();
      const expiryDate = new Date(appliedCoupon.expiryDate);

      if (expiryDate < currentDate) {
        await coupon.update({ isActive: false }, { where: { id: couponId } });
        return response.notfoundResponse("Coupon has expired");
      }

      let discountValue = 0;
      if (appliedCoupon.discountType === "percentage") {
        discountValue = (subtotal * appliedCoupon.value) / 100;
      } else if (appliedCoupon.discountType === "flat") {
        discountValue = appliedCoupon.value;
      }

      const maxDiscount = appliedCoupon.maxDiscount || discountValue;
      const discountAmount = Math.min(discountValue, maxDiscount);
      finalAmount = Math.max(subtotal - discountAmount, 0);
    }

    // Step 5: Update final order amount
    await createdOrder.update({ totalAmount: finalAmount });

    // Step 6: Notify user
    await notification.create({
      userId,
      type: "order",
      message: `Your order (ID: ${createdOrder.id}) was successfully placed.`
    });

    return response.successResponse({
      message: "Order placed successfully with total amount",
      orderId: createdOrder.id,
      totalAmount: finalAmount
    });

  } catch (err) {
    console.log("Something went wrong:", err);
    return response.serverError(err.message);
  }
};

module.exports = { OrderDetails };
