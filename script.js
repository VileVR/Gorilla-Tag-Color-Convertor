// Grab sliders, values, and button
const rInput = document.getElementById('r');
const gInput = document.getElementById('g');
const bInput = document.getElementById('b');

const rValue = document.getElementById('rValue');
const gValue = document.getElementById('gValue');
const bValue = document.getElementById('bValue');

const randomBtn = document.getElementById('randomBtn');

[rInput, gInput, bInput].forEach(input => {
    input.addEventListener('input', updateColor);
});

randomBtn.addEventListener('click', generateRandomColor);

function updateColor() {
    let r = clamp(parseInt(rInput.value), 0, 9);
    let g = clamp(parseInt(gInput.value), 0, 9);
    let b = clamp(parseInt(bInput.value), 0, 9);

    // Update numeric values above sliders
    rValue.textContent = r;
    gValue.textContent = g;
    bValue.textContent = b;

    // Easter egg: all 3 are 6
    if (r === 6 && g === 6 && b === 6) {
        document.getElementById('rgbOutput').textContent = '👀';
        document.getElementById('hexOutput').textContent = '';
        document.getElementById('preview').style.backgroundColor = '#666666';
        return;
    }

    let scaledR = Math.round(r / 9 * 255);
    let scaledG = Math.round(g / 9 * 255);
    let scaledB = Math.round(b / 9 * 255);

    let hex = '#' + 
        scaledR.toString(16).padStart(2, '0') +
        scaledG.toString(16).padStart(2, '0') +
        scaledB.toString(16).padStart(2, '0');

    document.getElementById('rgbOutput').textContent = `RGB: (${scaledR}, ${scaledG}, ${scaledB})`;
    document.getElementById('hexOutput').textContent = `Hex: ${hex}`;
    document.getElementById('preview').style.backgroundColor = hex;
}

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

function generateRandomColor() {
    rInput.value = Math.floor(Math.random() * 10);
    gInput.value = Math.floor(Math.random() * 10);
    bInput.value = Math.floor(Math.random() * 10);
    updateColor();
}

// Initialize color
updateColor();
