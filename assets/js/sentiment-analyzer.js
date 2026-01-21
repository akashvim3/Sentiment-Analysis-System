/**
 * Sentiment Analyzer Module
 * Provides sentiment analysis functionality for the dashboard
 */

class SentimentAnalyzer {
    constructor() {
        // Positive sentiment keywords
        this.positiveWords = [
            'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'awesome',
            'love', 'best', 'perfect', 'beautiful', 'happy', 'joy', 'pleased', 'satisfied',
            'brilliant', 'outstanding', 'superb', 'magnificent', 'delightful', 'remarkable',
            'incredible', 'marvelous', 'phenomenal', 'terrific', 'splendid', 'fabulous',
            'superb', 'tremendous', 'exceptional', 'impressive', 'outstanding', 'commendable'
        ];

        // Negative sentiment keywords
        this.negativeWords = [
            'bad', 'terrible', 'awful', 'horrible', 'poor', 'worst', 'hate', 'disappointing',
            'disappointed', 'sad', 'angry', 'frustrated', 'annoyed', 'disgusting', 'pathetic',
            'useless', 'waste', 'regret', 'unfortunate', 'fail', 'failed', 'broken', 'wrong',
            'disgusted', 'furious', 'upset', 'displeased', 'appalling', 'atrocious', 'dreadful'
        ];

        // Neutral sentiment keywords
        this.neutralWords = [
            'okay', 'fine', 'alright', 'average', 'normal', 'usual', 'typical', 'standard',
            'moderate', 'reasonable', 'acceptable', 'decent', 'mediocre', 'fair', 'balanced'
        ];

        // Weighted sentiment scores for more nuanced analysis
        this.weightedWords = {
            // Strong positive
            'excellent': 2, 'amazing': 2, 'incredible': 2, 'phenomenal': 2, 'outstanding': 2,
            // Strong negative
            'terrible': -2, 'awful': -2, 'horrible': -2, 'atrocious': -2, 'dreadful': -2
        };
    }

    /**
     * Analyzes sentiment of given text
     * @param {string} text - Text to analyze
     * @returns {Object} - Sentiment analysis result
     */
    analyze(text) {
        if (!text || typeof text !== 'string') {
            return {
                sentiment: 'neutral',
                score: 0,
                confidence: 0.5,
                breakdown: { positive: 0, negative: 0, neutral: 0 }
            };
        }

        const lowerText = text.toLowerCase();
        const words = this.extractWords(lowerText);
        
        let positiveCount = 0;
        let negativeCount = 0;
        let neutralCount = 0;
        let totalWeight = 0;

        words.forEach(word => {
            if (this.positiveWords.includes(word)) {
                positiveCount++;
                totalWeight += (this.weightedWords[word] || 1);
            } else if (this.negativeWords.includes(word)) {
                negativeCount++;
                totalWeight += (this.weightedWords[word] || -1);
            } else if (this.neutralWords.includes(word)) {
                neutralCount++;
            }
        });

        const totalSentimentWords = positiveCount + negativeCount;
        const totalWords = words.length;

        // Calculate sentiment
        let sentiment = 'neutral';
        let score = 0;
        let confidence = 0.5;

        if (totalSentimentWords > 0) {
            score = totalWeight / totalSentimentWords;
            
            if (score > 0.1) {
                sentiment = 'positive';
            } else if (score < -0.1) {
                sentiment = 'negative';
            } else {
                sentiment = 'neutral';
            }

            // Confidence calculation based on proportion of sentiment words
            confidence = Math.min(1.0, totalSentimentWords / totalWords);
        }

        return {
            sentiment,
            score: parseFloat(score.toFixed(3)),
            confidence: parseFloat(confidence.toFixed(3)),
            breakdown: {
                positive: positiveCount,
                negative: negativeCount,
                neutral: neutralCount
            }
        };
    }

    /**
     * Extracts words from text
     * @param {string} text - Text to extract words from
     * @returns {Array} - Array of extracted words
     */
    extractWords(text) {
        // Remove punctuation and split into words
        return text
            .replace(/[^\w\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .toLowerCase()
            .split(' ')
            .filter(word => word.length > 0);
    }

    /**
     * Analyzes multiple texts and returns aggregate results
     * @param {Array} texts - Array of texts to analyze
     * @returns {Object} - Aggregate sentiment analysis
     */
    analyzeMultiple(texts) {
        if (!Array.isArray(texts) || texts.length === 0) {
            return {
                total: 0,
                positive: 0,
                negative: 0,
                neutral: 0,
                dominantSentiment: 'neutral',
                averageScore: 0,
                averageConfidence: 0
            };
        }

        const results = texts.map(text => this.analyze(text));
        
        const positive = results.filter(r => r.sentiment === 'positive').length;
        const negative = results.filter(r => r.sentiment === 'negative').length;
        const neutral = results.filter(r => r.sentiment === 'neutral').length;
        
        const total = results.length;
        const averageScore = results.reduce((sum, r) => sum + r.score, 0) / total;
        const averageConfidence = results.reduce((sum, r) => sum + r.confidence, 0) / total;

        let dominantSentiment = 'neutral';
        if (positive > negative && positive > neutral) {
            dominantSentiment = 'positive';
        } else if (negative > positive && negative > neutral) {
            dominantSentiment = 'negative';
        }

        return {
            total,
            positive,
            negative,
            neutral,
            dominantSentiment,
            averageScore: parseFloat(averageScore.toFixed(3)),
            averageConfidence: parseFloat(averageConfidence.toFixed(3))
        };
    }

    /**
     * Generates sample sentiment data for demonstration
     * @returns {Array} - Array of sample sentiment data
     */
    generateSampleData(count = 10) {
        const samples = [
            "This product is absolutely amazing! I love it so much.",
            "The service was terrible and disappointing.",
            "It's okay, nothing special but works fine.",
            "Outstanding quality and excellent customer support!",
            "Worst experience ever, completely broken.",
            "Pretty good overall, satisfied with the purchase.",
            "Horrible quality, waste of money.",
            "Average product, meets basic expectations.",
            "Fantastic experience, highly recommend!",
            "Poor quality and bad customer service.",
            "Great value for money, very happy.",
            "Not worth the price, quite disappointing.",
            "Excellent design and functionality.",
            "Could be better, decent for the price.",
            "Absolutely love this, exceeded expectations!"
        ];

        const result = [];
        for (let i = 0; i < Math.min(count, samples.length); i++) {
            const text = samples[i];
            const analysis = this.analyze(text);
            result.push({
                text,
                ...analysis
            });
        }
        return result;
    }
}

// Export for module use or attach to window for browser use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SentimentAnalyzer;
} else {
    window.SentimentAnalyzer = SentimentAnalyzer;
}

// Initialize if main script
if (typeof window !== 'undefined') {
    window.sentimentAnalyzer = new SentimentAnalyzer();
}