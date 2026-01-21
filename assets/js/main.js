// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.navbar') && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add scroll effect to navbar
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
        }

        lastScroll = currentScroll;
    });

    // Animated counter for stats
    const animateCount = (element, target, duration = 2000) => {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = Math.round(target);
                clearInterval(timer);
            } else {
                element.textContent = Math.round(current);
            }
        }, 16);
    };

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all feature cards
    document.querySelectorAll('.feature-card, .step, .value-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});

// Simple Sentiment Analysis Engine
class SentimentAnalyzer {
    constructor() {
        this.positiveWords = [
            'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'awesome',
            'love', 'best', 'perfect', 'beautiful', 'happy', 'joy', 'pleased', 'satisfied',
            'brilliant', 'outstanding', 'superb', 'magnificent', 'delightful', 'remarkable'
        ];

        this.negativeWords = [
            'bad', 'terrible', 'awful', 'horrible', 'poor', 'worst', 'hate', 'disappointing',
            'disappointed', 'sad', 'angry', 'frustrated', 'annoyed', 'disgusting', 'pathetic',
            'useless', 'waste', 'regret', 'unfortunate', 'fail', 'failed', 'broken'
        ];

        this.platforms = ['Twitter', 'Facebook', 'Instagram', 'Reddit'];
        this.sampleTopics = [
            'product launch', 'customer service', 'new feature', 'brand announcement',
            'marketing campaign', 'event coverage', 'industry news', 'product review'
        ];
    }

    analyzeSentiment(text) {
        text = text.toLowerCase();
        let positiveCount = 0;
        let negativeCount = 0;

        this.positiveWords.forEach(word => {
            if (text.includes(word)) positiveCount++;
        });

        this.negativeWords.forEach(word => {
            if (text.includes(word)) negativeCount++;
        });

        const total = positiveCount + negativeCount;

        if (total === 0) return 'neutral';

        const sentimentScore = (positiveCount - negativeCount) / total;

        if (sentimentScore > 0.2) return 'positive';
        if (sentimentScore < -0.2) return 'negative';
        return 'neutral';
    }

    generateSamplePost() {
        const sentiments = ['positive', 'negative', 'neutral'];
        const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];

        const posts = {
            positive: [
                "Just tried the new product and I'm absolutely loving it! Best purchase this year! 🎉",
                "Amazing customer service! They went above and beyond to help me. Highly recommended! ⭐",
                "This is exactly what I was looking for. Perfect quality and fast delivery!",
                "Wow! Exceeded all my expectations. Will definitely be buying again! 😊",
                "Fantastic experience from start to finish. Customer for life! 🌟"
            ],
            negative: [
                "Very disappointed with this product. Not worth the price at all. 😞",
                "Terrible customer service. Been waiting for 2 weeks with no response!",
                "Complete waste of money. Quality is awful and doesn't work as advertised.",
                "Extremely frustrated. This is the third time I've had issues with this.",
                "Would not recommend. Poor quality and even worse support. 👎"
            ],
            neutral: [
                "Received the product today. Looks okay, will update after using it for a week.",
                "It's alright. Does what it's supposed to do. Nothing special.",
                "Average experience. Some good things, some bad things. It's okay overall.",
                "Product is fine. Shipping took a bit longer than expected but it arrived.",
                "Not bad, not great. It works. That's about it."
            ]
        };

        const randomPost = posts[sentiment][Math.floor(Math.random() * posts[sentiment].length)];
        const randomPlatform = this.platforms[Math.floor(Math.random() * this.platforms.length)];
        const randomTopic = this.sampleTopics[Math.floor(Math.random() * this.sampleTopics.length)];

        return {
            text: randomPost,
            sentiment: sentiment,
            platform: randomPlatform,
            topic: randomTopic,
            username: this.generateUsername(),
            timestamp: this.generateTimestamp(),
            likes: Math.floor(Math.random() * 1000),
            comments: Math.floor(Math.random() * 100),
            shares: Math.floor(Math.random() * 50)
        };
    }

    generateUsername() {
        const adjectives = ['Happy', 'Cool', 'Smart', 'Tech', 'Digital', 'Creative', 'Awesome'];
        const nouns = ['User', 'Person', 'Fan', 'Enthusiast', 'Lover', 'Pro', 'Expert'];
        const number = Math.floor(Math.random() * 999);
        return `${adjectives[Math.floor(Math.random() * adjectives.length)]}${nouns[Math.floor(Math.random() * nouns.length)]}${number}`;
    }

    generateTimestamp() {
        const minutes = Math.floor(Math.random() * 60);
        return minutes < 1 ? 'Just now' : `${minutes}m ago`;
    }

    extractKeywords(text) {
        const words = text.toLowerCase()
            .replace(/[^\w\s]/g, '')
            .split(/\s+/)
            .filter(word => word.length > 4);

        const frequency = {};
        words.forEach(word => {
            frequency[word] = (frequency[word] || 0) + 1;
        });

        return Object.entries(frequency)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 20)
            .map(([word, freq]) => ({ word, freq }));
    }
}

