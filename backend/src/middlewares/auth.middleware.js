const jwt = require("jsonwebtoken");
async function identifyUser(req, res, next) {
  const token = req.cookies.token;
  // agar token nahi hua tab
  if (!token) {
    return res.status(404).json({
      message: "UnAuthorized User",
    });
  }

  // agar token sahi hai tho usmai se id nikalo

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    res.status(403).json({
      message: "token is invalid",
    });
  }
  //   req mai user ko set krna
  req.user = decoded;

  next();
}

module.exports = identifyUser;
