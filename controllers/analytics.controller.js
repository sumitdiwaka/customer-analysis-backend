const Feedback = require('../models/feedback.model');
const mongoose = require('mongoose');

exports.getProductAnalytics = async (req, res) => {
    const { productId } = req.params;
    try {
        const analytics = await Feedback.aggregate([
            { $match: { productId: new mongoose.Types.ObjectId(productId) } },
            {
                $group: {
                    _id: '$sentiment',
                    count: { $sum: 1 }
                }
            },
            {
                $group: {
                    _id: null,
                    totalFeedback: { $sum: '$count' },
                    sentiments: { $push: { sentiment: '$_id', count: '$count' } }
                }
            },
            { $project: { _id: 0 } }
        ]);

        if (analytics.length === 0) {
            return res.status(200).send({ message: "No analytics data available for this product." });
        }

        // Format the response
        const result = analytics[0];
        const formattedResult = {
            totalFeedback: result.totalFeedback,
            breakdown: {}
        };
        result.sentiments.forEach(item => {
            formattedResult.breakdown[item.sentiment] = `${((item.count / result.totalFeedback) * 100).toFixed(2)}%`;
        });
        
        res.status(200).send(formattedResult);
    } catch (error) {
        res.status(500).send({ message: "Error fetching analytics", error });
    }
};