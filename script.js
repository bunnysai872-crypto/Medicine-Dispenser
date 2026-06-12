const alarm = new Audio("alarm.mp3");

let medicines =
JSON.parse(localStorage.getItem("medicines")) || [];

let takenCount =
JSON.parse(localStorage.getItem("takenCount")) || 0;

let history =
JSON.parse(localStorage.getItem("history")) || [];
displayMedicines();

function saveData() {

    localStorage.setItem(
        "medicines",
        JSON.stringify(medicines)
    );

    localStorage.setItem(
        "takenCount",
        JSON.stringify(takenCount)
    );

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );
}

function addMedicine() {

    let medicine =
    document.getElementById("medicine").value;

    let time =
    document.getElementById("time").value;

    if (medicine === "" || time === "") {

        alert("Please fill all fields");
        return;
    }

    medicines.push({
        name: medicine,
        time: time,
        taken: false
    });

    saveData();

    document.getElementById("medicine").value = "";
    document.getElementById("time").value = "";

    displayMedicines();
}

function displayMedicines() {

    let list =
    document.getElementById("list");

    list.innerHTML = "";

    medicines.forEach((med, index) => {

        let li =
        document.createElement("li");

        li.innerHTML = `
        <strong>${med.name}</strong><br>
        Time: ${med.time}<br><br>

        <button onclick="markTaken(${index})">
        Taken
        </button>

        <button onclick="deleteMedicine(${index})">
        Delete
        </button>
        `;

        list.appendChild(li);
    });

    updateStats();
    showNextMedicine();
}

function displayHistory() {

    let historyList =
    document.getElementById("historyList");

    if(!historyList) return;

    historyList.innerHTML = "";

    history.forEach((item) => {

        let li =
        document.createElement("li");

        li.innerHTML =
        `✅ ${item.medicine}<br>
        Taken: ${item.timeTaken}`;

        historyList.appendChild(li);
    });
}

function markTaken(index) {

    takenCount++;

    let now = new Date();

    history.push({
        medicine: medicines[index].name,
        timeTaken: now.toLocaleString()
    });

    alert(
        medicines[index].name +
        " taken successfully!"
    );

    medicines.splice(index, 1);

    saveData();

    displayMedicines();
    displayHistory();
}

function deleteMedicine(index) {

    medicines.splice(index, 1);

    saveData();
    if(
    localStorage.getItem("darkMode")
    === "true"
){
    document.body.classList.add(
        "dark-mode"
    );
}
    displayMedicines();
    displayHistory();
}

function updateStats() {

    document.getElementById("total")
    .innerText = medicines.length;

    document.getElementById("taken")
    .innerText = takenCount;
}

function showNextMedicine() {

    if (medicines.length === 0) {

        document.getElementById("nextMedicine")
        .innerText =
        "No medicines scheduled";

        return;
    }

    let sortedMedicines = [...medicines];

    sortedMedicines.sort((a, b) =>
        a.time.localeCompare(b.time)
    );

    document.getElementById("nextMedicine")
    .innerText =
    sortedMedicines[0].name +
    " at " +
    sortedMedicines[0].time;
}
function toggleDarkMode(){

    document.body.classList.toggle(
        "dark-mode"
    );

    localStorage.setItem(
        "darkMode",
        document.body.classList.contains(
            "dark-mode"
        )
    );
}
// Live Clock
setInterval(() => {

    let now = new Date();

    let clock =
    document.getElementById("clock");

    if (clock) {

        clock.innerText =
        now.toLocaleTimeString();
    }

}, 1000);


// Medicine Reminder
let notifiedMedicines = [];

setInterval(() => {

    let now = new Date();

    let currentTime =
        now.getHours()
        .toString()
        .padStart(2, "0")
        + ":" +
        now.getMinutes()
        .toString()
        .padStart(2, "0");

    medicines.forEach((med, index) => {

        let uniqueId =
        med.name + "_" + med.time;

        if (
            med.time === currentTime &&
            !notifiedMedicines.includes(uniqueId)
        ) {

            notifiedMedicines.push(uniqueId);

            alarm.play();

            let taken = confirm(
                "💊 Time to take: " +
                med.name +
                "\n\nClick OK after taking medicine."
            );

            alarm.pause();
            alarm.currentTime = 0;

            if (taken) {
                markTaken(index);
            }
        }

    });

}, 1000);
function clearAllMedicines(){

    let confirmDelete =
    confirm(
        "Delete all medicines?"
    );

    if(confirmDelete){

        medicines = [];

        saveData();

        displayMedicines();
    }
}