// File: script.js
// PHIÊN BẢN: FINAL ULTIMATE - TÍCH HỢP MỌI TÍNH NĂNG (INFO, LỢI ÍCH, RANKING, FIX CAMERA)

// ==========================================================
// CẤU HÌNH HỆ THỐNG
// ==========================================================
const TYPE_MODEL_URL = "./my_model/type_model/";

let typeModel, stageModel, webcam, maxPredictions;
let currentFruitType = ""; 
let isLoadingStageModel = false; 
let loopId;
let isRunning = false;
let currentWeight = 100;

// Cấu hình AI: Chỉ chạy 0.5 giây/lần để tránh Lag
let lastPredictTime = 0;
const PREDICTION_COOLDOWN = 250; 

// Cache DOM elements
const statusMsg = document.getElementById("status-msg");
const btnStart = document.getElementById("btn-start");
const btnPause = document.getElementById("btn-pause");
const webcamContainer = document.getElementById("webcam-container");
const aiResultDiv = document.getElementById("ai-result");
const aiNutritionDiv = document.getElementById("ai-nutrition");
const searchIn = document.getElementById("searchIn");
const wRange = document.getElementById("wRange");
const wVal = document.getElementById("wVal");
const nutriTable = document.getElementById("nutriTable");
const resPanel = document.getElementById("resPanel");
const resName = document.getElementById("resName");
const sortSelect = document.getElementById("sortSelect");
const rankPanel = document.getElementById("rankPanel");

// ==========================================================
// LOGIC CAMERA VÀ MODEL
// ==========================================================

async function initCamera() {
    if (isRunning) return;

    statusMsg.innerHTML = "Đang tải mô hình...";
    btnStart.disabled = true;

    try {
        // 1. Tải Mô hình Phân loại Chính
        const modelURL = TYPE_MODEL_URL + "model.json";
        const metadataURL = TYPE_MODEL_URL + "metadata.json";
        typeModel = await tmImage.load(modelURL, metadataURL);
        maxPredictions = typeModel.getTotalClasses();

        // 2. Thiết lập Webcam (FIX CAMERA MOBILE Ở ĐÂY)
        const flip = false; // TẮT LẬT HÌNH CHO CAMERA SAU
        const width = 300;
        const height = 300;
        webcam = new tmImage.Webcam(width, height, flip); 
        
        // Yêu cầu camera môi trường (camera sau)
        await webcam.setup({ facingMode: "environment" }); 
        await webcam.play();
        
        // 3. Hiển thị
        webcamContainer.innerHTML = '';
        webcamContainer.appendChild(webcam.canvas);

        isRunning = true;
        btnStart.style.display = 'none';
        btnPause.style.display = 'block';
        statusMsg.innerHTML = "Sẵn sàng! Đưa trái cây vào camera.";
        
        window.requestAnimationFrame(loop);

    } catch (e) {
        statusMsg.innerHTML = `Lỗi: Không tìm thấy file mô hình tại ${TYPE_MODEL_URL}`;
        console.error(e);
        btnStart.disabled = false;
    }
}

function toggleCamera() {
    if (!webcam) return;
    if (isRunning) {
        isRunning = false;
        webcam.pause();
        btnPause.innerHTML = 'Tiếp tục';
        btnPause.style.backgroundColor = '#27ae60';
        statusMsg.innerHTML = "Đã tạm dừng.";
        window.cancelAnimationFrame(loopId); // Dừng vòng lặp
    } else {
        isRunning = true;
        webcam.play();
        btnPause.innerHTML = 'Tạm dừng';
        btnPause.style.backgroundColor = '#f39c12';
        statusMsg.innerHTML = "Đang nhận diện...";
        window.requestAnimationFrame(loop); // Bắt đầu lại vòng lặp
    }
}

