// ===== NETLIFY INTEGRATION SCRIPT =====
// Tambahkan script ini ke semua halaman HTML (index.html, kontrol.html, report.html)

// Konfigurasi untuk ESP32 dan Netlify
const NETLIFY_CONFIG = {
    ESP32_IP: null, // Akan dideteksi otomatis
    WOKWI_URL: 'https://wokwi.com', // URL Wokwi simulator
    UPDATE_INTERVAL: 3000, // 3 detik
    RETRY_ATTEMPTS: 3,
    TIMEOUT: 5000
};

// State management untuk data real-time
let currentESP32Data = null;
let connectionStatus = {
    esp32: false,
    lastUpdate: null,
    retryCount: 0
};

// ===== DETEKSI ESP32 & KONEKSI =====
async function detectESP32() {
    console.log('🔍 Detecting ESP32 connection...');
    
    // Daftar IP yang mungkin untuk ESP32 Wokwi
    const possibleIPs = [
        'localhost:8180', // Default Wokwi port
        '127.0.0.1:8180',
        '192.168.1.100', // Common local IP
        'https://fascinating-cupcake-625880.netlify.app' // Fallback ke Netlify
    ];
    
    for (let ip of possibleIPs) {
        try {
            const response = await fetch(`http://${ip}/api/sensor-data`, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                timeout: 2000
            });
            
            if (response.ok) {
                const data = await response.json();
                if (data.temperature !== undefined) {
                    NETLIFY_CONFIG.ESP32_IP = ip;
                    connectionStatus.esp32 = true;
                    console.log(`✅ ESP32 detected at: ${ip}`);
                    return ip;
                }
            }
        } catch (error) {
            console.log(`❌ Failed to connect to ${ip}`);
        }
    }
    
    console.log('⚠️ ESP32 not detected, using demo mode');
    return null;
}

// ===== FETCH DATA DARI ESP32 =====
async function fetchESP32Data() {
    if (!NETLIFY_CONFIG.ESP32_IP) {
        return generateDemoData();
    }
    
    try {
        const [sensorResponse, statusResponse, qualityResponse, statsResponse] = await Promise.allSettled([
            fetch(`http://${NETLIFY_CONFIG.ESP32_IP}/api/sensor-data`),
            fetch(`http://${NETLIFY_CONFIG.ESP32_IP}/api/device-status`),
            fetch(`http://${NETLIFY_CONFIG.ESP32_IP}/api/water-quality`),
            fetch(`http://${NETLIFY_CONFIG.ESP32_IP}/api/statistics`)
        ]);
        
        const data = {};
        
        if (sensorResponse.status === 'fulfilled') {
            data.sensors = await sensorResponse.value.json();
        }
        
        if (statusResponse.status === 'fulfilled') {
            data.status = await statusResponse.value.json();
        }
        
        if (qualityResponse.status === 'fulfilled') {
            data.quality = await qualityResponse.value.json();
        }
        
        if (statsResponse.status === 'fulfilled') {
            data.statistics = await statsResponse.value.json();
        }
        
        connectionStatus.esp32 = true;
        connectionStatus.lastUpdate = new Date();
        connectionStatus.retryCount = 0;
        
        currentESP32Data = data;
        return data;
        
    } catch (error) {
        console.error('❌ Error fetching ESP32 data:', error);
        connectionStatus.esp32 = false;
        connectionStatus.retryCount++;
        
        if (connectionStatus.retryCount >= NETLIFY_CONFIG.RETRY_ATTEMPTS) {
            console.log('🔄 Attempting to re-detect ESP32...');
            await detectESP32();
        }
        
        return generateDemoData();
    }
}

// ===== KIRIM PERINTAH KE ESP32 =====
async function sendCommandToESP32(command) {
    if (!NETLIFY_CONFIG.ESP32_IP) {
        console.log('Demo mode: Command would be sent to ESP32:', command);
        return { success: true, demo: true };
    }
    
    try {
        let endpoint = '/api/actuator-control';
        let method = 'POST';
        let body = null;
        
        if (command.type === 'device_control') {
            body = JSON.stringify({
                device: command.device,
                state: command.state
            });
        } else if (command.type === 'emergency_stop') {
            endpoint = '/api/emergency-stop';
            body = JSON.stringify({ command: 'emergency_stop' });
        } else if (command.type === 'reset_all') {
            endpoint = '/api/reset-all';
            body = JSON.stringify({ command: 'reset_all' });
        }
        
        const response = await fetch(`http://${NETLIFY_CONFIG.ESP32_IP}${endpoint}`, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: body
        });
        
        const result = await response.json();
        
        if (response.ok) {
            console.log('✅ Command sent to ESP32 successfully:', command);
            // Refresh data setelah perintah berhasil
            setTimeout(fetchESP32Data, 500);
            return result;
        } else {
            throw new Error(result.error || 'Unknown error');
        }
        
    } catch (error) {
        console.error('❌ Error sending command to ESP32:', error);
        throw error;
    }
}