// Initialize analyzer
const sentimentAnalyzer = new SentimentAnalyzer();

// Dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    if (!document.getElementById('liveFeed')) return;

    let sentimentData = {
        positive: 0,
        neutral: 0,
        negative: 0,
        total: 0
    };

    const updateStats = () => {
        document.getElementById('positiveCount').textContent = sentimentData.positive;
        document.getElementById('neutralCount').textContent = sentimentData.neutral;
        document.getElementById('negativeCount').textContent = sentimentData.negative;
        document.getElementById('totalCount').textContent = sentimentData.total;
    };

    const createFeedItem = (post) => {
        const feedItem = document.createElement('div');
        feedItem.className = 'feed-item';
        feedItem.innerHTML = `
            <div class="feed-header">
                <div class="feed-user">
                    <div class="user-avatar">${post.username.charAt(0)}</div>
                    <div class="user-info">
                        <h4>${post.username}</h4>
                        <p>${post.platform} • ${post.timestamp}</p>
                    </div>
                </div>
                <span class="sentiment-badge ${post.sentiment}">
                    ${post.sentiment.charAt(0).toUpperCase() + post.sentiment.slice(1)}
                </span>
            </div>
            <div class="feed-content">${post.text}</div>
            <div class="feed-meta">
                <span><i class="fas fa-heart"></i> ${post.likes}</span>
                <span><i class="fas fa-comment"></i> ${post.comments}</span>
                <span><i class="fas fa-share"></i> ${post.shares}</span>
                <span><i class="fas fa-tag"></i> ${post.topic}</span>
            </div>
        `;
        return feedItem;
    };

    const addFeedItem = () => {
        const post = sentimentAnalyzer.generateSamplePost();
        const feedContainer = document.getElementById('liveFeed');
        const feedItem = createFeedItem(post);

        feedContainer.insertBefore(feedItem, feedContainer.firstChild);

        // Update stats
        sentimentData[post.sentiment]++;
        sentimentData.total++;
        updateStats();

        // Remove old items if more than 20
        while (feedContainer.children.length > 20) {
            feedContainer.removeChild(feedContainer.lastChild);
        }
    };

    const generateWordCloud = () => {
        const wordCloudContainer = document.getElementById('wordCloud');
        if (!wordCloudContainer) return;

        const words = [
            { word: 'product', freq: 5 },
            { word: 'service', freq: 4 },
            { word: 'quality', freq: 4 },
            { word: 'customer', freq: 3 },
            { word: 'experience', freq: 3 },
            { word: 'support', freq: 3 },
            { word: 'recommend', freq: 2 },
            { word: 'amazing', freq: 2 },
            { word: 'delivery', freq: 2 },
            { word: 'price', freq: 2 },
            { word: 'features', freq: 1 },
            { word: 'design', freq: 1 },
            { word: 'value', freq: 1 },
            { word: 'team', freq: 1 },
            { word: 'update', freq: 1 }
        ];

        wordCloudContainer.innerHTML = words.map(({ word, freq }) =>
            `<span class="word-tag size-${freq}">${word}</span>`
        ).join('');
    };

    // Analyze button
    const analyzeBtn = document.getElementById('analyzeBtn');
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', function() {
            const searchInput = document.getElementById('searchInput');
            if (searchInput.value.trim()) {
                // Clear existing feed
                document.getElementById('liveFeed').innerHTML = '';
                sentimentData = { positive: 0, neutral: 0, negative: 0, total: 0 };

                // Generate initial posts
                for (let i = 0; i < 10; i++) {
                    addFeedItem();
                }

                // Start live updates
                if (window.sentimentInterval) {
                    clearInterval(window.sentimentInterval);
                }
                window.sentimentInterval = setInterval(addFeedItem, 5000);
            }
        });
    }

    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            this.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                this.style.transform = 'rotate(0deg)';
            }, 500);

            for (let i = 0; i < 5; i++) {
                addFeedItem();
            }
            // Restart the interval to ensure it continues
            if (window.sentimentInterval) {
                clearInterval(window.sentimentInterval);
            }
            window.sentimentInterval = setInterval(addFeedItem, 5000);
        });
    }

    // Export button
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            const data = {
                stats: sentimentData,
                timestamp: new Date().toISOString(),
                query: document.getElementById('searchInput').value
            };

            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `sentiment-analysis-${Date.now()}.json`;
            a.click();
        });
    }

    // Initialize
    generateWordCloud();
    updateStats();

    // Load initial demo data
    for (let i = 0; i < 10; i++) {
        addFeedItem();
    }

    // Start live updates
    if (window.sentimentInterval) {
        clearInterval(window.sentimentInterval);
    }
    window.sentimentInterval = setInterval(addFeedItem, 5000);
});
