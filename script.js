let allThreats = [];
let filteredThreats = [];
let categoryChart, severityChart, timelineChart;

async function loadThreatData() {
    try {
        const response = await fetch('data.json');
        const data = await response.json();
        allThreats = data.threats;
        filteredThreats = [...allThreats];
        initializeDashboard();
    } catch (error) {
        console.error('Error loading threat data:', error);
        document.querySelector('.container').innerHTML = '<h2 style="text-align:center;color:#ff0055;padding:50px;">Error loading threat data. Please ensure data.json is present.</h2>';
    }
}

function initializeDashboard() {
    updateStats();
    updateAIInsights();
    initializeCharts();
    renderThreatTable();
    setupEventListeners();
}

function updateStats() {
    const total = filteredThreats.length;
    const critical = filteredThreats.filter(t => t.severity === 'Critical').length;
    const high = filteredThreats.filter(t => t.severity === 'High').length;
    const medium = filteredThreats.filter(t => t.severity === 'Medium').length;

    document.getElementById('totalThreats').textContent = total;
    document.getElementById('criticalThreats').textContent = critical;
    document.getElementById('highThreats').textContent = high;
    document.getElementById('mediumThreats').textContent = medium;
}

function updateAIInsights() {
    const categoryCounts = {};
    const regionCounts = {};
    let criticalCount = 0;

    filteredThreats.forEach(threat => {
        categoryCounts[threat.category] = (categoryCounts[threat.category] || 0) + 1;
        regionCounts[threat.region] = (regionCounts[threat.region] || 0) + 1;
        if (threat.severity === 'Critical') criticalCount++;
    });

    const mostActiveCategory = Object.keys(categoryCounts).reduce((a, b) =>
        categoryCounts[a] > categoryCounts[b] ? a : b, '');

    const mostAffectedRegion = Object.keys(regionCounts).reduce((a, b) =>
        regionCounts[a] > regionCounts[b] ? a : b, '');

    let riskLevel = 'Low';
    const criticalPercentage = (criticalCount / filteredThreats.length) * 100;
    if (criticalPercentage >= 30) riskLevel = 'Critical';
    else if (criticalPercentage >= 15) riskLevel = 'High';
    else if (criticalPercentage >= 5) riskLevel = 'Medium';

    document.getElementById('mostActiveThreat').textContent = mostActiveCategory || 'N/A';
    document.getElementById('mostAffectedRegion').textContent = mostAffectedRegion || 'N/A';
    document.getElementById('riskLevel').textContent = riskLevel;
}

function initializeCharts() {
    createCategoryChart();
    createSeverityChart();
    createTimelineChart();
}

function createCategoryChart() {
    const ctx = document.getElementById('categoryChart').getContext('2d');

    const categoryCounts = {};
    filteredThreats.forEach(threat => {
        categoryCounts[threat.category] = (categoryCounts[threat.category] || 0) + 1;
    });

    if (categoryChart) {
        categoryChart.destroy();
    }

    categoryChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(categoryCounts),
            datasets: [{
                label: 'Number of Threats',
                data: Object.values(categoryCounts),
                backgroundColor: [
                    'rgba(255, 0, 85, 0.7)',
                    'rgba(255, 136, 0, 0.7)',
                    'rgba(255, 204, 0, 0.7)',
                    'rgba(0, 255, 136, 0.7)',
                    'rgba(0, 212, 255, 0.7)'
                ],
                borderColor: [
                    '#ff0055',
                    '#ff8800',
                    '#ffcc00',
                    '#00ff88',
                    '#00d4ff'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#8b92b0',
                        stepSize: 1
                    },
                    grid: {
                        color: 'rgba(42, 52, 86, 0.5)'
                    }
                },
                x: {
                    ticks: {
                        color: '#8b92b0'
                    },
                    grid: {
                        color: 'rgba(42, 52, 86, 0.5)'
                    }
                }
            }
        }
    });
}

function createSeverityChart() {
    const ctx = document.getElementById('severityChart').getContext('2d');

    const severityCounts = {
        'Critical': 0,
        'High': 0,
        'Medium': 0,
        'Low': 0
    };

    filteredThreats.forEach(threat => {
        severityCounts[threat.severity]++;
    });

    if (severityChart) {
        severityChart.destroy();
    }

    severityChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: Object.keys(severityCounts),
            datasets: [{
                data: Object.values(severityCounts),
                backgroundColor: [
                    'rgba(255, 0, 85, 0.7)',
                    'rgba(255, 136, 0, 0.7)',
                    'rgba(255, 204, 0, 0.7)',
                    'rgba(0, 255, 136, 0.7)'
                ],
                borderColor: [
                    '#ff0055',
                    '#ff8800',
                    '#ffcc00',
                    '#00ff88'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#8b92b0',
                        padding: 15
                    }
                }
            }
        }
    });
}

