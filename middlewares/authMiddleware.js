// const jwt = require("jsonwebtoken");

// const auth = (req, res, next) => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader) {
//      res.status(401).json({ error: "Unauthorized" });
//      return;
//   }

//    const token = authHeader.split(" ")[1];

//   try {
//     const decoded = jwt.verify(token,process.env.SECRET_KEY);

//     req.userData = {
//       //id: decoded.id,
//       email: decoded.email,
//       role: decoded.role,
//       pass:decoded.password
//     };

//     next();
//   } catch (err) {
//     return res.status(401).json({ error: "Invalid token" });
//   }
// };

// module.exports = auth;
const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.userData = decoded;
    next();
  } catch (err) {
    console.log("JWT ERROR:", err.message);
    return res.status(401).json({ error: "Invalid token" });
  }
};

module.exports = auth;
