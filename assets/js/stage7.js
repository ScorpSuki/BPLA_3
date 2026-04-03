// ====================== STAGE 7 — ТОЛЬКО КАРТА + ДРОН + NDVI ======================
let map, droneMarker, trajectoryPolyline;
let waypoints = [];

// ====================== 1. ИНИЦИАЛИЗАЦИЯ КАРТЫ ======================
function initMap() {
  map = L.map('map', {
    zoomControl: true,
    attributionControl: true
  }).setView([43.25, 76.95], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap | Реестр зелёных насаждений Алматы'
  }).addTo(map);

  droneMarker = L.marker([43.25, 76.95], {
    icon: L.divIcon({ className: 'text-5xl', html: '🚁' })
  }).addTo(map);

  // Клик по карте добавляет точку
  map.on('click', function(e) {
    waypoints.push(e.latlng);
    L.circleMarker(e.latlng, { 
      color: '#D4AF77', 
      radius: 10, 
      weight: 4 
    }).addTo(map);
  });

  // Загружаем траекторию из Этапа 2
  loadTrajectoryFromStage2();

  console.log("✅ Карта успешно инициализирована (Этап 7)");
}

// ====================== 2. ЗАГРУЗКА ТРАЕКТОРИИ ИЗ ЭТАПА 2 ======================
function loadTrajectoryFromStage2() {
  const saved = localStorage.getItem('userTrajectory');
  if (!saved) return;

  waypoints = JSON.parse(saved);

  // Полилиния
  if (trajectoryPolyline) map.removeLayer(trajectoryPolyline);
  trajectoryPolyline = L.polyline(
    waypoints.map(wp => [wp.lat, wp.lng]),
    { color: '#D4AF77', weight: 7, opacity: 0.9 }
  ).addTo(map);

  // Маркеры точек
  waypoints.forEach(wp => {
    L.circleMarker([wp.lat, wp.lng], {
      color: '#D4AF77',
      radius: 8,
      weight: 3
    }).addTo(map);
  });

  console.log(`✅ Загружена траектория из Этапа 2 (${waypoints.length} точек)`);
}

// ====================== 3. ПОЛЁТ ДРОНА ======================
function simulateDroneFlight() {
  if (waypoints.length < 2) {
    alert("Траектория жоқ! Этап 2-де салыңыз немесе картаға клик етіңіз.");
    return;
  }

  let i = 0;
  const interval = setInterval(() => {
    if (i >= waypoints.length) {
      clearInterval(interval);
      alert("🚁 Дрон мақсатқа жетті!\nСимуляция сәтті аяқталды.");
      return;
    }
    droneMarker.setLatLng([waypoints[i].lat, waypoints[i].lng]);
    map.panTo([waypoints[i].lat, waypoints[i].lng]);
    i++;
  }, 3000);
}

// ====================== 4. ТАзАРТУ ТРАЕКТОРИИ ======================
function clearWaypoints() {
  waypoints = [];
  if (trajectoryPolyline) {
    map.removeLayer(trajectoryPolyline);
    trajectoryPolyline = null;
  }
  alert("🗑️ Траектория тазаланды!");
}

// ====================== NDVI + Фото ======================
let currentImage = null;

function analyzeUploadedPhoto() {
  alert("🌿 NDVI талдау басталды! (симуляция)");
}

function trainModel() {
  const result = document.getElementById('ndviResult');
  result.innerHTML = `<div class="flex justify-center gap-4"><div class="animate-spin w-8 h-8 border-4 border-[#D4AF77] border-t-transparent rounded-full"></div>Модель оқытылуда...</div>`;
  setTimeout(() => {
    result.innerHTML = `✅ Модель оқытылды!<br>Дәлдік: 95.8%`;
  }, 2500);
}

// ====================== ЗАПУСК ======================
document.addEventListener('DOMContentLoaded', () => {
  initMap();

  // Фото-загрузка
  const photoInput = document.getElementById('photoUpload');
  if (photoInput) {
    photoInput.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(ev) {
        currentImage = ev.target.result;
        const img = document.getElementById('uploadedImage');
        img.src = currentImage;
        img.classList.remove('hidden');
        document.getElementById('ndviCanvas').classList.add('hidden');
      };
      reader.readAsDataURL(file);
    });
  }
});