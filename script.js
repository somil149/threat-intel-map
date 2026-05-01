// Mock threat data for demonstration
const mockThreats = [
    { id: 1, type: 'malware', severity: 'high', country: 'US', lat: 37.0902, lng: -95.7129, title: 'Ransomware Attack', description: 'Healthcare sector targeted', timestamp: '2024-01-15 14:30' },
    { id: 2, type: 'phishing', severity: 'medium', country: 'UK', lat: 55.3781, lng: -3.4360, title: 'CEO Fraud Campaign', description: 'Targeting financial institutions', timestamp: '2024-01-15 12:45' },
    { id: 3, type: 'ddos', severity: 'high', country: 'DE', lat: 51.1657, lng: 10.4515, title: 'DDoS Attack', description: 'Government websites down', timestamp: '2024-01-15 10:15' },
    { id: 4, type: 'exploit', severity: 'medium', country: 'JP', lat: 36.2048, lng: 138.2529, title: 'Zero-Day Exploit', description: 'Critical software vulnerability', timestamp: '2024-01-15 09:20' },
    { id: 5, type: 'malware', severity: 'low', country: 'IN', lat: 20.5937, lng: 78.9629, title: 'Spyware Detection', description: 'Consumer devices affected', timestamp: '2024-01-15 08:10' },
    { id: 6, type: 'phishing', severity: 'medium', country: 'AU', lat: -25.2744, lng: 133.7751, title: 'Tax Scam Campaign', description: 'Phishing emails circulating', timestamp: '2024-01-15 07:30' },
    { id: 7, type: 'ddos', severity: 'high', country: 'BR', lat: -14.2350, lng: -51.9253, title: 'Botnet Activity', description: 'Major ISP under attack', timestamp: '2024-01-15 06:45' },
    { id: 8, type: 'exploit', severity: 'low', country: 'CA', lat: 56.1304, lng: -106.3468, title: 'API Vulnerability', description: 'Web application exposed', timestamp: '2024-01-15 05:20' }
];

// Initialize map
let map;
let threatMarkers = [];
let threatTypeChart, timelineChart;

// DOM elements
const activeThreatsEl = document.getElementById('active-threats');
const countriesAffectedEl = document.getElementById('countries-affected');
const highSeverityEl = document.getElementById('high-severity');
const lastUpdatedEl = document.getElementById('last-updated');
const threatListEl = document.getElementById('threat-list');
const refreshBtn = document.getElementById('refresh-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initMap();
    loadThreatData();
    initCharts();
    setupEventListeners();
    updateStats();
});

// Initialize Leaflet map
function initMap() {
    map = L.map('threat-map').setView([20, 0], 2);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);
}

// Load and display threat data
function loadThreatData() {
    clearMarkers();
    
    const filteredThreats = filterThreats(mockThreats);
    
    filteredThreats.forEach(threat => {
        const marker = L.circleMarker([threat.lat, threat.lng], {
            radius: getMarkerSize(threat.severity),
            fillColor: getMarkerColor(threat.severity),
            color: '#fff',
            weight: 2,
            opacity: 0.8,
            fillOpacity: 0.7
        }).addTo(map);
        
        marker.bindPopup(`
            <div class="popup-content">
                <h4>${threat.title}</h4>
                <p><strong>Type:</strong> ${threat.type.toUpperCase()}</p>
                <p><strong>Severity:</strong> <span class="severity-${threat.severity}">${threat.severity.toUpperCase()}</span></p>
                <p><strong>Country:</strong> ${threat.country}</p>
                <p><strong>Description:</strong> ${threat.description}</p>
                <p><strong>Time:</strong> ${threat.timestamp}</p>
            </div>
        `);
        
        threatMarkers.push(marker);
    });
    
    updateThreatList(filteredThreats);
}

// Filter threats based on UI controls
function filterThreats(threats) {
    const malwareChecked = document.getElementById('filter-malware').checked;
    const phishingChecked = document.getElementById('filter-phishing').checked;
    const ddosChecked = document.getElementById('filter-ddos').checked;
    const exploitChecked = document.getElementById('filter-exploit').checked;
    const severityFilter = document.getElementById('severity-filter').value;
    
    return threats.filter(threat => {
        // Type filter
        const typeAllowed = 
            (threat.type === 'malware' && malwareChecked) ||
            (threat.type === 'phishing' && phishingChecked) ||
            (threat.type === 'ddos' && ddosChecked) ||
            (threat.type === 'exploit' && exploitChecked);
        
        // Severity filter
        const severityAllowed = severityFilter === 'all' || threat.severity === severityFilter;
        
        return typeAllowed && severityAllowed;
    });
}

