// This is a mock NLP service that simulates sentiment analysis.
const analyzeSentiment = (text) => {
    const positiveWords = ['good', 'great', 'excellent', 'love', 'amazing', 'happy', 'best'];
    const negativeWords = ['bad', 'terrible', 'horrible', 'hate', 'awful', 'sad', 'worst'];

    const words = text.toLowerCase().split(/\s+/);
    let score = 0;

    words.forEach(word => {
        if (positiveWords.includes(word)) score++;
        if (negativeWords.includes(word)) score--;
    });

    if (score > 0) {
        return { sentiment: 'positive', confidence: Math.min(score / 3, 1) }; // Cap confidence at 1
    }
    if (score < 0) {
        return { sentiment: 'negative', confidence: Math.min(Math.abs(score) / 3, 1) };
    }
    return { sentiment: 'neutral', confidence: 1.0 };
};

module.exports = { analyzeSentiment };