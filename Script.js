function updateClock() {
    const now = new Date();

    document.getElementById("clock-time").textContent =
        now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });
}

updateClock();
setInterval(updateClock, 1000);

const rovers = [
  { id: "RVR-01", zone: "North Quad", status: "Active", battery: "88%", temp: "31.4°C", sonar: "142 cm", speed: "1.2 m/s", history: "Last ping 4s ago • Path clear" },
  { id: "RVR-02", zone: "Library West", status: "Charging", battery: "42%", temp: "28.9°C", sonar: "65 cm", speed: "0.0 m/s", history: "Docked at Station B • Est. 38m to full" },
  { id: "RVR-03", zone: "Engineering Lab", status: "Active", battery: "76%", temp: "34.1°C", sonar: "98 cm", speed: "0.9 m/s", history: "Last ping 2s ago • Obstacle avoided" }
];

const tbody = document.getElementById("fltmgt-tbody");
const searchInput = document.getElementById("fltmgt-search");
const detailEl = document.getElementById("fltmgt-detail");
let selectedId = null;

function renderRows(filterText = "") {
  const q = filterText.trim().toLowerCase();
  const filtered = rovers.filter(
    (r) => r.id.toLowerCase().includes(q) || r.zone.toLowerCase().includes(q)
  );

  tbody.innerHTML = "";
  filtered.forEach((rover) => {
    const tr = document.createElement("tr");
    if (rover.id === selectedId) tr.classList.add("selected");

    tr.innerHTML = `
      <td>${rover.id}</td>
      <td>${rover.zone}</td>
      <td>${rover.status}</td>
      <td>${rover.battery}</td>
      <td>${rover.temp}</td>
      <td>${rover.sonar}</td>
      <td>${rover.speed}</td>
    `;

    tr.addEventListener("click", () => {
      selectedId = rover.id;
      renderRows(searchInput.value);
      detailEl.textContent = `${rover.id} (${rover.zone}) — ${rover.history}`;
    });

    tbody.appendChild(tr);
  });
}

searchInput.addEventListener("input", (e) => renderRows(e.target.value));
renderRows();