// ===== UPDATE UI DENGAN DATA ESP32 =====
function updateDashboardWithESP32Data(data) {
    if (!data) return;
    
    // Update sensor values
    if (data.sensors) {
        updateElement('tempValue', data.sensors.temperature?.toFixed(1) || '--');
        updateElement('phValue', data.sensors.ph?.toFixed(1) || '--');
        updateElement('turbidityValue', data.sensors.turbidity?.toFixed(1) || '--');
        updateElement('heightValue', data.sensors.waterLevel?.toFixed(1) || '--');
        
        // Update progress bars
        updateProgressBar('tempProgress', data.sensors.temperature, 100);
        updateProgressBar('phProgress', data.sensors.ph, 14);
        updateProgressBar('turbidityProgress', data.sensors.turbidity, 100);
        updateProgressBar('heightProgress', data.sensors.waterLevel, 100);
        
        // Update rain status
        updateRainStatus(data.sensors.isRaining);
    }
    
    // Update system status
    if (data.status) {
        updateSystemStatus(data.status);
        updateActuatorStates(data.status.actuators);
    }
    
    // Update water quality
    if (data.quality) {
        updateWaterQuality(data.quality);
    }
    
    // Update statistics
    if (data.statistics) {
        updateStatistics(data.statistics);
    }
    
    // Update connection indicators
    updateConnectionStatus();
}

function updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function updateProgressBar(id, value, maxValue) {
    const progressBar = document.getElementById(id);
    if (progressBar) {
        const percentage = Math.min((value / maxValue) * 100, 100);
        progressBar.style.width = percentage + '%';
    }
}

function updateRainStatus(isRaining) {
    const rainStatus = document.getElementById('rainStatus');
    const weatherIcon = document.getElementById('weatherIcon');
    
    if (rainStatus) {
        rainStatus.textContent = isRaining ? 'SEDANG HUJAN' : 'TIDAK HUJAN';
        rainStatus.className = isRaining ? 'rain-status rain-yes' : 'rain-status rain-no';
    }
    
    if (weatherIcon) {
        weatherIcon.innerHTML = isRaining ? 
            '<i class="fas fa-cloud-rain rainy"></i>' : 
            '<i class="fas fa-sun sunny"></i>';
    }
}

function updateSystemStatus(status) {
    const systemLed = document.getElementById('systemLed');
    const systemStatus = document.getElementById('systemStatus');
    const connectionStatus = document.getElementById('connectionStatus');
    const dbStatus = document.getElementById('dbStatus');
    
    if (systemLed) {
        systemLed.className = status.systemActive ? 'led-indicator led-active' : 'led-indicator led-inactive';
    }
    
    if (systemStatus) {
        systemStatus.textContent = status.systemActive ? 'Sistem Aktif' : 'Sistem Error';
    }
    
    if (connectionStatus) {
        connectionStatus.textContent = status.connectionStatus ? 'Terhubung' : 'Terputus';
    }
    
    if (dbStatus) {
        dbStatus.textContent = status.dbStatus || 'Normal';
    }
}

function updateActuatorStates(actuators) {
    if (!actuators) return;
    
    Object.keys(actuators).forEach(device => {
        const toggle = document.getElementById(device + 'Toggle');
        const button = document.getElementById(device + 'Btn');
        const status = document.getElementById(device + 'Status');
        const led = document.getElementById(device + 'Led');
        const indicator = document.getElementById(device + 'Indicator');
        
        const isActive = actuators[device];
        
        if (toggle) {
            toggle.classList.toggle('active', isActive);
        }
        
        if (button) {
            button.classList.toggle('off', !isActive);
        }
        
        if (status) {
            status.textContent = isActive ? (device === 'buzzer' ? 'AKTIF' : 'ON') : (device === 'buzzer' ? 'NON-AKTIF' : 'OFF');
        }
        
        if (led) {
            led.classList.toggle('status-on', isActive);
            led.classList.toggle('status-off', !isActive);
        }
        
        if (indicator) {
            indicator.classList.toggle('led-off', !isActive);
        }
    });
}