async function loop(timestamp) {
    if (!isRunning) return;

    webcam.update(); 

    // CHỈ CHẠY AI NẾU ĐÃ QUA 250ms (FIX LAG)
    if (timestamp - lastPredictTime > PREDICTION_COOLDOWN) {
        await predict();
        lastPredictTime = timestamp;
    }

    loopId = window.requestAnimationFrame(loop);
}

// ==========================================================
// LOGIC DỰ ĐOÁN (2 BƯỚC)
// ==========================================================
async function predict() {
    if (!typeModel || !webcam) return;

    const prediction = await typeModel.predict(webcam.canvas);
    
    let highestPrediction = prediction[0];
    for (let i = 1; i < maxPredictions; i++) {
        if (prediction[i].probability > highestPrediction.probability) {
            highestPrediction = prediction[i];
        }
    }
    
    const className = highestPrediction.className;
    const probability = highestPrediction.probability;

    if (probability > 0.85) {
        
        if (className !== currentFruitType) {
            currentFruitType = className;
            if (!isLoadingStageModel) {
                loadStageModel(className);
            }
        }

        if (stageModel && !isLoadingStageModel) {
            await predictStage(className);
        } else if (isLoadingStageModel) {
            aiResultDiv.innerHTML = `Đang tải dữ liệu: <span style="color:blue">${className}</span>...`;
            aiNutritionDiv.innerHTML = "";
        } else {
             // HIỂN THỊ KHI CHƯA CÓ MODEL ĐỘ CHÍN (HOẶC KHÔNG CÓ)
             aiResultDiv.innerHTML = `Phát hiện: <span style="color:#27ae60">${className}</span>`;
             
             // Gọi hàm hiển thị thông tin chung NGAY LẬP TỨC nếu có trong data.js
             if (typeof FRUIT_DATA !== 'undefined' && FRUIT_DATA[className]) {
                 displayFruitInfo(className, null); // Gọi với stageName là null
             } else {
                 // Nếu không có thông tin chung, hiển thị tóm tắt dinh dưỡng từ DB
                 displaySimpleNutrition(className);
             }
        }

    } else {
        aiResultDiv.innerHTML = "Đang tìm kiếm...";
        aiNutritionDiv.innerHTML = "";
    }
}

async function loadStageModel(fruitName) {
    // Kiểm tra xem có đường dẫn model độ chín không
    if (typeof FRUIT_DATA === 'undefined' || !FRUIT_DATA[fruitName] || !FRUIT_DATA[fruitName].stage_model_path) {
        console.log("Không có đường dẫn model độ chín cho: " + fruitName);
        stageModel = null;
        isLoadingStageModel = false;
        // Nếu không có model độ chín, vẫn hiển thị thông tin chung
        displayFruitInfo(fruitName, null);
        return;
    }

    isLoadingStageModel = true;
    stageModel = null;

    try {
        const stagePath = FRUIT_DATA[fruitName].stage_model_path;
        stageModel = await tmImage.load(stagePath + "model.json", stagePath + "metadata.json");
        console.log(`Đã tải xong model độ chín cho ${fruitName}`);
    } catch (e) {
        console.error("Lỗi tải stage model:", e);
        stageModel = null;
        // Nếu lỗi tải model độ chín, vẫn hiển thị thông tin chung
        displayFruitInfo(fruitName, null);
    }
    isLoadingStageModel = false;
}

async function predictStage(fruitName) {
    if (!stageModel) return;

    const stagePred = await stageModel.predict(webcam.canvas);

    let bestStage = stagePred[0];
    for (let i = 1; i < stagePred.length; i++) {
        if (stagePred[i].probability > bestStage.probability) {
            bestStage = stagePred[i];
        }
    }

    const stageName = bestStage.className;
    const percent = (bestStage.probability * 100).toFixed(0);

    if (percent > 70) {
        aiResultDiv.innerHTML = `Kết quả: <span style="color:#c0392b; font-size: 24px;">${stageName}</span> (${percent}%)`;
        displayFruitInfo(fruitName, stageName);
    }
}

