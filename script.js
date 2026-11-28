
const palette = document.getElementById("palette");
const generateBtn = document.getElementById("generateBtn");
const message = document.getElementById("message");

function generateColor() {
    const characters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += characters[Math.floor(Math.random() * 16)];
    }

    return color;
}

function generatePalette() {
    palette.innerHTML = "";

    for (let i = 0; i < 5; i++) {
        const colorCode = generateColor();

        const colorBox = document.createElement("div");
        colorBox.className = "color-box";

        const color = document.createElement("div");
        color.className = "color";
        color.style.backgroundColor = colorCode;

        const hexCode = document.createElement("div");
        hexCode.className = "hex-code";
        hexCode.textContent = colorCode;

        async function copyColor() {
            try {
                await navigator.clipboard.writeText(colorCode);
                message.textContent = colorCode + " copied!";
            } catch (error) {
                message.textContent = "Unable to copy. Please try again.";
            }
        }

        color.addEventListener("click", copyColor);
        hexCode.addEventListener("click", copyColor);

        colorBox.appendChild(color);
        colorBox.appendChild(hexCode);
        palette.appendChild(colorBox);
    }

    message.textContent = "";
}

generateBtn.addEventListener("click", generatePalette);

generatePalette();
