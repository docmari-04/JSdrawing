const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shape = document.getElementById("shape");
const color = document.getElementById("color");
const width = document.getElementById("width");
const widthValue = document.getElementById("widthValue");

const clearBtn = document.getElementById("clear");
const eraseBtn = document.getElementById("erase");

let drawing = false;
let startX, startY;
let selectedShape = "line";
let erasing = false;
let snapshot;

function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

shape.addEventListener("change", () => {
    selectedShape = shape.value;
    erasing = false;
});

width.addEventListener("input", () => {
    widthValue.textContent = width.value;
});

canvas.addEventListener("pointerdown", (e) => {
    drawing = true;

    const pos = getPosition(e);
    startX = pos.x;
    startY = pos.y;

    snapshot = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );

    canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener("pointermove", (e) => {
    if (!drawing) return;

    const pos = getPosition(e);

    ctx.putImageData(snapshot, 0, 0);

    ctx.beginPath();

    ctx.strokeStyle = erasing ? "#ffffff" : color.value;
    ctx.lineWidth = erasing ? 25 : Number(width.value);
    ctx.lineCap = "round";

    if (selectedShape === "line" || erasing) {
        ctx.moveTo(startX, startY);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    }

    else if (selectedShape === "rectangle") {
        ctx.strokeRect(
            startX,
            startY,
            pos.x - startX,
            pos.y - startY
        );
    }

    else if (selectedShape === "circle") {
        const radius = Math.sqrt(
            Math.pow(pos.x - startX, 2) +
            Math.pow(pos.y - startY, 2)
        );

        ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        ctx.stroke();
    }
});

function stopDrawing() {
    drawing = false;
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("pointerleave", stopDrawing);

eraseBtn.addEventListener("click", () => {
    erasing = !erasing;
    eraseBtn.textContent = erasing ? "Eraser ON" : "Eraser";
});

clearBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});