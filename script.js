const display = document.getElementById('display');
const history = document.getElementById('history');

let currentInput = '0';
let shouldReset = false;

function updateDisplay() {
  // Mengubah * menjadi ×, / menjadi ÷, dan . menjadi , saat tampil di layar
  display.value = currentInput
    .replace(/\*/g, '×')
    .replace(/\//g, '÷')
    .replace(/\./g, ',');

  // Mengecilkan ukuran font otomatis jika angka panjang agar pas di iPhone 15
  if (currentInput.length > 10) {
    display.style.fontSize = '38px';
  } else if (currentInput.length > 7) {
    display.style.fontSize = '48px';
  } else {
    display.style.fontSize = '64px';
  }
}

function appendNumber(num) {
  if (currentInput === '0' || shouldReset || currentInput === 'Error') {
    currentInput = num;
    shouldReset = false;
  } else {
    currentInput += num;
  }
  updateDisplay();
}

function appendOperator(op) {
  if (currentInput === 'Error') return;
  shouldReset = false;
  
  const lastChar = currentInput.slice(-1);
  if (['+', '-', '*', '/'].includes(lastChar)) {
    currentInput = currentInput.slice(0, -1) + op;
  } else {
    currentInput += op;
  }
  updateDisplay();
}

function appendDecimal() {
  if (shouldReset || currentInput === 'Error') {
    currentInput = '0.';
    shouldReset = false;
    updateDisplay();
    return;
  }
  const parts = currentInput.split(/[\+\-\*\/]/);
  const lastNumber = parts[parts.length - 1];
  if (!lastNumber.includes('.')) {
    currentInput += '.';
    updateDisplay();
  }
}

function clearDisplay() {
  currentInput = '0';
  history.textContent = '';
  shouldReset = false;
  updateDisplay();
}

function deleteLast() {
  if (shouldReset || currentInput === 'Error' || currentInput.length <= 1) {
    currentInput = '0';
    shouldReset = false;
  } else {
    currentInput = currentInput.slice(0, -1);
  }
  updateDisplay();
}

// Mengubah tanda +/- khusus untuk angka terakhir yang sedang diketik
function toggleSign() {
  if (currentInput === '0' || currentInput === 'Error') return;

  // Cari posisi operator terakhir (+, -, *, /) yang bukan di awal teks
  const operatorMatch = currentInput.match(/[\+\-\*\/](?=[^\+\-\*\/]*$)/);

  if (!operatorMatch) {
    if (currentInput.startsWith('-')) {
      currentInput = currentInput.slice(1);
    } else {
      currentInput = '-' + currentInput;
    }
  } else {
    const lastOperatorIndex = operatorMatch.index;
    const beforeOperator = currentInput.slice(0, lastOperatorIndex + 1);
    let afterOperator = currentInput.slice(lastOperatorIndex + 1);

    if (afterOperator.startsWith('-')) {
      afterOperator = afterOperator.slice(1);
    } else if (afterOperator !== '') {
      afterOperator = '-' + afterOperator;
    }
    currentInput = beforeOperator + afterOperator;
  }
  updateDisplay();
}

// Menghitung persentase dari angka terakhir atau total ekspresi
function applyPercent() {
  if (currentInput === 'Error') return;
  try {
    const result = eval(currentInput);
    if (isNaN(result) || !isFinite(result)) {
      currentInput = 'Error';
    } else {
      const val = result / 100;
      currentInput = String(parseFloat(val.toFixed(10)));
    }
    updateDisplay();
  } catch {
    currentInput = 'Error';
    updateDisplay();
  }
}

// Melakukan perhitungan total ekspresi matematika
function calculate() {
  if (currentInput === 'Error') return;
  try {
    // Format tampilan riwayat menggunakan simbol tradisional sebelum di-eval
    const formatHistory = currentInput
      .replace(/\*/g, '×')
      .replace(/\//g, '÷')
      .replace(/\./g, ',');

    const result = eval(currentInput);
    
    if (!isFinite(result) || isNaN(result)) {
      currentInput = 'Error';
    } else {
      history.textContent = formatHistory + ' =';
      currentInput = String(parseFloat(result.toFixed(10)));
    }
    shouldReset = true;
    updateDisplay();
  } catch {
    currentInput = 'Error';
    shouldReset = true;
    updateDisplay();
  }
}
