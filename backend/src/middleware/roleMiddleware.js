const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          message: 'No user found'
        });
      }

      const userRole = Number(req.user.role_id);

      console.log("REQ.USER =", req.user);
console.log("USER ROLE =", userRole);
console.log("ALLOWED =", allowedRoles);

      if (!allowedRoles.map(Number).includes(userRole)) {
        return res.status(403).json({
          message: 'Access denied: insufficient permissions'
        });
      }

      next();

    } catch (err) {
      return res.status(500).json({
        message: 'Role check failed'
      });
    }
  };
};

module.exports = roleMiddleware;