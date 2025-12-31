let circleContainer = document.getElementById("circleContainer");
let circleCount = document.getElementById("circleCount");
let selectedCount = document.getElementById("selectedCount");

let totalCircles = 0;
let selectedCircles = 0;

function addCircle() {
    let circle = document.createElement("div");
    circle.classList.add("circle");

    circle.addEventListener("click", function () {
        circle.classList.toggle("selected");

        if (circle.classList.contains("selected")) {
            selectedCircles++;
        } else {
            selectedCircles--;
        }

        selectedCount.textContent = selectedCircles;
    });

    circleContainer.appendChild(circle);
    totalCircles++;
    circleCount.textContent = totalCircles;
}

function deleteSelected() {
    let selected = document.querySelectorAll(".circle.selected");

    if (selected.length === 0) return;

    selected.forEach(circle => {
        circle.classList.add("removing");

        setTimeout(() => {
            circle.remove();
        }, 300);
    });

    totalCircles -= selected.length;
    selectedCircles = 0;

    circleCount.textContent = totalCircles;
    selectedCount.textContent = selectedCircles;
}
