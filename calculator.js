
let display = document.querySelector('.calcDisplay');
  let buttons = document.querySelectorAll('button');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      let value = button.value;

    //   C "resets" the display value to none
      if (value === 'C') {
        display.value = '';
        // delete slices off the last character
      } else if (value === 'DEL') {
        display.value = display.value.slice(0, -1);
      } else if (value === '=') {
        // making the calulation with eval function, and making a try catch to notify user in case of error
        try {
          display.value = eval(display.value);
        } catch {
          display.value = 'Error';
        }
        // button presses edit the value of the input display
      } else {
        display.value += value;
      }
    });
  });