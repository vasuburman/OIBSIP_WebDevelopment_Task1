var display = document.getElementById('display');


function appendToDisplay(value) {

  display.classList.remove('error');

  if (display.value === '0' || display.value === '') {
    display.value = value;
  } else {
    display.value += value;
  }
}


function clearDisplay() {
  display.value = '';
  display.classList.remove('error');
}


function deleteLast() {
  display.value = display.value.slice(0, -1);
}


function calculate() {

  if (display.value === '') {
    return;
  }

  try {

    var result = eval(display.value);

    if (result === undefined || isNaN(result)) {
      showError();
    } else {
      display.value = result;
    }

  } catch (error) {
    showError();
  }
}


function showError() {
  display.value = 'Error';
  display.classList.add('error');
}


document.addEventListener('keydown', function(event) {

  // Number keys 0 to 9
  if (event.key >= '0' && event.key <= '9') {
    appendToDisplay(event.key);
  }

  // Operator keys
  if (event.key === '+') { appendToDisplay('+'); }
  if (event.key === '-') { appendToDisplay('-'); }
  if (event.key === '*') { appendToDisplay('*'); }

  // Prevent browser from doing its default action for /
  if (event.key === '/') {
    event.preventDefault();
    appendToDisplay('/');
  }

  if (event.key === '%') { appendToDisplay('%'); }
  if (event.key === '.') { appendToDisplay('.'); }

  if (event.key === 'Enter') { calculate(); }

  if (event.key === 'Backspace') { deleteLast(); }

  if (event.key === 'Escape') { clearDisplay(); }

});