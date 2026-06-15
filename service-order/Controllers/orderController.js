const Order = require("../models/Order");
require('dotenv').config;
const amqp = require("amqplib");

const createOrder = async (req, res) => {
  const order = await Order.create(req.body);
  await publishmessage("order created", { id: order._id });
  return res.status(201).json(order);
};

const publishmessage = async (queue, message) => {
  const conn = await amqp.connect(process.env.RABITMQ_URL);
  const chanel = await conn.createChannel();
  chanel.sendToQueue(queue,Buffer.from(JSON.stringify(message)));
};

const consumeMsg = async () => {
  const conn = await amqp.connect(process.env.RABITMQ_URL);
  const channel = await conn.createChannel();
  channel.consume('user.banned', (msg) => {
    const user = JSON.parse(msg.content);
    const orders = await Order.findAndDelete({ userId: user._id });
    res.json(orders)
  });
};