// ==========================================================
// HIỂN THỊ THÔNG TIN CHI TIẾT VÀ BẢNG XẾP HẠNG (PHẦN FIX)
// ==========================================================

// Hàm hiển thị thông tin khi nhận diện được quả (Có FRUIT_DATA)
function displayFruitInfo(fruitName, stageName) {
    if (typeof FRUIT_DATA === 'undefined') return;
    const fruitData = FRUIT_DATA[fruitName];
    if (!fruitData) return;

    let noteHtml = "";
    
    // 1. Hiển thị Ghi chú độ chín (nếu có stageName)
    if (stageName && fruitData.classes && fruitData.classes[stageName]) {
        const classInfo = fruitData.classes[stageName];
        noteHtml = `
            <div style="background: #e8f6f3; padding: 15px; border-radius: 8px; margin-top: 10px; border-left: 5px solid #27ae60; text-align: left;">
                <div style="font-size: 16px; font-weight: bold; margin-bottom: 5px; color: #2c3e50;">${classInfo.display_name}</div>
                <div style="color: #555;">${classInfo.note}</div>
            </div>
        `;
    }

    // 2. Hiển thị Thông tin chung (General Nutrition)
    let nutritionList = "<div style='margin-top: 15px; text-align: left;'><strong>Dinh dưỡng nổi bật:</strong><ul style='padding-left: 20px; color: #444;'>";
    if (fruitData.general_nutrition) {
        fruitData.general_nutrition.forEach(line => {
            const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');
            nutritionList += `<li style="margin-bottom: 5px;">${formattedLine}</li>`;
        });
    }
    nutritionList += "</ul></div>";

    aiNutritionDiv.innerHTML = noteHtml + nutritionList;
}

// Hàm hiển thị dinh dưỡng đơn giản khi KHÔNG CÓ FRUIT_DATA (Chỉ có trong nutritionDB)
function displaySimpleNutrition(fruitName) {
    if (typeof NUTRITION_DB === 'undefined' || !NUTRITION_DB[fruitName]) {
        aiNutritionDiv.innerHTML = "Chưa có thông tin chi tiết.";
        return;
    }
    
    const data = NUTRITION_DB[fruitName];
    // Hiển thị 4 chỉ số chính
    const simplifiedKeys = ["p0", "p1", "p4", "p7"]; 
    let simpleHtml = "<div style='margin-top:10px; text-align:left;'><strong>Thành phần (100g):</strong><ul style='padding-left:20px;'>";
    
    simplifiedKeys.forEach(keyId => {
         const keyInfo = NUTRITION_KEYS.find(k => k.id === keyId);
         const value100g = data[keyId] || 0;
         if(value100g > 0 || keyId === "p0") {
            simpleHtml += `<li><b>${keyInfo.name}:</b> ${value100g} ${keyInfo.unit}</li>`;
         }
    });
    simpleHtml += "</ul></div>";
    aiNutritionDiv.innerHTML = simpleHtml;
}

// BẢNG XẾP HẠNG
function updateRanking() {
    const keyId = sortSelect.value;
    if (keyId) {
        generateRankingTable(keyId);
    }
}

function generateRankingTable(keyId = "p7") {
    // KIỂM TRA TẤT CẢ BIẾN CẦN THIẾT TỪ nutritionDB.js
    if (typeof NUTRITION_KEYS === 'undefined' || typeof NUTRITION_DB === 'undefined') return;

    const keyInfo = NUTRITION_KEYS.find(k => k.id === keyId);
    if (!keyInfo) return;

    // 1. Lấy dữ liệu và sắp xếp
    const dataArray = Object.keys(NUTRITION_DB).map(name => ({
        name: name,
        value: NUTRITION_DB[name][keyId] || 0
    }));

    dataArray.sort((a, b) => b.value - a.value);

    // 2. Tạo bảng HTML (Top 20)
    let tableHtml = `
        <table style="width:100%">
            <thead>
                <tr>
                    <th style="width: 10%;">#</th>
                    <th>Tên</th>
                    <th>Giá trị</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let i = 0; i < Math.min(20, dataArray.length); i++) {
        if (dataArray[i].value > 0) {
            tableHtml += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${dataArray[i].name}</td>
                    <td><b>${dataArray[i].value.toFixed(1)} ${keyInfo.unit}</b></td>
                </tr>
            `;
        }
    }

    tableHtml += `
            </tbody>
        </table>
    `;

    rankPanel.innerHTML = tableHtml;
}