function createTimelineChart() {
    const ctx = document.getElementById('timelineChart').getContext('2d');

    const dateMap = {};
    filteredThreats.forEach(threat => {
        dateMap[threat.date] = (dateMap[threat.date] || 0) + 1;
    });

    const sortedDates = Object.keys(dateMap).sort();
    const counts = sortedDates.map(date => dateMap[date]);

    if (timelineChart) {
        timelineChart.destroy();
    }

    timelineChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: sortedDates,
            datasets: [{
                label: 'Threats Detected',
                data: counts,
                borderColor: '#00d4ff',
                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                tension: 0.4,
                fill: true,
                borderWidth: 2,
                pointBackgroundColor: '#00d4ff',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: '#8b92b0'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#8b92b0',
                        stepSize: 1
                    },
                    grid: {
                        color: 'rgba(42, 52, 86, 0.5)'
                    }
                },
                x: {
                    ticks: {
                        color: '#8b92b0',
                        maxRotation: 45,
                        minRotation: 45
                    },
                    grid: {
                        color: 'rgba(42, 52, 86, 0.5)'
                    }
                }
            }
        }
    });
}

function renderThreatTable() {
    const tbody = document.getElementById('threatTableBody');
    tbody.innerHTML = '';

    if (filteredThreats.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:30px;color:#8b92b0;">No threats found matching your filters.</td></tr>';
        return;
    }

    filteredThreats.forEach(threat => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${threat.date}</td>
            <td>${threat.title}</td>
            <td><span class="badge ${threat.category.replace(' ', '.')}">${threat.category}</span></td>
            <td><span class="badge ${threat.severity}">${threat.severity}</span></td>
            <td>${threat.region}</td>
            <td><button class="btn-view" onclick="showThreatDetails(${threat.id})">View</button></td>
        `;
        tbody.appendChild(row);
    });
}

function showThreatDetails(threatId) {
    const threat = allThreats.find(t => t.id === threatId);
    if (!threat) return;

    document.getElementById('modalTitle').textContent = threat.title;
    document.getElementById('modalCategory').textContent = threat.category;
    document.getElementById('modalCategory').className = 'badge ' + threat.category.replace(' ', '.');
    document.getElementById('modalSeverity').textContent = threat.severity;
    document.getElementById('modalSeverity').className = 'badge ' + threat.severity;
    document.getElementById('modalRegion').textContent = threat.region;
    document.getElementById('modalDate').textContent = threat.date;
    document.getElementById('modalDescription').textContent = threat.description;

    document.getElementById('threatModal').style.display = 'block';
}

function setupEventListeners() {
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('categoryFilter').addEventListener('change', applyFilters);
    document.getElementById('severityFilter').addEventListener('change', applyFilters);
    document.getElementById('regionFilter').addEventListener('change', applyFilters);
    document.getElementById('resetFilters').addEventListener('click', resetFilters);

    const modal = document.getElementById('threatModal');
    const closeBtn = document.querySelector('.close');

    closeBtn.onclick = function() {
        modal.style.display = 'none';
    };

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
}

function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const severityFilter = document.getElementById('severityFilter').value;
    const regionFilter = document.getElementById('regionFilter').value;

    filteredThreats = allThreats.filter(threat => {
        const matchesSearch = threat.title.toLowerCase().includes(searchTerm) ||
                            threat.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || threat.category === categoryFilter;
        const matchesSeverity = !severityFilter || threat.severity === severityFilter;
        const matchesRegion = !regionFilter || threat.region === regionFilter;

        return matchesSearch && matchesCategory && matchesSeverity && matchesRegion;
    });

    updateStats();
    updateAIInsights();
    updateCharts();
    renderThreatTable();
}

function updateCharts() {
    createCategoryChart();
    createSeverityChart();
    createTimelineChart();
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('severityFilter').value = '';
    document.getElementById('regionFilter').value = '';
    filteredThreats = [...allThreats];
    updateStats();
    updateAIInsights();
    updateCharts();
    renderThreatTable();
}

window.showThreatDetails = showThreatDetails;

document.addEventListener('DOMContentLoaded', loadThreatData);
