const Product = require("../models/Product");
const amqp = require("amqplib");

const getAll = async (req, res) => {
  res.json(await Product.find());
};

const create = async (req, res) => {
  const newProduct = await Product.create(req.body);
  await publish("product.created", newProduct);
  res.status(201).json({ message: "created" });
};

const update = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.body, req.params._id, {
    new: true,
  });
  publish("product.updated", { id: product._id });
  return res.status(201).json({ message: "product updated", product });
};

async function publish(queue, message) {
  const conn = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await conn.createChannel();
  channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
}

const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = findByIdAndDelete(req.params.id);
    if (!deletedProduct)
      return res.status(404).json({ message: "Product not found" });

    return res.status(200).json({ message: "Product deleted successfuly" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.export = { create, update, getAll, deleteProduct };
