/**
 * ========================================
 * Chart Handler - SentiTrack PRO
 * Advanced Chart.js Configuration & Management
 * ========================================
 */

// Chart instances storage
const chartInstances = {
    sentimentPie: null,
    trendLine: null,
    platformBar: null
};

// Interval storage
const chartIntervals = {
    trendUpdate: null,
    pieUpdate: null,
    platformUpdate: null
};

// Chart color schemes
const chartColors = {
    positive: '#10b981',
    positiveLight: 'rgba(16, 185, 129, 0.2)',
    neutral: '#6b7280',
    neutralLight: 'rgba(107, 114, 128, 0.2)',
    negative: '#ef4444',
    negativeLight: 'rgba(239, 68, 68, 0.2)',
    primary: '#6366f1',
    primaryLight: 'rgba(99, 102, 241, 0.2)',
    secondary: '#8b5cf6',
    secondaryLight: 'rgba(139, 92, 246, 0.2)',
    accent: '#f59e0b',
    accentLight: 'rgba(245, 158, 11, 0.2)',
    gridColor: '#e5e7eb',
    textColor: '#6b7280'
};

// Chart configuration defaults
const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
        duration: 750,
        easing: 'easeInOutQuart'
    },
    plugins: {
        legend: {
            labels: {
                font: {
                    family: 'Inter, sans-serif',
                    size: 13,
                    weight: '500'
                },
                padding: 15,
                usePointStyle: true
            }
        },
        tooltip: {
            backgroundColor: 'rgba(17, 24, 39, 0.95)',
            titleColor: '#fff',
            bodyColor: '#fff',
            padding: 12,
            cornerRadius: 8,
            titleFont: {
                family: 'Inter, sans-serif',
                size: 14,
                weight: '600'
            },
            bodyFont: {
                family: 'Inter, sans-serif',
                size: 13,
                weight: '400'
            },
            displayColors: true,
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderWidth: 1
        }
    }
};

/**
 * Initialize all charts on page load
 */
document.addEventListener('DOMContentLoaded', function() {
    if (typeof Chart === 'undefined') {
        console.error('Chart.js library not loaded');
        return;
    }

    // Set global Chart.js defaults
    Chart.defaults.font.family = 'Inter, sans-serif';
    Chart.defaults.color = chartColors.textColor;

    // Initialize charts if elements exist
    initializeSentimentPieChart();
    initializeTrendLineChart();
    initializePlatformBarChart();

    // Start real-time updates
    startRealTimeUpdates();

    // Setup chart controls
    setupChartControls();
});

/**
 * ========================================
 * SENTIMENT PIE CHART
 * ========================================
 */
