const mongoose = require('mongoose');
const { Schema } = mongoose;

const feedbackSchema = new Schema({
    productId: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
    },
    text: {
        type: String,
        required: true,
    },
    sentiment: {
        type: String,
        enum: ['positive', 'negative', 'neutral'],
        required: true,
    },
    confidence: {
        type: Number,
        required: true,
    }
}, { timestamps: true });

module.exports = mongoose.model('Feedback', feedbackSchema);