// ===== عناصر الصفحة =====
const currentDisplay = document.getElementById('current');
const previousDisplay = document.getElementById('previous');
const buttons = document.querySelectorAll('button');

// ===== المتغيرات اللي كتخزن الحالة =====
let currentValue = '0';      // الرقم اللي كيبان دابا
let previousValue = '';      // الرقم السابق
let operator = null;         // العملية المختارة (+, -, ×, ÷)
let shouldResetScreen = false; // واش خاص الشاشة تتمسح مع الرقم الجاي

// ===== تحديث الشاشة =====
function updateDisplay() {
  currentDisplay.textContent = currentValue;
  previousDisplay.textContent = previousValue;
}

// ===== ملي تكبس على رقم =====
function appendNumber(number) {
  if (shouldResetScreen) {
    currentValue = '';
    shouldResetScreen = false;
  }

  // نمنعو نزيدو زوج نقط عشرية
  if (number === '.' && currentValue.includes('.')) return;

  // نبدلو "0" بالرقم الجديد بدل ما نزيدو 0 قبلو
  if (currentValue === '0' && number !== '.') {
    currentValue = number;
  } else {
    currentValue += number;
  }

  updateDisplay();
}

// ===== ملي تكبس على عملية (+ - × ÷) =====
function chooseOperator(op) {
  if (currentValue === '') return;

  // إلا كان عندنا عملية سابقة معلقة، نديرو الحساب قبل
  if (previousValue !== '') {
    calculate();
  }

  operator = op;
  previousValue = `${currentValue} ${op}`;
  shouldResetScreen = true;
  updateDisplay();
}

// ===== الحساب =====
function calculate() {
  let result;
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);

  if (isNaN(prev) || isNaN(current)) return;

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '×':
      result = prev * current;
      break;
    case '÷':
      if (current === 0) {
        currentValue = 'Erreur';
        previousValue = '';
        operator = null;
        updateDisplay();
        return;
      }
      result = prev / current;
      break;
    default:
      return;
  }

  // نقربو النتيجة باش ما تطولش بزاف (max 8 أرقام بعد الفاصلة)
  currentValue = parseFloat(result.toFixed(8)).toString();
  previousValue = '';
  operator = null;
  shouldResetScreen = true;
  updateDisplay();
}

// ===== مسح كلشي (AC) =====
function clearAll() {
  currentValue = '0';
  previousValue = '';
  operator = null;
  updateDisplay();
}

// ===== +/- (تبديل الإشارة) =====
function toggleSign() {
  currentValue = (parseFloat(currentValue) * -1).toString();
  updateDisplay();
}

// ===== النسبة المئوية % =====
function percentage() {
  currentValue = (parseFloat(currentValue) / 100).toString();
  updateDisplay();
}

// ===== ربط كل زر بالفعل ديالو =====
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (button.classList.contains('btn-number')) {
      appendNumber(value);
    } else if (button.classList.contains('btn-operator')) {
      chooseOperator(value);
    } else if (button.id === 'equals') {
      calculate();
    } else if (button.id === 'clear') {
      clearAll();
    } else if (button.id === 'sign') {
      toggleSign();
    } else if (button.id === 'percent') {
      percentage();
    }
  });
});

// ===== دعم لوحة المفاتيح (Keyboard) =====
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
  if (e.key === '.') appendNumber('.');
  if (e.key === '+') chooseOperator('+');
  if (e.key === '-') chooseOperator('-');
  if (e.key === '*') chooseOperator('×');
  if (e.key === '/') { e.preventDefault(); chooseOperator('÷'); }
  if (e.key === 'Enter' || e.key === '=') calculate();
  if (e.key === 'Escape') clearAll();
});

// عرض أولي
updateDisplay();