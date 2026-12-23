
const rovers = [
    { id: "R-01", zone: "Library", status: "Online", battery: 92, temperature: 31.9, sonar: 109, speed: 1.2 },
    { id: "R-02", zone: "Admin Block", status: "Online", battery: 78, temperature: 35.4, sonar: 83, speed: 1.0 },
    { id: "R-03", zone: "R&D Block", status: "Online", battery: 65, temperature: 37.6, sonar: 143, speed: 1.6 },
    { id: "R-04", zone: "Hostel Gate", status: "Online", battery: 84, temperature: 33.0, sonar: 108, speed: 1.0 },
    { id: "R-05", zone: "Food Court", status: "Online", battery: 48, temperature: 40.2, sonar: 75, speed: 0.7 },
    { id: "R-06", zone: "Sports Arena", status: "Online", battery: 89, temperature: 31.0, sonar: 166, speed: 1.4 }
];


function updateClock() {
    document.getElementById("clock").textContent =
        new Date().toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);


function renderFleet() {
    const body = document.getElementById("fleet-body");
    const searchText = document.getElementById("rover-search").value.toLowerCase();

    body.innerHTML = "";

    rovers.filter(rover =>
        rover.id.toLowerCase().includes(searchText) ||
        rover.zone.toLowerCase().includes(searchText)
    ).forEach((rover, index) => {
        const row = document.createElement("tr");

        if (index === 0 && searchText === "") {
            row.classList.add("selected-row");
        }

        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td>${rover.status}</td>
            <td>${rover.battery}%</td>
            <td>${rover.temperature.toFixed(1)}°C</td>
            <td>${rover.sonar} cm</td>
            <td>${rover.speed.toFixed(1)} m/s</td>
        `;

        row.addEventListener("click", () => {
            document.querySelectorAll("#fleet-body tr").forEach(item =>
                item.classList.remove("selected-row")
            );
            row.classList.add("selected-row");
        });

        body.appendChild(row);
    });
}

document.getElementById("rover-search").addEventListener("input", renderFleet);

function updateDashboard() {
    const online = rovers.filter(rover => rover.status === "Online").length;
    const averageBattery = rovers.reduce((sum, rover) => sum + rover.battery, 0) / rovers.length;

    document.getElementById("online-count").textContent = `${online} / ${rovers.length}`;
    document.getElementById("average-battery").textContent = `${averageBattery.toFixed(0)}%`;
}

updateDashboard();
renderFleet();