// ==========================================================
// CÁC HÀM TRA CỨU THỦ CÔNG & KHỞI TẠO
// ==========================================================
function doSearch() {
    currentWeight = parseInt(wRange.value); 
    const searchTerm = searchIn.value.trim();
    if (typeof NUTRITION_DB !== 'undefined' && NUTRITION_DB[searchTerm]) {
        displayManualSearch(searchTerm, resPanel, currentWeight);
    } else {
        resPanel.style.display = 'none';
    }
}

function updateWeight() {
    currentWeight = parseInt(wRange.value);
    wVal.innerHTML = currentWeight;
    const searchTerm = searchIn.value.trim();
    if (typeof NUTRITION_DB !== 'undefined' && NUTRITION_DB[searchTerm]) {
        displayManualSearch(searchTerm, resPanel, currentWeight);
    }
}

function displayManualSearch(foodName, container, weight) {
    if (typeof NUTRITION_DB === 'undefined') return;
    const data = NUTRITION_DB[foodName];
    if(!data) return;
    
    resName.innerHTML = `${foodName} | Dinh Dưỡng (${weight}g)`;
    resPanel.style.display = 'block';
    
    // --- CẬP NHẬT: THÊM CỘT LỢI ÍCH VÀO BẢNG ---
    let tableHtml = `
        <thead>
            <tr>
                <th style="width: 25%">Chỉ số</th>
                <th style="width: 20%">Giá trị</th>
                <th style="width: 15%">%DV</th>
                <th>Lợi ích sức khỏe</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    if (typeof NUTRITION_KEYS !== 'undefined') {
        NUTRITION_KEYS.forEach((keyInfo) => {
            const keyId = keyInfo.id;
            const value100g = data[keyId] || 0;
            const valueWeight = ((value100g * weight) / 100).toFixed(2);
            
            if (parseFloat(valueWeight) > 0 || keyId === "p0") { 
                let dailyValuePercent = '-';
                const dv = DAILY_VALUES[keyId];
                if (dv && dv > 0) {
                    dailyValuePercent = (((value100g * weight) / 100) / dv * 100).toFixed(0) + "%";
                }
                
                // --- THÊM DÒNG HIỂN THỊ CỘT BENEFIT ---
                tableHtml += `
                    <tr>
                        <td>${keyInfo.name}</td>
                        <td><b>${valueWeight}</b> ${keyInfo.unit}</td>
                        <td>${dailyValuePercent}</td>
                        <td style="font-size: 0.9em; color: #555;">${keyInfo.benefit || ''}</td>
                    </tr>
                `;
            }
        });
    }
    tableHtml += `</tbody>`;
    nutriTable.innerHTML = tableHtml;
}

document.addEventListener("DOMContentLoaded", () => {
    // 1. Khởi tạo danh sách tìm kiếm thủ công
    if (typeof NUTRITION_DB !== 'undefined') {
        const dbList = document.getElementById("dbList");
        Object.keys(NUTRITION_DB).forEach(name => {
            const option = document.createElement('option');
            option.value = name;
            dbList.appendChild(option);
        });
    }

    // 2. Khởi tạo Select Box và Bảng xếp hạng
    if (typeof NUTRITION_KEYS !== 'undefined') {
        NUTRITION_KEYS.forEach(key => {
            const option = document.createElement('option');
            option.value = key.id;
            option.textContent = key.name;
            sortSelect.appendChild(option);
        });
        sortSelect.value = "p7";
        generateRankingTable("p7");
    }
});