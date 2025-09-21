const jwt = require('jsonwebtoken');
const { user,role } = require('../models');
const response = require('.././responses');



const verifyAdmin = async (req, res, next) => {
  try {
    
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return response.notMatchResponse({ message: 'Access token missing or invalid' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_TOKEN);

    
    if (!decoded || decoded.role!=="admin") {
      return response.notMatchResponse({ message: 'Only admin is allowed to access this route' });
    }

    const adminCheck = await user.findOne({
      where: {
        id: decoded.id,
        email: decoded.email,
      }
    });

    if (!adminCheck) {
      return response.notfoundResponse({ message: 'Admin not found or unauthorized' });
    }

    req.user = decoded;
    req.admin = adminCheck;
    next();
  } catch (err) {
    console.log('Admin middleware error:', err);
    return response.serverError(err.message);
  }
};


const verifySeller = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return response.notMatchResponse({ message: "Token missing or invalid" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_TOKEN);

    if (!decoded || decoded.role!== "seller") {
      return response.notMatchResponse({ message: "Access restricted to sellers only" });
    }

    const sellerCheck = await user.findOne({ where: { id: decoded.id, email: decoded.email } });

    if (!sellerCheck) {
      return response.notfoundResponse({ message: "Seller not found or unauthorized" });
    }

   
    req.user = decoded;
    req.seller = sellerCheck;

    next();
  } catch (err) {
    console.log("Seller middleware error:", err);
    return response.serverError(err.message);
  }
};

const verifyUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check if token exists and is properly formatted
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return response.notMatchResponse({ message: "Token missing or invalid" });
    }

    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_TOKEN);

    // Optional: check token structure
    if (!decoded.id || decoded.role!== "user") {
      return response.notMatchResponse({ message: "Malformed token payload" });
    }

    // Attach user info to request
    req.user = {
      id: decoded.id,
      Email: decoded.email,
      role: decoded.role
    };

    next();
  } catch (err) {
    console.log("Token verification error:", err.message);
    response.serverError(err.message);
  }
};

module.exports ={verifyAdmin,verifySeller,verifyUser};