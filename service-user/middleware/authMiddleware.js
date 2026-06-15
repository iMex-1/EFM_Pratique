const User = require("../Models/User");
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "No token" });
  }
  const decoded = jwt.verify(token, process.env.JWT_SECERET);
  req.user = decoded;
  next();
};

module.exports = protect;

const protect2 = async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  if (!token) return res.status(401);
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = decoded;
  next();
};

module.exports = protect2;
// server.js
const auth = require("../middleware/authMiddleware");
app.use("/api/users", httpProxy("http://service-user:3001"));
app.use("/api/products", httpProxy("http://service-product:3002"));
app.use(
  "/api/orders",
  authMiddleware,
  httpProxy("http://service-commande:3003"),
);
app.use(
  "/api/deliveries",
  authMiddleware,
  httpProxy("http://service-livraison:3004"),
);

// b. 
// Configuration Nginx (Reverse Proxy) : Fichier nginx.conf pour rediriger le trafic public vers la Gateway :
// server {
//     listen 80;
//     location / {
//         proxy_pass http://api-gateway:8080;
//     }
// }

//app.use('/users', createProxyMiddleware({target:"http://servive-user:3001", changeOrigin: true}));
