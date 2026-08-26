function updateTemperature() {

    let temperature = (25 + Math.random() * 10).toFixed(1);

    document.getElementById("temperature").textContent =
        temperature + "°C";
}

updateTemperature();

setInterval(updateTemperature, 3000);
function updateHumidity() {

    let humidity = Math.floor(50 + Math.random() * 31);

    document.getElementById("humidity").textContent =
        humidity + "%";
}

updateHumidity();

setInterval(updateHumidity, 3000);
function updateWildlifeActivity() {

    let activity = Math.floor(5 + Math.random() * 16);

    document.getElementById("wildlifeActivity").textContent =
        activity;
}

updateWildlifeActivity();

setInterval(updateWildlifeActivity, 3000);
function updateAlerts() {

    let temperatureText =
        document.getElementById("temperature").textContent;

    let temperature =
        parseFloat(temperatureText);

    let alerts = 0;

    if (temperature > 33) {
        alerts = 1;
    }

    document.getElementById("activeAlerts").textContent = alerts;
}

setInterval(updateAlerts, 3000);

updateAlerts();
function checkAlerts() {

    let temperatureText =
        document.getElementById("temperature").textContent;

    let humidityText =
        document.getElementById("humidity").textContent;

    let temperature =
        parseFloat(temperatureText);

    let humidity =
        parseFloat(humidityText);

    let alertMessage =
        document.getElementById("alertMessage");

    let alertBox =
        document.getElementById("alertBox");

    let activeAlerts =
        document.getElementById("activeAlerts");

    let alerts = [];


    // Temperature alert
    if (temperature > 33) {
        alerts.push("🔥 High Temperature Detected - Possible Fire Risk!");
    }


    // High humidity alert
    if (humidity > 80) {
        alerts.push("💧 High Humidity Detected - Environmental Risk!");
    }


    // Low humidity alert
    if (humidity < 40) {
        alerts.push("💧 Low Humidity Detected - Dry Conditions!");
    }


    // Show alerts
    if (alerts.length > 0) {

        alertMessage.textContent =
            alerts.join(" ");

        alertBox.classList.remove("safe");
        alertBox.classList.add("danger");

        activeAlerts.textContent =
            alerts.length;

    } else {

        alertMessage.textContent =
            "✅ No Active Threats Detected.";

        alertBox.classList.remove("danger");
        alertBox.classList.add("safe");

        activeAlerts.textContent = "0";
    }
}

setInterval(checkAlerts, 3000);

checkAlerts();
const canvas = document.getElementById("activityChart");
const ctx = canvas.getContext("2d");

const activityData = [5, 8, 6, 12, 9, 14, 11];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const chartWidth = canvas.width;
const chartHeight = canvas.height;

const paddingLeft = 60;
const paddingRight = 30;
const paddingTop = 30;
const paddingBottom = 50;

const graphWidth = chartWidth - paddingLeft - paddingRight;
const graphHeight = chartHeight - paddingTop - paddingBottom;

const maxValue = 15;

// Clear chart
ctx.clearRect(0, 0, chartWidth, chartHeight);

// Background
ctx.fillStyle = "#ffffff";
ctx.fillRect(0, 0, chartWidth, chartHeight);

// Draw horizontal grid lines
ctx.strokeStyle = "#e5e7eb";
ctx.lineWidth = 1;

for (let i = 0; i <= 5; i++) {
    const y = paddingTop + (graphHeight / 5) * i;

    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(chartWidth - paddingRight, y);
    ctx.stroke();

    // Y-axis numbers
    ctx.fillStyle = "#64748b";
    ctx.font = "14px Arial";
    ctx.textAlign = "right";
    ctx.fillText(maxValue - i * 3, paddingLeft - 10, y + 5);
}

// Draw axes
ctx.strokeStyle = "#334155";
ctx.lineWidth = 2;

ctx.beginPath();
ctx.moveTo(paddingLeft, paddingTop);
ctx.lineTo(paddingLeft, chartHeight - paddingBottom);
ctx.lineTo(chartWidth - paddingRight, chartHeight - paddingBottom);
ctx.stroke();

// Draw activity line
ctx.strokeStyle = "#166534";
ctx.lineWidth = 4;

ctx.beginPath();

activityData.forEach((value, index) => {
    const x =
        paddingLeft +
        (graphWidth / (activityData.length - 1)) * index;

    const y =
        chartHeight -
        paddingBottom -
        (value / maxValue) * graphHeight;

    if (index === 0) {
        ctx.moveTo(x, y);
    } else {
        ctx.lineTo(x, y);
    }
});

ctx.stroke();

