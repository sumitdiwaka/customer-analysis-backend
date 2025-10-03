const Product = require('../models/product.model.js');

exports.createProduct = async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).send(product);
    } catch (error) {
        res.status(400).send({ message: "Error creating product", error });
    }
};

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).send(products);
    } catch (error) {
        res.status(500).send(error);
    }
};

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YmY5ZjU3N2M4OGM1OGU3YzE2NzRlOSIsInVzZXJuYW1lIjoidGVzdHVzZXIiLCJpYXQiOjE3NTczODg3MjAsImV4cCI6MTc1NzM5MjMyMH0.ITsxIQeZAi_xRsFOqiw6a76-tdewWfhhXWrldC9vc08

// 68bfa01b7c88c58e7c1674ec

// 68bfa4d87c88c58e7c1674f4