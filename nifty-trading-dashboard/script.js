/**
 * Nifty AI Trading Dashboard Logic
 * Handles real-time simulation and UI updates
 */

document.addEventListener('DOMContentLoaded', () => {
    // Current State
    let niftyValue = 22145.60;
    let history = [];
    const MAX_HISTORY = 20;

    // Elements
    const niftyDisplay = document.getElementById('nifty-value');
    const tradingPreview = document.getElementById('main-trading-preview');
    const aiInsightText = document.getElementById('ai-insight-text');
    const tradesList = document.getElementById('trades-list');
    const dateDisplay = document.getElementById('header-date');

    // Set Current Date
    const updateDate = () => {
        const now = new Date();
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        dateDisplay.textContent = now.toLocaleDateString('en-US', options);
    };
    updateDate();

    // Price Simulation (Brownian Motion)
    const simulatePrice = () => {
        const volatility = 8;
        const drift = 0.5; // Slight upward bias
        const change = (Math.random() - 0.45) * volatility + drift;
        const oldValue = niftyValue;
        niftyValue += change;

        // Tick Animation Class
        niftyDisplay.classList.remove('tick-up', 'tick-down');
        void niftyDisplay.offsetWidth; // Trigger reflow
        niftyDisplay.classList.add(niftyValue > oldValue ? 'tick-up' : 'tick-down');

        // Update Display
        niftyDisplay.textContent = niftyValue.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        // Push to history
        history.push(niftyValue);
        if (history.length > MAX_HISTORY) history.shift();

        updateChartPreview();
    };

    // Simple SVG Sparkline Generator
    const updateChartPreview = () => {
        if (history.length < 2) return;

        const min = Math.min(...history);
        const max = Math.max(...history);
        const range = max - min;
        const width = tradingPreview.clientWidth;
        const height = 300;

        let points = history.map((val, i) => {
            const x = (i / (history.length - 1)) * width;
            const y = height - ((val - min) / (range || 1)) * height * 0.8 - (height * 0.1);
            return `${x},${y}`;
        }).join(' ');

        tradingPreview.innerHTML = `
            <svg width="100%" height="100%" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.3" />
                        <stop offset="100%" stop-color="var(--primary)" stop-opacity="0" />
                    </linearGradient>
                </defs>
                <path d="M 0 ${height} L ${points} L ${width} ${height} Z" fill="url(#gradient)" />
                <polyline 
                    fill="none" 
                    stroke="var(--primary)" 
                    stroke-width="3" 
                    points="${points}" 
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        `;
    };

    // AI Insight Generator (Mock)
    const insights = [
        "Nifty 50 is showing strong support at 22,100 levels. Technical indicators suggest a bullish crossover.",
        "Market sentiment is cautious ahead of the upcoming RBI policy. Volatility expected to rise.",
        "RSI is currently in the oversold zone. Potential for a short-term trend reversal observed.",
        "Foreign institutional investors (FII) are increasing net long positions. Positive for near-term momentum.",
        "Global cues remain mixed. Focus on mid-cap stocks for alpha generation today."
    ];

    const updateAIInsight = () => {
        const randomInsight = insights[Math.floor(Math.random() * insights.length)];
        aiInsightText.style.opacity = 0;
        setTimeout(() => {
            aiInsightText.textContent = randomInsight;
            aiInsightText.style.opacity = 1;
        }, 500);
    };

    // Simulated Recent Trades
    const symbols = ["RELIANCE", "TCS", "HDFCBANK", "INFY", "ICICIBANK", "SBIN", "BHARTIARTL", "AXISBANK"];
    const addTrade = () => {
        const symbol = symbols[Math.floor(Math.random() * symbols.length)];
        const qty = Math.floor(Math.random() * 500) + 10;
        const price = (Math.random() * 2000 + 500).toFixed(2);
        const amount = (qty * price).toLocaleString('en-IN', { style: 'currency', currency: 'INR' });
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const type = Math.random() > 0.4 ? 'Buy' : 'Sell';
        const typeClass = type === 'Buy' ? 'success' : 'danger';

        const tradeHtml = `
            <div class="trade-item animate-slide-up">
                <div class="trade-info">
                    <span class="trade-symbol">${symbol} <small style="color: var(--text-muted); font-weight: 400;">x${qty}</small></span>
                    <span class="trade-time">${time} • <span style="color: var(--${typeClass}); font-weight: 600;">${type}</span></span>
                </div>
                <div class="trade-amount">${amount}</div>
            </div>
        `;

        tradesList.insertAdjacentHTML('afterbegin', tradeHtml);
        if (tradesList.children.length > 6) {
            tradesList.removeChild(tradesList.lastChild);
        }
    };

    // Initialize Intervals
    setInterval(simulatePrice, 2000);
    setInterval(updateAIInsight, 15000);
    setInterval(addTrade, 4000);

    // Initial Trades
    for (let i = 0; i < 3; i++) addTrade();

    // Smooth opacity transition for AI insights
    aiInsightText.style.transition = 'opacity 0.5s ease';
});