function initializeSentimentPieChart() {
    const ctx = document.getElementById('sentimentPieChart');
    if (!ctx) return;

    const data = {
        labels: ['Positive', 'Neutral', 'Negative'],
        datasets: [{
            data: [68, 22, 10],
            backgroundColor: [
                chartColors.positive,
                chartColors.neutral,
                chartColors.negative
            ],
            borderColor: '#ffffff',
            borderWidth: 2,
            hoverOffset: 15,
            hoverBorderWidth: 3
        }]
    };

    const config = {
        type: 'doughnut',
        data: data,
        options: {
            ...chartDefaults,
            cutout: '65%',
            plugins: {
                ...chartDefaults.plugins,
                legend: {
                    ...chartDefaults.plugins.legend,
                    position: 'bottom',
                    labels: {
                        ...chartDefaults.plugins.legend.labels,
                        generateLabels: function(chart) {
                            const data = chart.data;
                            if (data.labels.length && data.datasets.length) {
                                return data.labels.map((label, i) => {
                                    const value = data.datasets[0].data[i];
                                    const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
                                    const percentage = ((value / total) * 100).toFixed(1);
                                    return {
                                        text: `${label}: ${percentage}%`,
                                        fillStyle: data.datasets[0].backgroundColor[i],
                                        hidden: false,
                                        index: i
                                    };
                                });
                            }
                            return [];
                        }
                    }
                },
                tooltip: {
                    ...chartDefaults.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return ` ${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                animateScale: true,
                duration: 1000
            }
        }
    };

    chartInstances.sentimentPie = new Chart(ctx, config);

    // Add center text plugin
    addCenterTextPlugin();
}

/**
 * Center text plugin for doughnut chart
 */
function addCenterTextPlugin() {
    Chart.register({
        id: 'centerText',
        afterDraw: function(chart) {
            if (chart.config.type === 'doughnut' && chart.canvas.id === 'sentimentPieChart') {
                const ctx = chart.ctx;
                const width = chart.width;
                const height = chart.height;

                ctx.restore();
                const fontSize = (height / 160).toFixed(2);
                ctx.font = `${fontSize}em Inter, sans-serif`;
                ctx.textBaseline = 'middle';
                ctx.fillStyle = chartColors.textColor;

                const total = chart.config.data.datasets[0].data.reduce((a, b) => a + b, 0);
                const text = 'Total';
                const textX = Math.round((width - ctx.measureText(text).width) / 2);
                const textY = height / 2 - 10;

                ctx.fillText(text, textX, textY);

                ctx.font = `bold ${fontSize * 1.5}em Inter, sans-serif`;
                ctx.fillStyle = chartColors.primary;
                const totalText = total.toString();
                const totalX = Math.round((width - ctx.measureText(totalText).width) / 2);
                const totalY = height / 2 + 20;

                ctx.fillText(totalText, totalX, totalY);
                ctx.save();
            }
        }
    });
}

/**
 * ========================================
 * TREND LINE CHART
 * ========================================
 */
function initializeTrendLineChart() {
    const ctx = document.getElementById('trendLineChart');
    if (!ctx) return;

    // Generate time labels
    const labels = generateTimeLabels(12, 5); // 12 data points, 5-minute intervals

    const data = {
        labels: labels,
        datasets: [
            {
                label: 'Positive',
                data: generateTrendData(12, 65, 72),
                borderColor: chartColors.positive,
                backgroundColor: chartColors.positiveLight,
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 4,
                pointHoverRadius: 7,
                pointBackgroundColor: chartColors.positive,
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointHoverBackgroundColor: chartColors.positive,
                pointHoverBorderColor: '#ffffff',
                pointHoverBorderWidth: 3
            },
            {
                label: 'Neutral',
                data: generateTrendData(12, 20, 24),
                borderColor: chartColors.neutral,
                backgroundColor: chartColors.neutralLight,
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 4,
                pointHoverRadius: 7,
                pointBackgroundColor: chartColors.neutral,
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2
            },
            {
                label: 'Negative',
                data: generateTrendData(12, 8, 12),
                borderColor: chartColors.negative,
                backgroundColor: chartColors.negativeLight,
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 4,
                pointHoverRadius: 7,
                pointBackgroundColor: chartColors.negative,
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2
            }
        ]
    };

    const config = {
        type: 'line',
        data: data,
        options: {
            ...chartDefaults,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                ...chartDefaults.plugins,
                legend: {
                    ...chartDefaults.plugins.legend,
                    position: 'top',
                    align: 'end'
                },
                tooltip: {
                    ...chartDefaults.plugins.tooltip,
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return ` ${context.dataset.label}: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        },
                        font: {
                            family: 'Inter, sans-serif',
                            size: 12
                        },
                        color: chartColors.textColor
                    },
                    grid: {
                        color: chartColors.gridColor,
                        drawBorder: false
                    }
                },
                x: {
                    ticks: {
                        font: {
                            family: 'Inter, sans-serif',
                            size: 12
                        },
                        color: chartColors.textColor,
                        maxRotation: 0,
                        autoSkip: true,
                        maxTicksLimit: 8
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    };

    chartInstances.trendLine = new Chart(ctx, config);
}

/**
 * ========================================
 * PLATFORM BAR CHART
 * ========================================
 */
function initializePlatformBarChart() {
    const ctx = document.getElementById('platformBarChart');
    if (!ctx) return;

    const data = {
        labels: ['Twitter', 'Facebook', 'Instagram', 'Reddit', 'LinkedIn'],
        datasets: [
            {
                label: 'Positive',
                data: [850, 720, 680, 540, 420],
                backgroundColor: chartColors.positive,
                borderRadius: 8,
                borderSkipped: false
            },
            {
                label: 'Neutral',
                data: [280, 310, 290, 250, 180],
                backgroundColor: chartColors.neutral,
                borderRadius: 8,
                borderSkipped: false
            },
            {
                label: 'Negative',
                data: [120, 150, 180, 140, 90],
                backgroundColor: chartColors.negative,
                borderRadius: 8,
                borderSkipped: false
            }
        ]
    };

    const config = {
        type: 'bar',
        data: data,
        options: {
            ...chartDefaults,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                ...chartDefaults.plugins,
                legend: {
                    ...chartDefaults.plugins.legend,
                    position: 'top',
                    align: 'end'
                },
                tooltip: {
                    ...chartDefaults.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            const total = context.chart.data.datasets
                                .reduce((sum, dataset) => sum + dataset.data[context.dataIndex], 0);
                            const percentage = ((context.parsed.y / total) * 100).toFixed(1);
                            return ` ${context.dataset.label}: ${context.parsed.y} (${percentage}%)`;
                        },
                        footer: function(tooltipItems) {
                            const total = tooltipItems[0].chart.data.datasets
                                .reduce((sum, dataset) => sum + dataset.data[tooltipItems[0].dataIndex], 0);
                            return `Total: ${total}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    stacked: false,
                    ticks: {
                        font: {
                            family: 'Inter, sans-serif',
                            size: 12
                        },
                        color: chartColors.textColor
                    },
                    grid: {
                        color: chartColors.gridColor,
                        drawBorder: false
                    }
                },
                x: {
                    stacked: false,
                    ticks: {
                        font: {
                            family: 'Inter, sans-serif',
                            size: 12
                        },
                        color: chartColors.textColor
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    };

    chartInstances.platformBar = new Chart(ctx, config);
}

/**
 * ========================================
 * HELPER FUNCTIONS
 * ========================================
 */

/**
 * Generate time labels for trend chart
 * @param {number} count - Number of labels
 * @param {number} intervalMinutes - Minutes between each label
 * @returns {Array<string>} Array of time labels
 */
function generateTimeLabels(count, intervalMinutes) {
    const labels = [];
    const now = new Date();

    for (let i = count - 1; i >= 0; i--) {
        const time = new Date(now.getTime() - i * intervalMinutes * 60000);
        labels.push(time.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        }));
    }

    return labels;
}

/**
 * Generate realistic trend data with variations
 * @param {number} count - Number of data points
 * @param {number} baseValue - Base value for trend
 * @param {number} maxValue - Maximum value
 * @returns {Array<number>} Array of data points
 */
function generateTrendData(count, baseValue, maxValue) {
    const data = [];
    let currentValue = baseValue;

    for (let i = 0; i < count; i++) {
        // Add random variation
        const variation = (Math.random() - 0.5) * 4;
        currentValue = Math.max(baseValue - 5, Math.min(maxValue, currentValue + variation));
        data.push(parseFloat(currentValue.toFixed(1)));
    }

    return data;
}

/**
 * ========================================
 * REAL-TIME UPDATES
 * ========================================
 */

/**
 * Start real-time chart updates
 */
function startRealTimeUpdates() {
    // Clear existing intervals if present
    if (chartIntervals.trendUpdate) clearInterval(chartIntervals.trendUpdate);
    if (chartIntervals.pieUpdate) clearInterval(chartIntervals.pieUpdate);
    if (chartIntervals.platformUpdate) clearInterval(chartIntervals.platformUpdate);
    
    // Update trend line chart every 5 seconds
    chartIntervals.trendUpdate = setInterval(() => {
        updateTrendLineChart();
    }, 5000);

    // Update pie chart every 3 seconds
    chartIntervals.pieUpdate = setInterval(() => {
        updateSentimentPieChart();
    }, 3000);

    // Update bar chart every 7 seconds
    chartIntervals.platformUpdate = setInterval(() => {
        updatePlatformBarChart();
    }, 7000);
}

/**
 * Update sentiment pie chart with new data
 */
function updateSentimentPieChart() {
    if (!chartInstances.sentimentPie) return;

    const chart = chartInstances.sentimentPie;
    const currentData = chart.data.datasets[0].data;

    // Generate slight variations
    const newData = currentData.map((value, index) => {
        const variation = (Math.random() - 0.5) * 3;
        let newValue = value + variation;

        // Ensure positive values
        newValue = Math.max(5, newValue);

        return Math.round(newValue);
    });

    // Normalize to 100%
    const total = newData.reduce((a, b) => a + b, 0);
    const normalized = newData.map(val => Math.round((val / total) * 100));

    chart.data.datasets[0].data = normalized;
    chart.update('none'); // Update without animation for smoother transitions
}

/**
 * Update trend line chart with new data point
 */
function updateTrendLineChart() {
    if (!chartInstances.trendLine) return;

    const chart = chartInstances.trendLine;
    const newTime = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });

    // Add new time label
    chart.data.labels.push(newTime);
    chart.data.labels.shift();

    // Update each dataset
    chart.data.datasets.forEach(dataset => {
        const lastValue = dataset.data[dataset.data.length - 1];
        const variation = (Math.random() - 0.5) * 5;
        const newValue = Math.max(0, Math.min(100, lastValue + variation));

        dataset.data.push(parseFloat(newValue.toFixed(1)));
        dataset.data.shift();
    });

    chart.update('none');
}

/**
 * Update platform bar chart with new data
 */
function updatePlatformBarChart() {
    if (!chartInstances.platformBar) return;

    const chart = chartInstances.platformBar;

    chart.data.datasets.forEach(dataset => {
        dataset.data = dataset.data.map(value => {
            const variation = (Math.random() - 0.5) * 50;
            return Math.max(50, Math.round(value + variation));
        });
    });

    chart.update('active');
}

/**
 * ========================================
 * CHART CONTROLS
 * ========================================
 */

/**
 * Setup chart control buttons
 */
function setupChartControls() {
    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            this.style.transition = 'transform 0.5s ease';
            this.style.transform = 'rotate(360deg)';

            setTimeout(() => {
                this.style.transform = 'rotate(0deg)';
            }, 500);

            // Refresh all charts
            refreshAllCharts();
        });
    }

    // Export button
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportChartsAsImages);
    }

    // Fullscreen buttons
    document.querySelectorAll('.btn-icon-small').forEach(btn => {
        if (btn.title === 'Fullscreen') {
            btn.addEventListener('click', function() {
                const chartCard = this.closest('.chart-card');
                toggleFullscreen(chartCard);
            });
        }
    });
}

/**
 * Refresh all charts with new data
 */
function refreshAllCharts() {
    Object.keys(chartInstances).forEach(key => {
        const chart = chartInstances[key];
        if (chart) {
            chart.update('active');
        }
    });

    // Show toast notification
    showToast('Charts refreshed successfully', 'success');
}

/**
 * Export charts as images
 */
function exportChartsAsImages() {
    const timestamp = new Date().toISOString().slice(0, 10);

    Object.keys(chartInstances).forEach(key => {
        const chart = chartInstances[key];
        if (chart) {
            const url = chart.toBase64Image();
            const link = document.createElement('a');
            link.download = `${key}-chart-${timestamp}.png`;
            link.href = url;
            link.click();
        }
    });

    showToast('Charts exported successfully', 'success');
}

/**
 * Toggle fullscreen mode for chart
 * @param {HTMLElement} element - Chart card element
 */
function toggleFullscreen(element) {
    if (!document.fullscreenElement) {
        element.requestFullscreen().catch(err => {
            console.error(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

/**
 * Show toast notification
 * @param {string} message - Toast message
 * @param {string} type - Toast type (success, error, info)
 */
function showToast(message, type = 'info') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

    // Add styles
    Object.assign(toast.style, {
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        background: type === 'success' ? '#10b981' : '#6366f1',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '0.5rem',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        zIndex: '10000',
        animation: 'slideIn 0.3s ease'
    });

    document.body.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/**
 * ========================================
 * UTILITY FUNCTIONS
 * ========================================
 */

/**
 * Get chart instance by ID
 * @param {string} chartId - Chart identifier
 * @returns {Chart|null} Chart instance
 */
function getChartInstance(chartId) {
    return chartInstances[chartId] || null;
}

/**
 * Destroy chart instance
 * @param {string} chartId - Chart identifier
 */
function destroyChart(chartId) {
    const chart = chartInstances[chartId];
    if (chart) {
        chart.destroy();
        chartInstances[chartId] = null;
    }
}

/**
 * Destroy all charts
 */
function destroyAllCharts() {
    Object.keys(chartInstances).forEach(key => {
        destroyChart(key);
    });
    
    // Also cleanup intervals
    cleanupChartIntervals();
}

/**
 * Resize all charts (useful after window resize)
 */
function resizeAllCharts() {
    Object.keys(chartInstances).forEach(key => {
        const chart = chartInstances[key];
        if (chart) {
            chart.resize();
        }
    });
}

// Handle window resize
window.addEventListener('resize', () => {
    clearTimeout(window.resizeTimeout);
    window.resizeTimeout = setTimeout(resizeAllCharts, 250);
});

// Cleanup function for intervals
function cleanupChartIntervals() {
    if (chartIntervals.trendUpdate) clearInterval(chartIntervals.trendUpdate);
    if (chartIntervals.pieUpdate) clearInterval(chartIntervals.pieUpdate);
    if (chartIntervals.platformUpdate) clearInterval(chartIntervals.platformUpdate);
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    cleanupChartIntervals();
    destroyAllCharts();
});

/**
 * Export chart utilities for external use
 */
window.ChartHandler = {
    getChartInstance,
    destroyChart,
    destroyAllCharts,
    refreshAllCharts,
    resizeAllCharts,
    chartColors,
    chartInstances
};

// Add animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    .toast {
        font-family: 'Inter', sans-serif;
        font-weight: 500;
        font-size: 0.9375rem;
    }

    .toast i {
        font-size: 1.25rem;
    }
`;
document.head.appendChild(style);

console.log('📊 Chart Handler initialized successfully');