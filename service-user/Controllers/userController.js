const User = require("../Models/User");
const bcrypt = require("../node_modules/bcryptjs/umd");
const jwt = require("jsonwebtoken");
const amqp = require("amqplib");

const registerUser = async (req, res) => {
  const { username, email, password, role } = req.body;
  const hashedPwd = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    username,
    email,
    password: hashedPwd,
    role,
  });
  publishLog("user.created", `${newUser._id} has been created`);

  res.status(201).json({ message: "User registered!", userId: newUser._id });
};

const loginUser = async (req, res) => {
  const { username, email, password, role } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }
  const validate = await bcrypt.compare(password, user.password);
  if (!validate) {
    return res.status(401).json({ message: "wrong password" });
  }
  if (user.role === "banned") {
    return res.status(403).json({ message: "user banned" });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  res.status(200).json({ message: "user signed in", token });
};

async function publishLog(queue, message) {
  const conn = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await conn.createChannel();
  channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
}

const banUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role: "banned" },
    { new: true },
  );
  publishLog("user.banned", { userId: user._id });
  res.json({ message: "User Banned", user });
};
