const input = document.getElementById("search-input");
const button = document.getElementById("search-btn");

// =============================
// 1. INITIALIZE MAP
// =============================

// Create a map inside the "map" div
const map = L.map('map').setView([0, 0], 2);

// Add map tiles (actual map visuals)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

setTimeout(() => {
  map.invalidateSize();
}, 0);

// =============================
// 2. ADD MARKER
// =============================

let marker = L.marker([0, 0]).addTo(map);

// ========================
// FETCH IP DATA
// ========================

const API_KEY = "at_Hrd0cEFaP1DNiLnos7di7yi1OPTEu";

async function fetchIPData(query = "") {
  try {
    let url = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}`;

    if (query) {
      if (isNaN(query[0])) {
        // domain
        url += `&domain=${query}`;
      } else {
        // IP address
        url += `&ipAddress=${query}`;
      }
    }

    const response = await fetch(url);
    const data = await response.json();

    console.log(data);
    return data;

  } catch (error) {
    console.error("Error:", error);
  }
}

// =============================
// INITIAL LOAD
// =============================

// async function init() {
//   const data = await fetchIPData();
// }

// init();

//==============================
// UPDATE UI 
//==============================

function updateUI(data){
  document.getElementById("ip").textContent = data.ip;

  document.getElementById("location").textContent = 
   `${data.location.city}, ${data.location.region}, ${data.location.country}`;

  document.getElementById("timezone").textContent = 
    `UTC ${data.location.timezone}`;

  document.getElementById("isp").textContent = data.isp;
}

function updateMap(data){
  const { lat, lng } = data.location;

  map.setView([lat, lng], 13);

  marker.setLatLng([lat, lng]);
}

async function init(){
  const data = await fetchIPData();

  updateUI(data);
  updateMap(data);
}

init();

button.addEventListener("click", handleSearch);

async function handleSearch(){
  const value = input.value.trim();

  if(!value){
    alert("Please enter an IP address or domain");
    return;
  }

  document.getElementById("ip").textContent = "Loading...";
  document.getElementById("location").textContent = "Loading...";
  document.getElementById("timezone").textContent = "Loading...";
  document.getElementById("isp").textContent = "Loading...";

  const data = await fetchIPData(value);

  if (!data || data.code) {
    alert("Invalid IP address or domain");
    return;
  }

  updateUI(data);
  updateMap(data);
  input.value = "";
}

input.addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    handleSearch();
  }
});