let map;
let waypoints = [];
let polyline;

function initMap() {
  map = L.map('map').setView([43.25, 76.95], 13); // Центр Алматы

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

  // Клик по карте добавляет точку
  map.on('click', function(e) {
    waypoints.push(e.latlng);
    
    // Рисуем линию
    if (polyline) map.removeLayer(polyline);
    polyline = L.polyline(waypoints, { color: '#D4AF77', weight: 7, opacity: 0.9 }).addTo(map);
    
    // Добавляем маркер точки
    L.circleMarker(e.latlng, { color: '#D4AF77', radius: 9 }).addTo(map);
  });
}

function clearTrajectory() {
  waypoints = [];
  if (polyline) {
    map.removeLayer(polyline);
    polyline = null;
  }
  alert("Траектория тазаланды. Қайта салыңыз.");
}

function saveAndGoToStage7() {
  if (waypoints.length < 3) {
    alert("Траекторияны салу үшін кемінде 3 нүкте қажет!");
    return;
  }

  // Сохраняем точки в localStorage
  localStorage.setItem('userTrajectory', JSON.stringify(waypoints));

  alert(`✅ Траектория сақталды!\nНүктелер саны: ${waypoints.length}\n7-этапқа өтеміз...`);
  
  // Переход на 7 этап
  window.location.href = 'stage7.html';
}

// Запуск
document.addEventListener('DOMContentLoaded', initMap);