function updateWaterQuality(quality) {
    const qualityScore = document.getElementById('qualityScore');
    const qualityStatus = document.querySelector('.quality-status');
    const usageIndicators = document.getElementById('usageIndicators');
    
    if (qualityScore) {
        qualityScore.textContent = Math.round(quality.overallScore) + '%';
    }
    
    if (qualityStatus) {
        qualityStatus.className = 'quality-status quality-' + quality.overallStatus;
        
        const qualityTexts = {
            excellent: 'SANGAT BAIK',
            good: 'BAIK',
            fair: 'CUKUP',
            poor: 'BURUK'
        };
        qualityStatus.textContent = qualityTexts[quality.overallStatus] || 'TIDAK DIKETAHUI';
    }
    
    if (usageIndicators && quality.usages) {
        const usageItems = [
            { key: 'drinking', icon: 'fas fa-glass-water', label: 'Minum' },
            { key: 'bathing', icon: 'fas fa-shower', label: 'Mandi' },
            { key: 'washing', icon: 'fas fa-tshirt', label: 'Mencuci' },
            { key: 'cooking', icon: 'fas fa-utensils', label: 'Masak' }
        ];
        
        usageIndicators.innerHTML = usageItems.map(item => {
            const status = quality.usages[item.key] || 'unknown';
            return `
                <div class="usage-item usage-${status}">
                    <i class="${item.icon}"></i>
                    <span>${item.label}</span>
                </div>
            `;
        }).join('');
    }
}

function updateStatistics(stats) {
    updateElement('avgTemp', (stats.avgTemp?.toFixed(1) || '--') + '°C');
    updateElement('maxTemp', (stats.maxTemp?.toFixed(1) || '--') + '°C');
    updateElement('avgPh', stats.avgPh?.toFixed(1) || '--');
    updateElement('rainDuration', stats.rainDuration || '--');
    updateElement('dataCount', stats.dataCount?.toLocaleString() || '--');
    updateElement('lastUpdate', stats.lastUpdate || new Date().toLocaleTimeString('id-ID'));
}

function updateConnectionStatus() {
    // Update connection indicators di UI
    const indicators = document.querySelectorAll('.connection-indicator');
    indicators.forEach(indicator => {
        if (connectionStatus.esp32) {
            indicator.classList.add('connected');
            indicator.classList.remove('disconnected');
        } else {
            indicator.classList.add('disconnected');
            indicator.classList.remove('connected');
        }
    });
    
    // Show connection status in console
    if (connectionStatus.esp32) {
        console.log(`🟢 ESP32 Connected - Last update: ${connectionStatus.lastUpdate?.toLocaleTimeString()}`);
    } else {
        console.log(`🔴 ESP32 Disconnected - Retry count: ${connectionStatus.retryCount}`);
    }
}

// ===== GENERATE DEMO DATA =====
function generateDemoData() {
    const now = Date.now();
    const hour = new Date().getHours();
    
    return {
        sensors: {
            temperature: 25 + Math.sin(hour * Math.PI / 12) * 8 + (Math.random() - 0.5) * 4,
            ph: 6.5 + (Math.random() - 0.5) * 1.5,
            turbidity: Math.random() * 50 + 10,
            waterLevel: Math.random() * 80 + 15,
            isRaining: Math.random() < (hour >= 14 && hour <= 20 ? 0.4 : 0.1),
            timestamp: now
        },
        status: {
            systemActive: true,
            connectionStatus: false, // Demo mode
            dbStatus: 'Demo Mode',
            mode: {
                isManual: true,
                alarmEnabled: true,
                autoCirculation: false
            },
            actuators: {
                valve: Math.random() < 0.3,
                faucet: Math.random() < 0.2,
                pump: Math.random() < 0.4,
                uvSterilizer: Math.random() < 0.5,
                carbonFilter: Math.random() < 0.6,
                buzzer: false
            }
        },
        quality: {
            overallScore: Math.floor(Math.random() * 40) + 60, // 60-100
            overallStatus: ['good', 'excellent'][Math.floor(Math.random() * 2)],
            usages: {
                drinking: 'safe',
                bathing: 'safe',
                washing: 'safe',
                cooking: 'safe'
            }
        },
        statistics: {
            avgTemp: 26.8,
            maxTemp: 32.4,
            avgPh: 7.1,
            rainDuration: Math.floor(Math.random() * 120),
            dataCount: Math.floor(Math.random() * 1000) + 500,
            lastUpdate: new Date().toLocaleTimeString('id-ID')
        }
    };
}

