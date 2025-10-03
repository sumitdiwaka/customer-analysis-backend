const Feedback = require('../models/feedback.model');
const Product = require('../models/product.model');
const { analyzeSentiment } = require('../services/nlp.service');

exports.submitFeedback = async (req, res) => {
    const { productId, text } = req.body;
    try {
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).send({ message: 'Product not found.' });
        }

        const analysis = analyzeSentiment(text);

        const feedback = new Feedback({
            productId,
            text,
            sentiment: analysis.sentiment,
            confidence: analysis.confidence,
        });

        await feedback.save();
        res.status(201).send(feedback);
    } catch (error) {
        res.status(400).send({ message: 'Error submitting feedback', error });
    }
};

exports.getFeedbackForProduct = async (req, res) => {
    try {
        const feedback = await Feedback.find({ productId: req.params.productId });
        if (!feedback) {
            return res.status(404).send({ message: 'No feedback found for this product.' });
        }

        // --- NEW LOGIC BASED ON ROLE ---
        // req.user is available because this route will be protected by verifyToken
        if (req.user.role === 'customer') {
            // Customers see limited information: only the feedback text and when it was created.
            const limitedFeedback = feedback.map(item => ({
                text: item.text,
                createdAt: item.createdAt
            }));
            return res.status(200).send(limitedFeedback);
        }

        // Admins see all information.
        res.status(200).send(feedback);

    } catch (error) {
        res.status(500).send(error);
    }
};
