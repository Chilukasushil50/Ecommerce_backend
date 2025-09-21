const{Sequelize,DataTypes} = require("sequelize");
const config = require("../config/config")["development"];

const sequelize = new Sequelize(config.database,config.username,config.password,config);


// const admin = require("../models/Admin")(sequelize, DataTypes);
const user = require("../models/user")(sequelize, DataTypes);
// const seller = require("../models/seller")(sequelize, DataTypes);
const product = require("../models/product")(sequelize, DataTypes);
const category = require("../models/category")(sequelize, DataTypes);
const subcategory = require("../models/subcategory")(sequelize, DataTypes);
const order = require("../models/order")(sequelize, DataTypes);
const orderItem = require("../models/orderitem")(sequelize, DataTypes);
const cart = require("../models/cart")(sequelize, DataTypes);
const cartItem = require('./cartitem')(sequelize, DataTypes); 
const review =require('./review')(sequelize, DataTypes);
const wishlist =require('./wishlist')(sequelize, DataTypes);
const notification = require('./notification')(sequelize, DataTypes);
const role = require('./role')(sequelize, DataTypes);
const variant = require('./variant')(sequelize, DataTypes);
const userRole = require('./usersRole')(sequelize, DataTypes);
const discount = require('./discount')(sequelize, DataTypes);
const coupon = require('./coupon')(sequelize, DataTypes);
const settlement =require('./settlement')(sequelize, DataTypes);


// Define relationship

// Seller → Product (One to Many)
user.hasMany(product, { foreignKey: 'sellerId' });
product.belongsTo(user, { foreignKey: 'sellerId' });


// Category → Product (One to Many)
category.hasMany(product, { foreignKey: 'categoryId' });
product.belongsTo(category, { foreignKey: 'categoryId' });


// Category → SubCategory (One to Many)
category.hasMany(subcategory, { foreignKey: 'categoryId' });
subcategory.belongsTo(category, { foreignKey: 'categoryId' });


// SubCategory → Product (One to Many) [if needed]
subcategory.hasMany(product, { foreignKey: 'subCategoryId' });
product.belongsTo(subcategory, { foreignKey: 'subCategoryId' });


// Order → OrderItem → Product (Many to Many via OrderItem)
user.hasMany(order,{ foreignKey: 'userId' });
order.belongsTo(user,{foreignKey: 'userId'});
order.hasMany(orderItem, { foreignKey: 'orderId' });
orderItem.belongsTo(order, { foreignKey: 'orderId' });

// product.hasMany(orderItem, { foreignKey: 'productId' });
// orderItem.belongsTo(product, { foreignKey: 'productId' });

cartItem.hasMany(orderItem,{foreignKey:'cartItemIds'});
orderItem.belongsTo(cartItem,{foreignKey:'cartItemIds'})


// Cart → CartItem → Product (Many to Many via CartItem)
user.hasMany(cart,{foreignKey:'userId'});
cart.belongsTo(user,{foreignKey:'userId'});
cart.hasMany(cartItem, { foreignKey: 'cartId' });
cartItem.belongsTo(cart, { foreignKey: 'cartId' });

product.hasMany(cartItem, { foreignKey: 'productId' });
cartItem.belongsTo(product, { foreignKey: 'productId' });


// review relationship
user.hasMany(review,{foreignKey:'userId'});
review.belongsTo(user,{foreignKey:'userId'});
product.hasMany(review,{foreignKey:'productId'});
review.belongsTo(product,{foreignKey:'productId'})


//wishlist relationship

user.hasMany(wishlist,{foreignKey:'userId'});
wishlist.belongsTo(user,{foreignKey:'userId'});
product.hasMany(wishlist,{foreignKey:'productId'});
wishlist.belongsTo(product,{foreignKey:'productId'})

//Notification relationship
user.hasMany(notification,{foreignKey:'userId'});
notification.belongsTo(user,{foreignKey:'userId'});

// user.hasMany(notification,{foreignKey:'userId'});
// notification.belongsTo(user,{foreignKey:'userId'});

user.hasMany(notification,{foreignKey:'sellerId'});
notification.belongsTo(user,{foreignKey:'sellerId'});

//role relationship with user
// role.hasMany(user,{foreignKey:'roleId'});
// user.belongsTo(role,{foreignKey:'roleId'});

//role relationship with Admin
// role.hasMany(admin,{foreignKey:'roleId'});
// admin.belongsTo(role,{foreignKey:'roleId'});

//role relationship with seller
// role.hasMany(seller,{foreignKey:'roleId'});
// seller.belongsTo(role,{foreignKey:'roleId'})

// user relationship between userRole;

user.belongsToMany(role, {
  through: 'userRole',
  foreignKey: 'userId'
});

role.belongsToMany(user, {
  through: 'userRole',
  foreignKey: 'roleId'
});



//variant relationship
product.hasMany(variant, { foreignKey: 'productId' });
variant.belongsTo(product, { foreignKey: 'productId' });
// variant.hasMany(orderItem,{foreignKey:'variantId'});
// orderItem.belongsTo(variant,{foreignKey:'variantId'});

variant.hasMany(cartItem,{foreignKey:'variantId'});
cartItem.belongsTo(variant,{foreignKey:'variantId'});

// discount relationship with product and variant and also seller

// product.hasMany(discount,{foreignKey:'productId'});
// discount.belongsTo(product,{foreignKey:'productI'})

discount.hasMany(variant,{foreignKey:'discountId'});
variant.belongsTo(discount,{foreignKey:'discountId'});

user.hasMany(discount,{foreignKey:'sellerId'});
discount.belongsTo(user,{foreignKey:'sellerId'});

product.hasMany(variant,{foreignKey:'productId'});
variant.belongsTo(product,{foreignKey:'productId'});

// coupon relationship with order and orderItem
coupon.hasMany(order,{foreignKey:'couponId'});
order.belongsTo(coupon,{foreignKey:'couponId'});

// settlement relationship 
user.hasMany(settlement,{foreignKey:'sellerId'});
settlement.belongsTo(user,{foreignKey:'sellerId'});

settlement.hasMany(orderItem,{foreignKey:'settlementId'});
orderItem.belongsTo(settlement,{foreignKey:'settlementId'})








module.exports={
    Sequelize,
    sequelize,
    user,
    product,
    category,
    subcategory,
    order,
    orderItem,
    cart,
    cartItem,
    review,
    wishlist,
    notification,
    role,
    userRole,
    coupon,
    discount,
    settlement,
    variant



};