// Draw points and day labels
activityData.forEach((value, index) => {
    const x =
        paddingLeft +
        (graphWidth / (activityData.length - 1)) * index;

    const y =
        chartHeight -
        paddingBottom -
        (value / maxValue) * graphHeight;

    // Point
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#166534";
    ctx.fill();

    // Day label
    ctx.fillStyle = "#475569";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";
    ctx.fillText(days[index], x, chartHeight - 20);

    // Activity value
    ctx.fillStyle = "#0f5132";
    ctx.font = "bold 14px Arial";
    ctx.fillText(value, x, y - 12);
});
function updateLastUpdated() {
    const now = new Date();

    document.getElementById("lastUpdated").textContent =
        now.toLocaleTimeString();
}

updateLastUpdated();

setInterval(updateLastUpdated, 1000);
function updateSensorStatus() {

    let temperatureStatus =
        document.getElementById("temperatureStatus");

    let humidityStatus =
        document.getElementById("humidityStatus");

    let wildlifeStatus =
        document.getElementById("wildlifeStatus");

    let iotStatus =
        document.getElementById("iotStatus");

    let temperature =
        document.getElementById("temperature");

    let humidity =
        document.getElementById("humidity");

    let wildlife =
        document.getElementById("wildlifeActivity");


    // Generate simulated sensor values
    let newTemperature = (27 + Math.random() * 10).toFixed(1);
    let newHumidity = Math.floor(55 + Math.random() * 25);
    let newWildlife = Math.floor(5 + Math.random() * 11);


    // Update dashboard values
    temperature.textContent = newTemperature + "°C";
    humidity.textContent = newHumidity + "%";
    wildlife.textContent = newWildlife;
    let activityStatus =
    document.getElementById("activityStatus");

if (newWildlife >= 10) {
    activityStatus.textContent = "⚠️ High Wildlife Activity";
} else if (newWildlife >= 5) {
    activityStatus.textContent = "🟢 Normal Activity";
} else {
    activityStatus.textContent = "🔵 Low Activity";
}


    // Sensor status
    if (newTemperature > 33) {
    temperatureStatus.textContent = "⚠️ Warning";
} else {
    temperatureStatus.textContent = "● Online";
}

if (newHumidity > 80 || newHumidity < 40) {
    humidityStatus.textContent = "⚠️ Warning";
} else {
    humidityStatus.textContent = "● Online";
}
    wildlifeStatus.textContent = "● Online";
    iotStatus.textContent = "● Connected";
    let riskLevel =
    document.getElementById("riskLevel");

let riskMessage =
    document.getElementById("riskMessage");

let riskScore = 0;

if (newTemperature > 33) {
    riskScore++;
}

if (newHumidity > 80 || newHumidity < 40) {
    riskScore++;
}

if (newWildlife >= 10) {
    riskScore++;
}

if (riskScore >= 2) {

    riskLevel.textContent = "🔴 HIGH RISK";
    riskLevel.className = "risk-high";

    riskMessage.textContent =
        "Multiple environmental threats detected.";

} else if (riskScore === 1) {

    riskLevel.textContent = "🟡 MEDIUM RISK";
    riskLevel.className = "risk-medium";

    riskMessage.textContent =
        "One environmental condition requires attention.";

} else {

    riskLevel.textContent = "🟢 LOW RISK";
    riskLevel.className = "risk-low";

    riskMessage.textContent =
        "All monitored conditions are within normal range.";
}
}

updateSensorStatus();
setInterval(updateSensorStatus, 3000);
function simulateSensorData() {

    let temperature =
        25 + Math.random() * 15;

    let humidity =
        35 + Math.random() * 55;

    document.getElementById("temperature").textContent =
        temperature.toFixed(1) + "°C";

    document.getElementById("humidity").textContent =
        humidity.toFixed(1) + "%";
        document.getElementById("temperatureValue").textContent =
    temperature.toFixed(1) + "°C";

document.getElementById("humidityValue").textContent =
    humidity.toFixed(1) + "%";
}

simulateSensorData();

setInterval(simulateSensorData, 3000);
function addMonitoringEvent(message) {

    let eventList =
        document.getElementById("eventList");

    let event =
        document.createElement("div");

    event.className = "event";

    let time =
        new Date().toLocaleTimeString();

    event.innerHTML =
        "<span>" + message + "</span>" +
        "<small>" + time + "</small>";

    eventList.prepend(event);

    if (eventList.children.length > 6) {
        eventList.removeChild(eventList.lastElementChild);
    }
}
setInterval(function () {

    let temperature =
        parseFloat(document.getElementById("temperature").textContent);

    let humidity =
        parseFloat(document.getElementById("humidity").textContent);

    let wildlife =
        parseInt(document.getElementById("wildlifeActivity").textContent);


    if (temperature > 33) {

        addMonitoringEvent(
            "🔥 High temperature detected"
        );

    } else if (humidity > 80) {

        addMonitoringEvent(
            "💧 High humidity detected"
        );

    } else if (wildlife >= 10) {

        addMonitoringEvent(
            "🐾 High wildlife activity detected"
        );

    } else {

        addMonitoringEvent(
            "🟢 Normal monitoring update"
        );
    }

}, 5000);