// ===== DEVICE CONTROL FUNCTIONS =====
async function toggleDevice(device) {
    const currentState = currentESP32Data?.status?.actuators?.[device] || false;
    const newState = !currentState;
    
    try {
        showNotification(`Mengubah ${getDeviceName(device)}...`, 'info');
        
        await sendCommandToESP32({
            type: 'device_control',
            device: device,
            state: newState
        });
        
        showNotification(`${getDeviceName(device)} berhasil ${newState ? 'diaktifkan' : 'dimatikan'}`, 'success');
    } catch (error) {
        showNotification(`Gagal mengubah ${getDeviceName(device)}: ${error.message}`, 'error');
    }
}

async function emergencyStop() {
    if (confirm('Apakah Anda yakin ingin melakukan EMERGENCY STOP?')) {
        try {
            await sendCommandToESP32({ type: 'emergency_stop' });
            showNotification('EMERGENCY STOP berhasil dijalankan!', 'error');
        } catch (error) {
            showNotification('Gagal menjalankan Emergency Stop!', 'error');
        }
    }
}

async function resetAll() {
    if (confirm('Apakah Anda yakin ingin mereset semua perangkat?')) {
        try {
            await sendCommandToESP32({ type: 'reset_all' });
            showNotification('Semua perangkat berhasil direset!', 'success');
        } catch (error) {
            showNotification('Gagal mereset perangkat!', 'error');
        }
    }
}

function getDeviceName(device) {
    const names = {
        valve: 'Katup Otomatis',
        faucet: 'Keran Otomatis',
        pump: 'Water Pump',
        uv: 'UV-C Sterilizer',
        filter: 'Carbon Filter',
        buzzer: 'Buzzer Alarm'
    };
    return names[device] || device;
}

function showNotification(message, type = 'success') {
    // Implementasi notifikasi (sudah ada di kode sebelumnya)
    console.log(`${type.toUpperCase()}: ${message}`);
    
    // Jika ada sistem notifikasi di halaman, gunakan itu
    if (typeof window.showAlert === 'function') {
        window.showAlert(message, type);
    }
}

// ===== INISIALISASI SISTEM =====
async function initializeNetlifyIntegration() {
    console.log('🚀 Initializing Netlify-ESP32 Integration...');
    
    // Deteksi ESP32
    await detectESP32();
    
    // Mulai polling data
    setInterval(async () => {
        const data = await fetchESP32Data();
        updateDashboardWithESP32Data(data);
    }, NETLIFY_CONFIG.UPDATE_INTERVAL);
    
    // Fetch data pertama kali
    const initialData = await fetchESP32Data();
    updateDashboardWithESP32Data(initialData);
    
    console.log('✅ Netlify-ESP32 Integration initialized!');
    console.log('📊 Data akan diupdate setiap 3 detik');
    console.log('🎛️ Kontrol real-time tersedia untuk ESP32');
}

// ===== AUTO-START =====
// Jalankan otomatis ketika halaman dimuat
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        // Tunggu sebentar agar sistem lain siap
        setTimeout(initializeNetlifyIntegration, 1000);
    });
    
    // Juga jalankan jika sudah ada window.onload
    window.addEventListener('load', () => {
        if (!window.netlifyIntegrationStarted) {
            window.netlifyIntegrationStarted = true;
            setTimeout(initializeNetlifyIntegration, 1500);
        }
    });
}

// Export functions untuk penggunaan global
if (typeof window !== 'undefined') {
    window.NetlifyESP32 = {
        toggleDevice,
        emergencyStop,
        resetAll,
        fetchESP32Data,
        sendCommandToESP32,
        detectESP32,
        updateDashboardWithESP32Data,
        connectionStatus,
        NETLIFY_CONFIG
    };
}