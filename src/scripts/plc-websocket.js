// src/scripts/plc-websocket.js
// WebSocket client để kết nối với PLC server real-time

class PLCWebSocketClient {
    constructor() {
        this.ws = null;
        this.reconnectInterval = 5000; // 5 giây
        this.maxReconnectAttempts = 10;
        this.reconnectAttempts = 0;
        this.isConnected = false;
        this.lastData = null;
        this.connectionStatusElement = null;
        this.lastDebugInfo = null;
        
        // Trạng thái cắm sạc: 0 = chưa cắm, 1 = đã cắm
        this.chargingStatus = {
            khungA: 0, // Thanh ghi 0 - AC
            khungB: 0  // Thanh ghi 1 - DC
        };
    }
    
    connect() {
        try {
            console.log('Connecting to PLC WebSocket...');
            this.ws = new WebSocket('ws://localhost:8765');
            
            this.ws.onopen = () => {
                console.log('✅ Connected to PLC WebSocket');
                this.isConnected = true;
                this.reconnectAttempts = 0;
                this.onConnected();
            };
            
            this.ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    this.lastData = data;
                    this.onDataReceived(data);
                } catch (error) {
                    console.error('Error parsing PLC data:', error);
                }
            };
            
            this.ws.onclose = () => {
                console.log('❌ PLC WebSocket disconnected');
                this.isConnected = false;
                this.onDisconnected();
                this.attemptReconnect();
            };
            