// Get marker size based on severity
function getMarkerSize(severity) {
    switch(severity) {
        case 'high': return 12;
        case 'medium': return 8;
        case 'low': return 5;
        default: return 6;
    }
}

// Get marker color based on severity
function getMarkerColor(severity) {
    switch(severity) {
        case 'high': return '#ff4444';
        case 'medium': return '#ffaa00';
        case 'low': return '#00aaff';
        default: return '#666';
    }
}

// Clear all markers from map
function clearMarkers() {
    threatMarkers.forEach(marker => map.removeLayer(marker));
    threatMarkers = [];
}

// Update threat list in sidebar
function updateThreatList(threats) {
    threatListEl.innerHTML = '';
    
    if (threats.length === 0) {
        threatListEl.innerHTML = '<div class="threat-item loading">No threats match filters</div>';
        return;
    }
    
    threats.slice(0, 5).forEach(threat => {
        const threatEl = document.createElement('div');
        threatEl.className = `threat-item ${threat.severity}`;
        threatEl.innerHTML = `
            <div class="threat-title">${threat.title}</div>
            <div class="threat-details">
                <span>${threat.type.toUpperCase()}</span>
                <span>${threat.country}</span>
            </div>
        `;
        threatListEl.appendChild(threatEl);
    });
}

// Update statistics
function updateStats() {
    const filteredThreats = filterThreats(mockThreats);
    const countries = [...new Set(filteredThreats.map(t => t.country))];
    const highSeverity = filteredThreats.filter(t => t.severity === 'high').length;
    
    activeThreatsEl.textContent = filteredThreats.length;
    countriesAffectedEl.textContent = countries.length;
    highSeverityEl.textContent = highSeverity;
    lastUpdatedEl.textContent = new Date().toLocaleTimeString();
    
    updateCharts(filteredThreats);
}

// Initialize charts
function initCharts() {
    const ctx1 = document.getElementById('threat-type-chart').getContext('2d');
    const ctx2 = document.getElementById('threat-timeline-chart').getContext('2d');
    
    threatTypeChart = new Chart(ctx1, {
        type: 'doughnut',
        data: {
            labels: ['Malware', 'Phishing', 'DDoS', 'Exploit'],
            datasets: [{
                data: [0, 0, 0, 0],
                backgroundColor: ['#ff4444', '#ffaa00', '#00aaff', '#00ff88'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#e0e0ff' }
                }
            }
        }
    });
    
    timelineChart = new Chart(ctx2, {
        type: 'line',
        data: {
            labels: ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00'],
            datasets: [{
                label: 'Threat Count',
                data: [0, 0, 0, 0, 0, 0],
                borderColor: '#00ff88',
                backgroundColor: 'rgba(0, 255, 136, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255,255,255,0.1)' },
                    ticks: { color: '#e0e0ff' }
                },
                x: {
                    grid: { color: 'rgba(255,255,255,0.1)' },
                    ticks: { color: '#e0e0ff' }
                }
            },
            plugins: {
                legend: {
                    labels: { color: '#e0e0ff' }
                }
            }
        }
    });
}

// Update charts with data
function updateCharts(threats) {
    // Update threat type chart
    const typeCounts = {
        malware: threats.filter(t => t.type === 'malware').length,
        phishing: threats.filter(t => t.type === 'phishing').length,
        ddos: threats.filter(t => t.type === 'ddos').length,
        exploit: threats.filter(t => t.type === 'exploit').length
    };
    
    threatTypeChart.data.datasets[0].data = [
        typeCounts.malware,
        typeCounts.phishing,
        typeCounts.ddos,
        typeCounts.exploit
    ];
    threatTypeChart.update();
    
    // Update timeline chart (mock data)
    timelineChart.data.datasets[0].data = [
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 15),
        Math.floor(Math.random() * 20),
        Math.floor(Math.random() * 25),
        Math.floor(Math.random() * 20),
        Math.floor(Math.random() * 15)
    ];
    timelineChart.update();
}

// Setup event listeners
function setupEventListeners() {
    // Filter change events
    document.querySelectorAll('input[type="checkbox"], select').forEach(el => {
        el.addEventListener('change', () => {
            loadThreatData();
            updateStats();
        });
    });
    
    // Refresh button
    refreshBtn.addEventListener('click', () => {
        refreshBtn.classList.add('pulse');
        setTimeout(() => {
            loadThreatData();
            updateStats();
            refreshBtn.classList.remove('pulse');
        }, 500);
    });
    
    // Auto-refresh every 30 seconds
    setInterval(() => {
        updateStats();
    }, 30000);
}