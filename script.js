// Sensor data from the terminal output
const sensorData = [
    {'ax': -4052, 'ay': 2600, 'az': 17092, 'gx': 1645, 'gy': 398, 'gz': -3034, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:37:04.965468+00:00'},
    {'ax': -2672, 'ay': 1420, 'az': 16724, 'gx': -224, 'gy': 2725, 'gz': 1512, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:36:59.800412+00:00'},
    {'ax': 10268, 'ay': 10248, 'az': 8128, 'gx': 2416, 'gy': 939, 'gz': 770, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:36:55.120886+00:00'},
    {'ax': -5028, 'ay': 7980, 'az': 12816, 'gx': -243, 'gy': -588, 'gz': -460, 'moisture': 0.0, 'temperature': 49.0, 'created_at': '2025-09-21T15:36:49.655981+00:00'},
    {'ax': 1996, 'ay': 9752, 'az': 12848, 'gx': -950, 'gy': 3121, 'gz': 600, 'moisture': 0.0, 'temperature': 48.6, 'created_at': '2025-09-21T15:36:44.67945+00:00'},
    {'ax': 3900, 'ay': 7192, 'az': 14972, 'gx': -1506, 'gy': -5308, 'gz': 2597, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:36:39.705736+00:00'},
    {'ax': -10596, 'ay': -1840, 'az': 12124, 'gx': -165, 'gy': 750, 'gz': -26, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:36:29.533403+00:00'},
    {'ax': -10512, 'ay': -1968, 'az': 12308, 'gx': -102, 'gy': 806, 'gz': 9, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:36:24.37773+00:00'},
    {'ax': -488, 'ay': 6704, 'az': 14900, 'gx': -369, 'gy': 672, 'gz': 15, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:36:19.406436+00:00'},
    {'ax': -1240, 'ay': -1344, 'az': 16316, 'gx': -169, 'gy': 739, 'gz': 21, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:36:14.239924+00:00'},
    {'ax': -1220, 'ay': -1392, 'az': 16464, 'gx': -154, 'gy': 744, 'gz': -62, 'moisture': 0.0, 'temperature': 48.9, 'created_at': '2025-09-21T15:36:09.27736+00:00'},
    {'ax': -1164, 'ay': -1388, 'az': 16472, 'gx': -175, 'gy': 706, 'gz': -6, 'moisture': 0.0, 'temperature': 48.5, 'created_at': '2025-09-21T15:36:04.12953+00:00'},
    {'ax': -1208, 'ay': -1360, 'az': 16320, 'gx': -157, 'gy': 775, 'gz': 11, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:35:59.360545+00:00'},
    {'ax': -1204, 'ay': -1368, 'az': 16388, 'gx': -137, 'gy': 713, 'gz': -56, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:35:53.996571+00:00'},
    {'ax': -1196, 'ay': -1396, 'az': 16392, 'gx': -159, 'gy': 714, 'gz': -39, 'moisture': 0.0, 'temperature': 48.5, 'created_at': '2025-09-21T15:35:49.035413+00:00'},
    {'ax': -1192, 'ay': -1352, 'az': 16408, 'gx': -146, 'gy': 751, 'gz': 5, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:35:43.868815+00:00'},
    {'ax': -1232, 'ay': -1416, 'az': 16428, 'gx': -113, 'gy': 781, 'gz': -7, 'moisture': 0.0, 'temperature': 48.6, 'created_at': '2025-09-21T15:35:38.892404+00:00'},
    {'ax': -1168, 'ay': -1476, 'az': 16456, 'gx': -175, 'gy': 772, 'gz': 28, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:35:33.733507+00:00'},
    {'ax': -1124, 'ay': -1380, 'az': 16380, 'gx': -180, 'gy': 749, 'gz': -33, 'moisture': 0.0, 'temperature': 48.6, 'created_at': '2025-09-21T15:35:29.05363+00:00'},
    {'ax': -1172, 'ay': -1456, 'az': 16236, 'gx': -207, 'gy': 713, 'gz': 12, 'moisture': 0.0, 'temperature': 48.4, 'created_at': '2025-09-21T15:35:23.609056+00:00'},
    {'ax': -1236, 'ay': -1152, 'az': 16132, 'gx': -66, 'gy': 714, 'gz': -49, 'moisture': 0.0, 'temperature': 48.6, 'created_at': '2025-09-21T15:35:18.641249+00:00'},
    {'ax': -1264, 'ay': -1868, 'az': 16092, 'gx': -174, 'gy': 636, 'gz': -51, 'moisture': 0.0, 'temperature': 48.6, 'created_at': '2025-09-21T15:35:13.479581+00:00'},
    {'ax': -1264, 'ay': -1476, 'az': 16532, 'gx': -69, 'gy': 686, 'gz': -43, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:35:08.803731+00:00'},
    {'ax': -1280, 'ay': -1720, 'az': 16028, 'gx': -166, 'gy': 819, 'gz': -52, 'moisture': 0.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:35:03.417729+00:00'},
    {'ax': -1060, 'ay': -1068, 'az': 16072, 'gx': -132, 'gy': 693, 'gz': -44, 'moisture': 45.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:34:58.454694+00:00'},
    {'ax': -1456, 'ay': -1508, 'az': 16200, 'gx': -127, 'gy': 732, 'gz': -22, 'moisture': 30.0, 'temperature': 48.8, 'created_at': '2025-09-21T15:34:53.298156+00:00'},
    {'ax': -1484, 'ay': -1596, 'az': 16416, 'gx': -126, 'gy': 784, 'gz': -27, 'moisture': 30.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:34:48.329121+00:00'},
    {'ax': -1496, 'ay': -1516, 'az': 16320, 'gx': -153, 'gy': 714, 'gz': -5, 'moisture': 30.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:34:43.169396+00:00'},
    {'ax': -1452, 'ay': -1504, 'az': 16356, 'gx': -146, 'gy': 729, 'gz': 7, 'moisture': 30.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:34:38.204828+00:00'},
    {'ax': -1464, 'ay': -1476, 'az': 16392, 'gx': -124, 'gy': 744, 'gz': -51, 'moisture': 30.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:34:33.050732+00:00'},
    {'ax': -1512, 'ay': -1524, 'az': 16268, 'gx': -134, 'gy': 761, 'gz': -26, 'moisture': 30.0, 'temperature': 48.6, 'created_at': '2025-09-21T15:34:28.217661+00:00'},
    {'ax': -1436, 'ay': -1544, 'az': 16312, 'gx': -151, 'gy': 734, 'gz': -18, 'moisture': 30.0, 'temperature': 48.5, 'created_at': '2025-09-21T15:34:22.923479+00:00'},
    {'ax': -1488, 'ay': -1572, 'az': 16280, 'gx': -145, 'gy': 779, 'gz': -43, 'moisture': 30.0, 'temperature': 48.5, 'created_at': '2025-09-21T15:34:17.951155+00:00'},
    {'ax': -1448, 'ay': -1544, 'az': 16340, 'gx': -124, 'gy': 754, 'gz': -46, 'moisture': 30.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:34:12.795941+00:00'},
    {'ax': -1480, 'ay': -1588, 'az': 16304, 'gx': -158, 'gy': 748, 'gz': -33, 'moisture': 30.0, 'temperature': 48.8, 'created_at': '2025-09-21T15:34:08.123416+00:00'},
    {'ax': -1488, 'ay': -1532, 'az': 16308, 'gx': -163, 'gy': 761, 'gz': -23, 'moisture': 30.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:34:02.658254+00:00'},
    {'ax': -1488, 'ay': -1548, 'az': 16356, 'gx': -151, 'gy': 722, 'gz': -18, 'moisture': 30.0, 'temperature': 48.5, 'created_at': '2025-09-21T15:33:57.687357+00:00'},
    {'ax': -1472, 'ay': -1552, 'az': 16364, 'gx': -143, 'gy': 770, 'gz': -20, 'moisture': 30.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:33:52.533362+00:00'},
    {'ax': -1512, 'ay': -1524, 'az': 16336, 'gx': -157, 'gy': 749, 'gz': 5, 'moisture': 30.0, 'temperature': 48.5, 'created_at': '2025-09-21T15:33:47.570756+00:00'},
    {'ax': -1440, 'ay': -1544, 'az': 16456, 'gx': -160, 'gy': 751, 'gz': -32, 'moisture': 30.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:33:42.416399+00:00'},
    {'ax': -1448, 'ay': -1504, 'az': 16392, 'gx': -116, 'gy': 745, 'gz': 5, 'moisture': 30.0, 'temperature': 48.8, 'created_at': '2025-09-21T15:33:37.448492+00:00'},
    {'ax': -1440, 'ay': -1492, 'az': 16348, 'gx': -159, 'gy': 740, 'gz': 11, 'moisture': 30.0, 'temperature': 48.5, 'created_at': '2025-09-21T15:33:32.267852+00:00'},
    {'ax': -1456, 'ay': -1524, 'az': 16368, 'gx': -141, 'gy': 739, 'gz': -25, 'moisture': 30.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:33:27.304789+00:00'},
    {'ax': -1416, 'ay': -1524, 'az': 16256, 'gx': -103, 'gy': 709, 'gz': -30, 'moisture': 30.0, 'temperature': 48.6, 'created_at': '2025-09-21T15:33:22.459353+00:00'},
    {'ax': -1476, 'ay': -1648, 'az': 16516, 'gx': -131, 'gy': 754, 'gz': -3, 'moisture': 30.0, 'temperature': 48.4, 'created_at': '2025-09-21T15:33:17.076582+00:00'},
    {'ax': -1416, 'ay': -1552, 'az': 16348, 'gx': -173, 'gy': 777, 'gz': -21, 'moisture': 30.0, 'temperature': 48.5, 'created_at': '2025-09-21T15:33:12.291315+00:00'},
    {'ax': -1484, 'ay': -1500, 'az': 16360, 'gx': -160, 'gy': 743, 'gz': -43, 'moisture': 30.0, 'temperature': 48.6, 'created_at': '2025-09-21T15:33:06.907811+00:00'},
    {'ax': -1484, 'ay': -1552, 'az': 16396, 'gx': -150, 'gy': 718, 'gz': -30, 'moisture': 30.0, 'temperature': 48.6, 'created_at': '2025-09-21T15:33:01.943177+00:00'},
    {'ax': -1504, 'ay': -1484, 'az': 16416, 'gx': -133, 'gy': 770, 'gz': -23, 'moisture': 30.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:32:56.787414+00:00'},
    {'ax': -1400, 'ay': -1544, 'az': 16268, 'gx': -149, 'gy': 743, 'gz': -33, 'moisture': 30.0, 'temperature': 48.7, 'created_at': '2025-09-21T15:32:51.923598+00:00'}
];

// Process sensor data
function processSensorData() {
    return sensorData.map(entry => {
        const timestamp = new Date(entry.created_at);
        const timeOnly = timestamp.toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
        
        // Calculate tilt from accelerometer data
        const tilt = Math.atan2(entry.ay, Math.sqrt(entry.ax * entry.ax + entry.az * entry.az)) * (180 / Math.PI);
        
        // Calculate vibration from gyroscope data
        const vibration = Math.sqrt(entry.gx * entry.gx + entry.gy * entry.gy + entry.gz * entry.gz);
        
        return {
            ...entry,
            timestamp: timestamp,
            timeOnly: timeOnly,
            tilt: Math.abs(tilt),
            vibration: vibration
        };
    });
}

// Initialize dashboard
function initDashboard() {
    const processedData = processSensorData();
    const latestData = processedData[0];
    
    // Update metrics
    updateMetrics(latestData);
    
    // Update alerts
    updateAlerts(latestData);
    
    // Initialize map
    initMap(latestData);
    
    // Initialize charts
    initCharts(processedData);
    
    // Update table
    updateTable(processedData);
}

// Update metrics display
function updateMetrics(data) {
    document.getElementById('moisture-value').textContent = `${data.moisture.toFixed(1)}%`;
    document.getElementById('temp-value').textContent = `${data.temperature.toFixed(1)}°C`;
    document.getElementById('tilt-value').textContent = `${data.tilt.toFixed(1)}°`;
    document.getElementById('vibration-value').textContent = `${data.vibration.toFixed(1)}g`;
    
    // Update status indicators
    const moistureStatus = document.getElementById('moisture-status');
    const tiltStatus = document.getElementById('tilt-status');
    const vibrationStatus = document.getElementById('vibration-status');
    
    moistureStatus.textContent = data.moisture < 50 ? 'Normal' : 'High';
    moistureStatus.className = data.moisture < 50 ? 'metric-status' : 'metric-status warning';
    
    tiltStatus.textContent = data.tilt < 7 ? 'Normal' : 'High';
    tiltStatus.className = data.tilt < 7 ? 'metric-status' : 'metric-status warning';
    
    vibrationStatus.textContent = data.vibration < 1200 ? 'Normal' : 'High';
    vibrationStatus.className = data.vibration < 1200 ? 'metric-status' : 'metric-status warning';
}

// Update alert panels
function updateAlerts(data) {
    const realTimeAlert = document.getElementById('real-time-alert');
    const predictionAlert = document.getElementById('prediction-alert');
    
    // Real-time alert logic
    let riskLevel, riskDesc, alertClass, icon;
    
    if (data.moisture > 80 && data.tilt > 15) {
        riskLevel = 'CRITICAL';
        riskDesc = 'High moisture + tilt detected';
        alertClass = 'critical';
        icon = '🚨';
    } else if (data.moisture > 70 || data.tilt > 10) {
        riskLevel = 'WARNING';
        riskDesc = 'Elevated sensor readings';
        alertClass = 'warning';
        icon = '⚠️';
    } else if (data.vibration > 1000) {
        riskLevel = 'WARNING';
        riskDesc = 'High vibration detected';
        alertClass = 'warning';
        icon = '⚠️';
    } else {
        riskLevel = 'NORMAL';
        riskDesc = 'All sensors within safe range';
        alertClass = '';
        icon = '✅';
    }
    
    realTimeAlert.className = `alert-panel ${alertClass}`;
    realTimeAlert.innerHTML = `
        <div class="alert-icon">${icon}</div>
        <h2>${riskLevel}</h2>
        <p>${riskDesc}</p>
    `;
    
    // Prediction alert (simulated)
    predictionAlert.innerHTML = `
        <div class="alert-icon">✅</div>
        <h4>No rainfall alerts</h4>
        <p>Next 5 days clear</p>
    `;
}

// Initialize map
function initMap(data) {
    const map = L.map('map').setView([19.198088, 72.827102], 15);
    
    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Add marker
    const marker = L.marker([19.198088, 72.827102]).addTo(map);
    
    const popupContent = `
        <div style="font-family: Arial, sans-serif; width: 200px;">
            <h3 style="color: #2a5298; margin: 0 0 10px 0;">🌄 TerraShield Node</h3>
            <p style="margin: 5px 0;"><strong>📍 Location:</strong> 19.198088, 72.827102</p>
            <p style="margin: 5px 0;"><strong>💧 Moisture:</strong> ${data.moisture.toFixed(1)}%</p>
            <p style="margin: 5px 0;"><strong>🌡️ Temperature:</strong> ${data.temperature.toFixed(1)}°C</p>
            <p style="margin: 5px 0;"><strong>📐 Tilt:</strong> ${data.tilt.toFixed(1)}°</p>
            <p style="margin: 5px 0;"><strong>📳 Vibration:</strong> ${data.vibration.toFixed(1)}g</p>
        </div>
    `;
    
    marker.bindPopup(popupContent);
}

// Initialize charts
function initCharts(data) {
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                display: true,
                title: {
                    display: true,
                    text: 'Time'
                }
            },
            y: {
                display: true,
                title: {
                    display: true
                }
            }
        }
    };
    
    // Moisture chart
    const moistureCtx = document.getElementById('moisture-chart').getContext('2d');
    new Chart(moistureCtx, {
        type: 'line',
        data: {
            labels: data.map(d => d.timeOnly),
            datasets: [{
                label: 'Moisture (%)',
                data: data.map(d => d.moisture),
                borderColor: '#1f77b4',
                backgroundColor: 'rgba(31, 119, 180, 0.1)',
                tension: 0.1
            }]
        },
        options: {
            ...chartOptions,
            scales: {
                ...chartOptions.scales,
                y: {
                    ...chartOptions.scales.y,
                    title: {
                        display: true,
                        text: 'Moisture (%)'
                    }
                }
            }
        }
    });
    
    // Temperature chart
    const tempCtx = document.getElementById('temperature-chart').getContext('2d');
    new Chart(tempCtx, {
        type: 'line',
        data: {
            labels: data.map(d => d.timeOnly),
            datasets: [{
                label: 'Temperature (°C)',
                data: data.map(d => d.temperature),
                borderColor: '#ff7f0e',
                backgroundColor: 'rgba(255, 127, 14, 0.1)',
                tension: 0.1
            }]
        },
        options: {
            ...chartOptions,
            scales: {
                ...chartOptions.scales,
                y: {
                    ...chartOptions.scales.y,
                    title: {
                        display: true,
                        text: 'Temperature (°C)'
                    }
                }
            }
        }
    });
    
    // Tilt chart
    const tiltCtx = document.getElementById('tilt-chart').getContext('2d');
    new Chart(tiltCtx, {
        type: 'line',
        data: {
            labels: data.map(d => d.timeOnly),
            datasets: [{
                label: 'Tilt (degrees)',
                data: data.map(d => d.tilt),
                borderColor: '#2ca02c',
                backgroundColor: 'rgba(44, 160, 44, 0.1)',
                tension: 0.1
            }]
        },
        options: {
            ...chartOptions,
            scales: {
                ...chartOptions.scales,
                y: {
                    ...chartOptions.scales.y,
                    title: {
                        display: true,
                        text: 'Tilt (degrees)'
                    }
                }
            }
        }
    });
    
    // Vibration chart
    const vibrationCtx = document.getElementById('vibration-chart').getContext('2d');
    new Chart(vibrationCtx, {
        type: 'line',
        data: {
            labels: data.map(d => d.timeOnly),
            datasets: [{
                label: 'Vibration (g)',
                data: data.map(d => d.vibration),
                borderColor: '#d62728',
                backgroundColor: 'rgba(214, 39, 40, 0.1)',
                tension: 0.1
            }]
        },
        options: {
            ...chartOptions,
            scales: {
                ...chartOptions.scales,
                y: {
                    ...chartOptions.scales.y,
                    title: {
                        display: true,
                        text: 'Vibration (g)'
                    }
                }
            }
        }
    });
}

// Update data table
function updateTable(data) {
    const tbody = document.getElementById('sensor-table-body');
    tbody.innerHTML = '';
    
    // Show last 20 entries
    const recentData = data.slice(0, 20);
    
    recentData.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${entry.timeOnly}</td>
            <td>${entry.moisture.toFixed(1)}</td>
            <td>${entry.temperature.toFixed(1)}</td>
            <td>${entry.tilt.toFixed(1)}</td>
            <td>${entry.vibration.toFixed(1)}</td>
        `;
        tbody.appendChild(row);
    });
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', initDashboard);