            this.ws.onerror = (error) => {
                console.error('PLC WebSocket error:', error);
                this.updateConnectionStatus(false, 'Connection Error');
            };
            
        } catch (error) {
            console.error('Failed to connect to PLC WebSocket:', error);
            this.attemptReconnect();
        }
    }
    
    attemptReconnect() {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            console.log(`🔄 Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
            this.updateConnectionStatus(false, `Reconnecting... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
            setTimeout(() => this.connect(), this.reconnectInterval);
        } else {
            console.error('❌ Max reconnection attempts reached');
            this.updateConnectionStatus(false, 'Connection Failed');
        }
    }
    
    onConnected() {
        // Cập nhật UI khi kết nối thành công
        this.updateConnectionStatus(true, 'PLC Connected');
        
        // Khởi tạo giá trị mặc định cho tất cả các element
        this.initializeDefaultValues();
        
        // Gửi lệnh lấy trạng thái hiện tại
        this.sendCommand({ command: 'get_status' });
        
        // Đăng ký đọc thanh ghi 0 và 1 (trạng thái cắm sạc)
        this.sendCommand({ 
            command: 'subscribe_registers', 
            registers: [0, 1] 
        });
        
        // Đăng ký đọc thanh ghi thông số (2-8) - chỉ AC và DC cần thiết
        this.sendCommand({ 
            command: 'subscribe_registers', 
            registers: [2, 3, 4, 5, 6, 7, 8] 
        });
    }
    
    onDisconnected() {
        // Cập nhật UI khi mất kết nối
        this.updateConnectionStatus(false, 'PLC Disconnected');
    }
    
    // Khởi tạo giá trị mặc định cho tất cả các element
    initializeDefaultValues() {
        console.log('🔄 Initializing default values for all elements');
        
        // Danh sách các element cần khởi tạo
        const elementsToInit = [
            'power-ac', 'energy-ac', 'kwh-ac',
            'voltage', 'current', 'power', 'energy', 'battery-percent', 'kwh-dc'
        ];
        
        // Khởi tạo tất cả các element với giá trị 0
        elementsToInit.forEach(elementId => {
            this.updateValue(elementId, 0);
        });
        
        console.log('✅ Default values initialized');
    }
    
    onDataReceived(data) {
        console.log('📨 PLC Data Received:', data);
        
        // Lưu debug info để hiển thị với Ctrl+D
        this.lastDebugInfo = {
            timestamp: new Date().toLocaleTimeString(),
            data: data,
            registerDetected: data.register0 !== undefined || data.register1 !== undefined,
            register0: data.register0,
            register1: data.register1
        };
        
        // Xử lý trạng thái cắm sạc từ register0 và register1
        const currentPage = window.location.pathname.split('/').pop();
        
        // Cập nhật trạng thái khung A từ register0
        if (data.register0 !== undefined) {
            this.chargingStatus.khungA = data.register0;
            console.log(`🔄 Register 0 = ${data.register0} → ${data.register0 === 1 ? 'Toggle Card A (giống nhấn phím 1)' : 'Reset Card A'}`);
            
            // Toggle Card A dựa trên Register 0
            this.toggleCardFromPLC('A', data.register0);
        }
        
        // Cập nhật trạng thái khung B từ register1
        if (data.register1 !== undefined) {
            this.chargingStatus.khungB = data.register1;
            console.log(`🔄 Register 1 = ${data.register1} → ${data.register1 === 1 ? 'Toggle Card B (giống nhấn phím 2)' : 'Reset Card B'}`);
            
            // Toggle Card B dựa trên Register 1
            this.toggleCardFromPLC('B', data.register1);
        }
        
        // Hiển thị thông báo tổng hợp
        const msg = `📊 All data: Reg0=${data.register0 || 0}, Reg1=${data.register1 || 0} | AC P=${data.powerAC || 0}, E=${data.energyAC || 0} | DC U=${data.voltageDC || 0}, I=${data.currentDC || 0}`;
        this.showTempNotification(msg);
        
        // Cập nhật UI với dữ liệu mới từ PLC
        this.updateChargingDisplay(data);
        this.updateChargingStatus(data);
        
        // Cập nhật thông số sạc từ các thanh ghi
        this.updateChargingParametersFromRegisters(data);
    }
    
    updateConnectionStatus(connected, message) {
        // Tìm hoặc tạo element hiển thị trạng thái kết nối
        if (!this.connectionStatusElement) {
            this.connectionStatusElement = document.getElementById('plc-connection-status');
            if (!this.connectionStatusElement) {
                // Tạo element nếu chưa có
                const statusDiv = document.createElement('div');
                statusDiv.id = 'plc-connection-status';
                statusDiv.style.cssText = 'position: fixed; top: 10px; right: 10px; z-index: 1000; padding: 5px 10px; border-radius: 5px; font-size: 12px; font-weight: bold;';
                document.body.appendChild(statusDiv);
                this.connectionStatusElement = statusDiv;
            }
        }
        
        if (this.connectionStatusElement) {
            this.connectionStatusElement.textContent = message;
            this.connectionStatusElement.style.backgroundColor = connected ? '#28a745' : '#dc3545';
            this.connectionStatusElement.style.color = 'white';
        }
    }
    
    updateChargingDisplay(data) {
        // Kiểm tra dữ liệu có tồn tại không
        if (!data) {
            console.log('⚠️ No PLC data received');
            return;
        }
        
        console.log('🔄 Updating charging display with data:', data);
        
        // Cập nhật các giá trị AC (Khung A) - với giá trị mặc định nếu không có
        console.log('📊 AC Values:', {
            powerAC: data.powerAC,
            energyAC: data.energyAC,
            kwhAC: data.kwhAC
        });
        
        this.updateValue('power-ac', data.powerAC || 0);
        this.updateValue('energy-ac', data.energyAC || 0);
        this.updateValue('kwh-ac', data.kwhAC || 0);
        
        // Cập nhật các giá trị DC (Khung B) - với giá trị mặc định nếu không có
        console.log('📊 DC Values:', {
            voltageDC: data.voltageDC,
            currentDC: data.currentDC,
            powerDC: data.powerDC,
            energyDC: data.energyDC,
            socDC: data.socDC,
            kwhDC: data.kwhDC
        });
        
        this.updateValue('voltage', data.voltageDC || 0);
        this.updateValue('current', data.currentDC || 0);
        this.updateValue('power', data.powerDC || 0);
        this.updateValue('energy', data.energyDC || 0);
        this.updateValue('battery-percent', data.socDC || 0);
        this.updateValue('kwh-dc', data.kwhDC || 0);
        
        // Cập nhật timestamp
        if (data.timestamp) {
            const timeElement = document.getElementById('plc-timestamp');
            if (timeElement) {
                const date = new Date(data.timestamp * 1000);
                timeElement.textContent = date.toLocaleTimeString();
            }
        }
        
        // Log dữ liệu để debug
        console.log('✅ PLC Data Updated:', {
            // AC Data (Khung A)
            powerAC: data.powerAC || 0,
            energyAC: data.energyAC || 0,
            kwhAC: data.kwhAC || 0,
            // DC Data (Khung B)
            voltage: data.voltageDC || 0,
            current: data.currentDC || 0,
            power: data.powerDC || 0,
            energy: data.energyDC || 0,
            soc: (data.socDC || 0) + '%',
            kwhDC: data.kwhDC || 0,
            connected: data.connected || false
        });
    }
    
    updateChargingStatus(data) {
        // Không còn cần update charging status vì đã bỏ register 0,1
        // Có thể thêm logic khác ở đây nếu cần
    }
    
    // Cập nhật trạng thái khung A (AC)
    updateKhungAStatus() {
        console.log('🔄 Updating Khung A status, value:', this.chargingStatus.khungA);
        
        // Tìm các element có thể hiển thị trạng thái khung A
        const khungA = document.querySelector('.card[data-port="A"] .content-main');
        if (!khungA) {
            console.log('❌ Khung A element not found!');
            return;
        }
        
        if (this.chargingStatus.khungA === 1) {
            console.log('✅ Khung A: Connected - showing charging interface');
            // Đã cắm sạc - có thể hiển thị thông tin sạc
            this.updateKhungAWithChargingData();
        } else {
            console.log('📝 Khung A: Not connected - showing default message');
            // Chưa cắm sạc - hiển thị thông báo mặc định
            this.updateKhungAWithDefaultMessage();
        }
    }
    
    // Cập nhật trạng thái khung B (DC)
    updateKhungBStatus() {
        console.log('🔄 Updating Khung B status, value:', this.chargingStatus.khungB);
        
        // Tìm các element có thể hiển thị trạng thái khung B
        const khungB = document.querySelector('.card[data-port="B"] .content-main');
        if (!khungB) {
            console.log('❌ Khung B element not found!');
            return;
        }
        
        if (this.chargingStatus.khungB === 1) {
            console.log('✅ Khung B: Connected - showing charging interface');
            // Đã cắm sạc - có thể hiển thị thông tin sạc
            this.updateKhungBWithChargingData();
        } else {
            console.log('📝 Khung B: Not connected - showing default message');
            // Chưa cắm sạc - hiển thị thông báo mặc định
            this.updateKhungBWithDefaultMessage();
        }
    }
    
    // Cập nhật khung A với dữ liệu sạc
    updateKhungAWithChargingData() {
        // Có thể thêm logic hiển thị dữ liệu sạc cho khung A
        console.log('✅ Khung A: Showing charging data');
    }
    
    // Cập nhật khung A với thông báo mặc định
    updateKhungAWithDefaultMessage() {
        // Có thể thêm logic hiển thị thông báo mặc định cho khung A
        console.log('✅ Khung A: Showing default message');
    }
    
    // Cập nhật khung B với dữ liệu sạc
    updateKhungBWithChargingData() {
        // Có thể thêm logic hiển thị dữ liệu sạc cho khung B
        console.log('✅ Khung B: Showing charging data');
    }
    
    // Cập nhật khung B với thông báo mặc định
    updateKhungBWithDefaultMessage() {
        // Có thể thêm logic hiển thị thông báo mặc định cho khung B
        console.log('✅ Khung B: Showing default message');
    }
    
    // Toggle card từ PLC Register
    toggleCardFromPLC(cardPort, registerValue) {
        console.log(`🔄 PLC Toggle Card ${cardPort}: Register = ${registerValue}`);
        
        // Chỉ hoạt động trên trang chủ
        const currentPage = window.location.pathname.split('/').pop();
        if (currentPage !== 'index.html' && !window.location.pathname.endsWith('/')) {
            console.log(`⚠️ Not on main page, skipping card toggle for ${cardPort}`);
            return;
        }
        
        // Kiểm tra xem function toggle có sẵn không
        if (typeof window.toggleCardButtons !== 'function') {
            console.log(`❌ toggleCardButtons function not available`);
            return;
        }
        
        if (registerValue === 1) {
            // Register = 1: Toggle card (hiển thị buttons)
            console.log(`✅ PLC: Showing Card ${cardPort} buttons (Register = 1)`);
            window.toggleCardButtons(cardPort, true);
        } else {
            // Register = 0: Reset card (ẩn buttons, về trạng thái ban đầu)
            console.log(`✅ PLC: Hiding Card ${cardPort} buttons (Register = 0)`);
            window.toggleCardButtons(cardPort, false);
        }
    }
    
    // Cập nhật thông số sạc từ các thanh ghi PLC
    updateChargingParametersFromRegisters(data) {
        // Mapping thanh ghi với thông số sạc theo bảng quy định
        const registerMapping = {
            // AC Parameters (Card A)
            2: { elementId: 'cardAPower', type: 'AC', param: 'P' },      // P (AC)
            3: { elementId: 'cardAEnergy', type: 'AC', param: 'E' },     // E (AC)  
            4: { elementId: 'cardAKwh', type: 'AC', param: 'kWh' },      // kWh (AC)
            
            // DC Parameters (Card B) - chỉ có U, I và SOC
            5: { elementId: 'cardBKwh', type: 'DC', param: 'kWh' },      // kWh (DC)
            6: { elementId: 'cardBSoc', type: 'DC', param: 'SOC' },      // SOC (DC)
            7: { elementId: 'cardBVoltage', type: 'DC', param: 'U' },    // U (DC)
            8: { elementId: 'cardBCurrent', type: 'DC', param: 'I' }     // I (DC)
        };
        
        // Cập nhật từng thanh ghi
        Object.keys(registerMapping).forEach(registerNum => {
            const registerKey = `register${registerNum}`;
            const value = data[registerKey];
            
            if (value !== undefined) {
                const mapping = registerMapping[registerNum];
                console.log(`📊 Register ${registerNum} (${mapping.type} ${mapping.param}): ${value}`);
                
                // Cập nhật giá trị hiển thị
                this.updateChargingParameter(mapping.elementId, value, mapping.type, mapping.param);
            }
        });
    }
    
    // Cập nhật thông số sạc cụ thể
    updateChargingParameter(elementId, value, type, param) {
        const element = document.getElementById(elementId);
        if (!element) {
            console.log(`❌ Element not found: ${elementId}`);
            return;
        }
        
        // Format giá trị dựa trên loại thông số
        let formattedValue = value;
        if (param === 'SOC') {
            formattedValue = Math.round(value) + '%';
        } else if (param === 'U' || param === 'I') {
            formattedValue = value.toFixed(1);
        } else if (param === 'P' || param === 'E' || param === 'kWh') {
            formattedValue = Math.round(value);
        } else {
            formattedValue = value.toFixed(1);
        }
        
        element.textContent = formattedValue;
        console.log(`✅ ${elementId} (${type} ${param}): ${formattedValue}`);
    }
    
    updateValue(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            // Kiểm tra giá trị hợp lệ trước khi format
            if (value === null || value === undefined || isNaN(value) || value === '') {
                // Hiển thị 0 hoặc dấu gạch ngang nếu không có dữ liệu
                element.textContent = '0';
                console.log(`🔧 ${elementId}: Set to 0 (invalid value: ${value})`);
                return;
            }
            
            // Format số dựa trên loại dữ liệu
            let formattedValue = value;
            
            if (elementId === 'battery-percent') {
                formattedValue = Math.round(value) + '%';
            } else if (elementId === 'voltage' || elementId === 'current') {
                formattedValue = value.toFixed(1);
            } else if (elementId.includes('power') || elementId.includes('energy') || elementId.includes('kwh')) {
                formattedValue = Math.round(value);
            } else {
                formattedValue = value.toFixed(1);
            }
            
            element.textContent = formattedValue;
            console.log(`✅ ${elementId}: Updated to ${formattedValue} (original: ${value})`);
        } else {
            console.log(`❌ Element not found: ${elementId}`);
        }
    }
    
    sendCommand(command) {
        if (this.ws && this.isConnected) {
            this.ws.send(JSON.stringify(command));
        } else {
            console.warn('WebSocket not connected, cannot send command:', command);
        }
    }
    
    getLastData() {
        return this.lastData;
    }
    
    disconnect() {
        if (this.ws) {
            this.ws.close();
        }
    }
    
    // Method để lấy dữ liệu hiện tại (cho các trang khác sử dụng)
    getChargingData() {
        return this.lastData;
    }
    
    // Method để lấy trạng thái cắm sạc
    getChargingStatus() {
        return this.chargingStatus;
    }
    
    // Method để kiểm tra khung A có cắm sạc không
    isKhungAConnected() {
        return this.chargingStatus.khungA === 1;
    }
    
    // Method để kiểm tra khung B có cắm sạc không
    isKhungBConnected() {
        return this.chargingStatus.khungB === 1;
    }
    
    // Method để hiển thị thông báo nhanh ở góc màn hình
    showTempNotification(message) {
        // Xóa notification cũ
        const oldNotif = document.getElementById('temp-notification');
        if (oldNotif) {
            oldNotif.remove();
        }

        // Tạo notification mới
        const notif = document.createElement('div');
        notif.id = 'temp-notification';
        notif.style.cssText = `
            position: fixed;
            top: 60px;
            right: 20px;
            background: rgba(0,0,0,0.9);
            color: #00ff00;
            padding: 10px 15px;
            border-radius: 6px;
            font-family: monospace;
            font-size: 14px;
            z-index: 9999;
            border: 2px solid #00ff00;
            box-shadow: 0 4px 12px rgba(0,0,0,0.7);
        `;
        
        notif.textContent = message;
        document.body.appendChild(notif);

        // Tự động xóa sau 3 giây
        setTimeout(() => {
            if (notif.parentNode) {
                notif.remove();
            }
        }, 3000);
    }
    
    // Method để hiển thị debug info trên màn hình
    showDebugInfo() {
        // Xóa debug panel cũ nếu có
        const oldPanel = document.getElementById('plc-debug-panel');
        if (oldPanel) {
            oldPanel.remove();
        }

        // Tạo debug panel
        const panel = document.createElement('div');
        panel.id = 'plc-debug-panel';
        panel.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0,0,0,0.95);
            color: white;
            padding: 20px;
            border-radius: 12px;
            font-family: monospace;
            font-size: 14px;
            z-index: 10000;
            max-width: 600px;
            border: 3px solid #00ff00;
            box-shadow: 0 8px 32px rgba(0,0,0,0.8);
        `;

        let html = '<h2 style="margin:0 0 15px 0; color:#00ff00; text-align:center;">🔧 PLC DEBUG INFO</h2>';
        
        // Connection status
        html += '<div style="margin-bottom: 15px;">';
        html += '<strong style="color:#ffff00;">Connection:</strong> ';
        html += this.isConnected ? '<span style="color:#00ff00;">✅ Connected</span>' : '<span style="color:#ff0000;">❌ Disconnected</span>';
        html += '</div>';
        
        // Charging status
        html += '<div style="margin-bottom: 15px;">';
        html += '<strong style="color:#ffff00;">Charging Status:</strong><br>';
        html += `🅰️ Khung A (Register 0): ${this.chargingStatus.khungA} ${this.chargingStatus.khungA === 1 ? '(Cắm sạc)' : '(Chưa cắm)'}<br>`;
        html += `🅱️ Khung B (Register 1): ${this.chargingStatus.khungB} ${this.chargingStatus.khungB === 1 ? '(Cắm sạc)' : '(Chưa cắm)'}`;
        html += '</div>';
        
        // Last received data
        if (this.lastDebugInfo) {
            html += '<div style="margin-bottom: 15px;">';
            html += '<strong style="color:#ffff00;">Last PLC Data:</strong><br>';
            html += `Time: ${this.lastDebugInfo.timestamp}<br>`;
            html += `Register Detected: ${this.lastDebugInfo.registerDetected ? '✅' : '❌'}<br>`;
            if (this.lastDebugInfo.registerDetected) {
                html += `Register 0: ${this.lastDebugInfo.register0}<br>`;
                html += `Register 1: ${this.lastDebugInfo.register1}<br>`;
            }
            html += `Raw Data: ${JSON.stringify(this.lastDebugInfo.data)}`;
            html += '</div>';
        } else {
            html += '<div style="margin-bottom: 15px;">';
            html += '<strong style="color:#ffff00;">Last PLC Data:</strong> No data received yet';
            html += '</div>';
        }
        
        // Elements check
        html += '<div style="margin-bottom: 15px;">';
        html += '<strong style="color:#ffff00;">Elements Check:</strong><br>';
        const khungA = document.querySelector('.card[data-port="A"] .content-main');
        const khungB = document.querySelector('.card[data-port="B"] .content-main');
        html += `Khung A Element: ${khungA ? '✅ Found' : '❌ Not Found'}<br>`;
        html += `Khung B Element: ${khungB ? '✅ Found' : '❌ Not Found'}`;
        html += '</div>';

        html += '<button onclick="document.getElementById(\'plc-debug-panel\').remove()" style="background:#ff4444;color:white;border:none;padding:8px 16px;border-radius:6px;cursor:pointer;width:100%;margin-top:10px;">Đóng</button>';

        panel.innerHTML = html;
        document.body.appendChild(panel);

        // Tự động đóng sau 15 giây
        setTimeout(() => {
            if (panel.parentNode) {
                panel.remove();
            }
        }, 15000);
    }
}

// Khởi tạo client khi trang load
let plcClient;

document.addEventListener('DOMContentLoaded', () => {
    console.log('PLC WebSocket client disabled for testing...');
    // plcClient = new PLCWebSocketClient();
    
    // // Khởi tạo giá trị mặc định ngay lập tức
    // plcClient.initializeDefaultValues();
    
    // plcClient.connect();
    
    // // Export để sử dụng global
    // window.PLCClient = plcClient;
    
    // // Cập nhật trạng thái ban đầu cho các khung
    // setTimeout(() => {
    //     console.log('🔄 Khởi tạo trạng thái khung A và B');
    //     plcClient.updateKhungAStatus();
    //     plcClient.updateKhungBStatus();
    // }, 1000);
});

// Event listener cho Ctrl+D để hiển thị debug info
document.addEventListener('keydown', (event) => {
    if (event.ctrlKey && event.key === 'd') {
        event.preventDefault();
        if (window.PLCClient) {
            window.PLCClient.showDebugInfo();
        } else {
            alert('PLC Client chưa được khởi tạo!');
        }
    }
});

// Export class để sử dụng trong các module khác
window.PLCWebSocketClient = PLCWebSocketClient;

