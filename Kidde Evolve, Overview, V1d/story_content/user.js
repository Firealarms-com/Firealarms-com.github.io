window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  // Check if the custom button styles have already been injected
if (typeof window.customButtonStylesInjected === 'undefined') {
  window.customButtonStylesInjected = false;
}

function injectCustomButtonStyles() {
  // If styles have already been injected, don't do it again
  if (window.customButtonStylesInjected) {
    console.log('Custom button styles have already been injected.');
    return;
  }

  const styleId = 'custom-button-styles';
  let styleTag = document.getElementById(styleId);

  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = styleId;
    document.head.appendChild(styleTag);
  }

  styleTag.textContent = `
/* Hide Previous and Next buttons on quiz slides */
div[data-quiz="true"] #prev.cs-button.btn,
div[data-quiz="true"] #next.cs-button.btn {
  display: none !important;
}

/* Existing styles for Previous button */
#prev.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#prev.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#prev.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#prev.cs-button.btn:hover::after {
  width: 100% !important;
}

#prev.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Submit button */
#submit.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#submit.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#submit.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#submit.cs-button.btn:hover::after {
  width: 100% !important;
}

#submit.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Next button */
#next.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#next.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#next.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#next.cs-button.btn:hover::after {
  width: 100% !important;
}

#next.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Bounce animation */
@keyframes bounce {
  0%, 100% {
    transform: translate(var(--translate-x, 0), var(--translate-y, 0));
  }
  50% {
    transform: translate(var(--translate-x, 0), calc(var(--translate-y, 0) - 10px));
  }
}

#submit.cs-button.btn.bounce,
#next.cs-button.btn.bounce {
  animation: bounce 653ms ease-in-out !important;
}
  `;

  // Set CSS variables for existing transform values
  const buttons = document.querySelectorAll('.cs-button.btn');
  buttons.forEach(button => {
    const computedStyle = window.getComputedStyle(button);
    const transform = computedStyle.transform;
    if (transform && transform !== 'none') {
      const matrix = new DOMMatrix(transform);
      button.style.setProperty('--translate-x', matrix.m41 + 'px');
      button.style.setProperty('--translate-y', matrix.m42 + 'px');
    }
  });

  // Set the flag to indicate that styles have been injected
  window.customButtonStylesInjected = true;
  console.log('Custom button styles have been injected.');

  // Set up mutation observer for next button whenEnabled animation
  const nextButton = document.getElementById('next');
  if (nextButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!nextButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            nextButton.classList.add('bounce');
            setTimeout(() => {
              nextButton.classList.remove('bounce');
              observer.observe(nextButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(nextButton, { attributes: true });
  }

  // Set up mutation observer for submit button whenEnabled animation
  const submitButton = document.getElementById('submit');
  if (submitButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!submitButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            submitButton.classList.add('bounce');
            setTimeout(() => {
              submitButton.classList.remove('bounce');
              observer.observe(submitButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(submitButton, { attributes: true });
  }
}

// Call the function to inject the styles
injectCustomButtonStyles();
}

window.Script2 = function()
{
  // Check if the custom button styles have already been injected
if (typeof window.customButtonStylesInjected === 'undefined') {
  window.customButtonStylesInjected = false;
}

function injectCustomButtonStyles() {
  // If styles have already been injected, don't do it again
  if (window.customButtonStylesInjected) {
    console.log('Custom button styles have already been injected.');
    return;
  }

  const styleId = 'custom-button-styles';
  let styleTag = document.getElementById(styleId);

  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = styleId;
    document.head.appendChild(styleTag);
  }

  styleTag.textContent = `
/* Hide Previous and Next buttons on quiz slides */
div[data-quiz="true"] #prev.cs-button.btn,
div[data-quiz="true"] #next.cs-button.btn {
  display: none !important;
}

/* Existing styles for Previous button */
#prev.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#prev.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#prev.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#prev.cs-button.btn:hover::after {
  width: 100% !important;
}

#prev.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Submit button */
#submit.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#submit.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#submit.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#submit.cs-button.btn:hover::after {
  width: 100% !important;
}

#submit.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Next button */
#next.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#next.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#next.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#next.cs-button.btn:hover::after {
  width: 100% !important;
}

#next.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Bounce animation */
@keyframes bounce {
  0%, 100% {
    transform: translate(var(--translate-x, 0), var(--translate-y, 0));
  }
  50% {
    transform: translate(var(--translate-x, 0), calc(var(--translate-y, 0) - 10px));
  }
}

#submit.cs-button.btn.bounce,
#next.cs-button.btn.bounce {
  animation: bounce 653ms ease-in-out !important;
}
  `;

  // Set CSS variables for existing transform values
  const buttons = document.querySelectorAll('.cs-button.btn');
  buttons.forEach(button => {
    const computedStyle = window.getComputedStyle(button);
    const transform = computedStyle.transform;
    if (transform && transform !== 'none') {
      const matrix = new DOMMatrix(transform);
      button.style.setProperty('--translate-x', matrix.m41 + 'px');
      button.style.setProperty('--translate-y', matrix.m42 + 'px');
    }
  });

  // Set the flag to indicate that styles have been injected
  window.customButtonStylesInjected = true;
  console.log('Custom button styles have been injected.');

  // Set up mutation observer for next button whenEnabled animation
  const nextButton = document.getElementById('next');
  if (nextButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!nextButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            nextButton.classList.add('bounce');
            setTimeout(() => {
              nextButton.classList.remove('bounce');
              observer.observe(nextButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(nextButton, { attributes: true });
  }

  // Set up mutation observer for submit button whenEnabled animation
  const submitButton = document.getElementById('submit');
  if (submitButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!submitButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            submitButton.classList.add('bounce');
            setTimeout(() => {
              submitButton.classList.remove('bounce');
              observer.observe(submitButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(submitButton, { attributes: true });
  }
}

// Call the function to inject the styles
injectCustomButtonStyles();
}

window.Script3 = function()
{
  // Check if the custom button styles have already been injected
if (typeof window.customButtonStylesInjected === 'undefined') {
  window.customButtonStylesInjected = false;
}

function injectCustomButtonStyles() {
  // If styles have already been injected, don't do it again
  if (window.customButtonStylesInjected) {
    console.log('Custom button styles have already been injected.');
    return;
  }

  const styleId = 'custom-button-styles';
  let styleTag = document.getElementById(styleId);

  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = styleId;
    document.head.appendChild(styleTag);
  }

  styleTag.textContent = `
/* Hide Previous and Next buttons on quiz slides */
div[data-quiz="true"] #prev.cs-button.btn,
div[data-quiz="true"] #next.cs-button.btn {
  display: none !important;
}

/* Existing styles for Previous button */
#prev.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#prev.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#prev.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#prev.cs-button.btn:hover::after {
  width: 100% !important;
}

#prev.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Submit button */
#submit.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#submit.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#submit.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#submit.cs-button.btn:hover::after {
  width: 100% !important;
}

#submit.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Next button */
#next.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#next.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#next.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#next.cs-button.btn:hover::after {
  width: 100% !important;
}

#next.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Bounce animation */
@keyframes bounce {
  0%, 100% {
    transform: translate(var(--translate-x, 0), var(--translate-y, 0));
  }
  50% {
    transform: translate(var(--translate-x, 0), calc(var(--translate-y, 0) - 10px));
  }
}

#submit.cs-button.btn.bounce,
#next.cs-button.btn.bounce {
  animation: bounce 653ms ease-in-out !important;
}
  `;

  // Set CSS variables for existing transform values
  const buttons = document.querySelectorAll('.cs-button.btn');
  buttons.forEach(button => {
    const computedStyle = window.getComputedStyle(button);
    const transform = computedStyle.transform;
    if (transform && transform !== 'none') {
      const matrix = new DOMMatrix(transform);
      button.style.setProperty('--translate-x', matrix.m41 + 'px');
      button.style.setProperty('--translate-y', matrix.m42 + 'px');
    }
  });

  // Set the flag to indicate that styles have been injected
  window.customButtonStylesInjected = true;
  console.log('Custom button styles have been injected.');

  // Set up mutation observer for next button whenEnabled animation
  const nextButton = document.getElementById('next');
  if (nextButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!nextButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            nextButton.classList.add('bounce');
            setTimeout(() => {
              nextButton.classList.remove('bounce');
              observer.observe(nextButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(nextButton, { attributes: true });
  }

  // Set up mutation observer for submit button whenEnabled animation
  const submitButton = document.getElementById('submit');
  if (submitButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!submitButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            submitButton.classList.add('bounce');
            setTimeout(() => {
              submitButton.classList.remove('bounce');
              observer.observe(submitButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(submitButton, { attributes: true });
  }
}

// Call the function to inject the styles
injectCustomButtonStyles();
}

window.Script4 = function()
{
  // Check if the custom button styles have already been injected
if (typeof window.customButtonStylesInjected === 'undefined') {
  window.customButtonStylesInjected = false;
}

function injectCustomButtonStyles() {
  // If styles have already been injected, don't do it again
  if (window.customButtonStylesInjected) {
    console.log('Custom button styles have already been injected.');
    return;
  }

  const styleId = 'custom-button-styles';
  let styleTag = document.getElementById(styleId);

  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = styleId;
    document.head.appendChild(styleTag);
  }

  styleTag.textContent = `
/* Hide Previous and Next buttons on quiz slides */
div[data-quiz="true"] #prev.cs-button.btn,
div[data-quiz="true"] #next.cs-button.btn {
  display: none !important;
}

/* Existing styles for Previous button */
#prev.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#prev.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#prev.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#prev.cs-button.btn:hover::after {
  width: 100% !important;
}

#prev.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Submit button */
#submit.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#submit.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#submit.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#submit.cs-button.btn:hover::after {
  width: 100% !important;
}

#submit.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Next button */
#next.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#next.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#next.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#next.cs-button.btn:hover::after {
  width: 100% !important;
}

#next.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Bounce animation */
@keyframes bounce {
  0%, 100% {
    transform: translate(var(--translate-x, 0), var(--translate-y, 0));
  }
  50% {
    transform: translate(var(--translate-x, 0), calc(var(--translate-y, 0) - 10px));
  }
}

#submit.cs-button.btn.bounce,
#next.cs-button.btn.bounce {
  animation: bounce 653ms ease-in-out !important;
}
  `;

  // Set CSS variables for existing transform values
  const buttons = document.querySelectorAll('.cs-button.btn');
  buttons.forEach(button => {
    const computedStyle = window.getComputedStyle(button);
    const transform = computedStyle.transform;
    if (transform && transform !== 'none') {
      const matrix = new DOMMatrix(transform);
      button.style.setProperty('--translate-x', matrix.m41 + 'px');
      button.style.setProperty('--translate-y', matrix.m42 + 'px');
    }
  });

  // Set the flag to indicate that styles have been injected
  window.customButtonStylesInjected = true;
  console.log('Custom button styles have been injected.');

  // Set up mutation observer for next button whenEnabled animation
  const nextButton = document.getElementById('next');
  if (nextButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!nextButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            nextButton.classList.add('bounce');
            setTimeout(() => {
              nextButton.classList.remove('bounce');
              observer.observe(nextButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(nextButton, { attributes: true });
  }

  // Set up mutation observer for submit button whenEnabled animation
  const submitButton = document.getElementById('submit');
  if (submitButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!submitButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            submitButton.classList.add('bounce');
            setTimeout(() => {
              submitButton.classList.remove('bounce');
              observer.observe(submitButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(submitButton, { attributes: true });
  }
}

// Call the function to inject the styles
injectCustomButtonStyles();
}

window.Script5 = function()
{
  // Check if the custom button styles have already been injected
if (typeof window.customButtonStylesInjected === 'undefined') {
  window.customButtonStylesInjected = false;
}

function injectCustomButtonStyles() {
  // If styles have already been injected, don't do it again
  if (window.customButtonStylesInjected) {
    console.log('Custom button styles have already been injected.');
    return;
  }

  const styleId = 'custom-button-styles';
  let styleTag = document.getElementById(styleId);

  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = styleId;
    document.head.appendChild(styleTag);
  }

  styleTag.textContent = `
/* Hide Previous and Next buttons on quiz slides */
div[data-quiz="true"] #prev.cs-button.btn,
div[data-quiz="true"] #next.cs-button.btn {
  display: none !important;
}

/* Existing styles for Previous button */
#prev.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#prev.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#prev.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#prev.cs-button.btn:hover::after {
  width: 100% !important;
}

#prev.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Submit button */
#submit.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#submit.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#submit.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#submit.cs-button.btn:hover::after {
  width: 100% !important;
}

#submit.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Next button */
#next.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#next.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#next.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#next.cs-button.btn:hover::after {
  width: 100% !important;
}

#next.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Bounce animation */
@keyframes bounce {
  0%, 100% {
    transform: translate(var(--translate-x, 0), var(--translate-y, 0));
  }
  50% {
    transform: translate(var(--translate-x, 0), calc(var(--translate-y, 0) - 10px));
  }
}

#submit.cs-button.btn.bounce,
#next.cs-button.btn.bounce {
  animation: bounce 653ms ease-in-out !important;
}
  `;

  // Set CSS variables for existing transform values
  const buttons = document.querySelectorAll('.cs-button.btn');
  buttons.forEach(button => {
    const computedStyle = window.getComputedStyle(button);
    const transform = computedStyle.transform;
    if (transform && transform !== 'none') {
      const matrix = new DOMMatrix(transform);
      button.style.setProperty('--translate-x', matrix.m41 + 'px');
      button.style.setProperty('--translate-y', matrix.m42 + 'px');
    }
  });

  // Set the flag to indicate that styles have been injected
  window.customButtonStylesInjected = true;
  console.log('Custom button styles have been injected.');

  // Set up mutation observer for next button whenEnabled animation
  const nextButton = document.getElementById('next');
  if (nextButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!nextButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            nextButton.classList.add('bounce');
            setTimeout(() => {
              nextButton.classList.remove('bounce');
              observer.observe(nextButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(nextButton, { attributes: true });
  }

  // Set up mutation observer for submit button whenEnabled animation
  const submitButton = document.getElementById('submit');
  if (submitButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!submitButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            submitButton.classList.add('bounce');
            setTimeout(() => {
              submitButton.classList.remove('bounce');
              observer.observe(submitButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(submitButton, { attributes: true });
  }
}

// Call the function to inject the styles
injectCustomButtonStyles();
}

window.Script6 = function()
{
  // Check if the custom button styles have already been injected
if (typeof window.customButtonStylesInjected === 'undefined') {
  window.customButtonStylesInjected = false;
}

function injectCustomButtonStyles() {
  // If styles have already been injected, don't do it again
  if (window.customButtonStylesInjected) {
    console.log('Custom button styles have already been injected.');
    return;
  }

  const styleId = 'custom-button-styles';
  let styleTag = document.getElementById(styleId);

  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = styleId;
    document.head.appendChild(styleTag);
  }

  styleTag.textContent = `
/* Hide Previous and Next buttons on quiz slides */
div[data-quiz="true"] #prev.cs-button.btn,
div[data-quiz="true"] #next.cs-button.btn {
  display: none !important;
}

/* Existing styles for Previous button */
#prev.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#prev.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#prev.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#prev.cs-button.btn:hover::after {
  width: 100% !important;
}

#prev.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Submit button */
#submit.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#submit.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#submit.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#submit.cs-button.btn:hover::after {
  width: 100% !important;
}

#submit.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Next button */
#next.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#next.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#next.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#next.cs-button.btn:hover::after {
  width: 100% !important;
}

#next.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Bounce animation */
@keyframes bounce {
  0%, 100% {
    transform: translate(var(--translate-x, 0), var(--translate-y, 0));
  }
  50% {
    transform: translate(var(--translate-x, 0), calc(var(--translate-y, 0) - 10px));
  }
}

#submit.cs-button.btn.bounce,
#next.cs-button.btn.bounce {
  animation: bounce 653ms ease-in-out !important;
}
  `;

  // Set CSS variables for existing transform values
  const buttons = document.querySelectorAll('.cs-button.btn');
  buttons.forEach(button => {
    const computedStyle = window.getComputedStyle(button);
    const transform = computedStyle.transform;
    if (transform && transform !== 'none') {
      const matrix = new DOMMatrix(transform);
      button.style.setProperty('--translate-x', matrix.m41 + 'px');
      button.style.setProperty('--translate-y', matrix.m42 + 'px');
    }
  });

  // Set the flag to indicate that styles have been injected
  window.customButtonStylesInjected = true;
  console.log('Custom button styles have been injected.');

  // Set up mutation observer for next button whenEnabled animation
  const nextButton = document.getElementById('next');
  if (nextButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!nextButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            nextButton.classList.add('bounce');
            setTimeout(() => {
              nextButton.classList.remove('bounce');
              observer.observe(nextButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(nextButton, { attributes: true });
  }

  // Set up mutation observer for submit button whenEnabled animation
  const submitButton = document.getElementById('submit');
  if (submitButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!submitButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            submitButton.classList.add('bounce');
            setTimeout(() => {
              submitButton.classList.remove('bounce');
              observer.observe(submitButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(submitButton, { attributes: true });
  }
}

// Call the function to inject the styles
injectCustomButtonStyles();
}

window.Script7 = function()
{
  // Check if the custom button styles have already been injected
if (typeof window.customButtonStylesInjected === 'undefined') {
  window.customButtonStylesInjected = false;
}

function injectCustomButtonStyles() {
  // If styles have already been injected, don't do it again
  if (window.customButtonStylesInjected) {
    console.log('Custom button styles have already been injected.');
    return;
  }

  const styleId = 'custom-button-styles';
  let styleTag = document.getElementById(styleId);

  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = styleId;
    document.head.appendChild(styleTag);
  }

  styleTag.textContent = `
/* Hide Previous and Next buttons on quiz slides */
div[data-quiz="true"] #prev.cs-button.btn,
div[data-quiz="true"] #next.cs-button.btn {
  display: none !important;
}

/* Existing styles for Previous button */
#prev.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#prev.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#prev.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#prev.cs-button.btn:hover::after {
  width: 100% !important;
}

#prev.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Submit button */
#submit.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#submit.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#submit.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#submit.cs-button.btn:hover::after {
  width: 100% !important;
}

#submit.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Next button */
#next.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#next.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#next.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#next.cs-button.btn:hover::after {
  width: 100% !important;
}

#next.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Bounce animation */
@keyframes bounce {
  0%, 100% {
    transform: translate(var(--translate-x, 0), var(--translate-y, 0));
  }
  50% {
    transform: translate(var(--translate-x, 0), calc(var(--translate-y, 0) - 10px));
  }
}

#submit.cs-button.btn.bounce,
#next.cs-button.btn.bounce {
  animation: bounce 653ms ease-in-out !important;
}
  `;

  // Set CSS variables for existing transform values
  const buttons = document.querySelectorAll('.cs-button.btn');
  buttons.forEach(button => {
    const computedStyle = window.getComputedStyle(button);
    const transform = computedStyle.transform;
    if (transform && transform !== 'none') {
      const matrix = new DOMMatrix(transform);
      button.style.setProperty('--translate-x', matrix.m41 + 'px');
      button.style.setProperty('--translate-y', matrix.m42 + 'px');
    }
  });

  // Set the flag to indicate that styles have been injected
  window.customButtonStylesInjected = true;
  console.log('Custom button styles have been injected.');

  // Set up mutation observer for next button whenEnabled animation
  const nextButton = document.getElementById('next');
  if (nextButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!nextButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            nextButton.classList.add('bounce');
            setTimeout(() => {
              nextButton.classList.remove('bounce');
              observer.observe(nextButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(nextButton, { attributes: true });
  }

  // Set up mutation observer for submit button whenEnabled animation
  const submitButton = document.getElementById('submit');
  if (submitButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!submitButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            submitButton.classList.add('bounce');
            setTimeout(() => {
              submitButton.classList.remove('bounce');
              observer.observe(submitButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(submitButton, { attributes: true });
  }
}

// Call the function to inject the styles
injectCustomButtonStyles();
}

window.Script8 = function()
{
  // Check if the custom button styles have already been injected
if (typeof window.customButtonStylesInjected === 'undefined') {
  window.customButtonStylesInjected = false;
}

function injectCustomButtonStyles() {
  // If styles have already been injected, don't do it again
  if (window.customButtonStylesInjected) {
    console.log('Custom button styles have already been injected.');
    return;
  }

  const styleId = 'custom-button-styles';
  let styleTag = document.getElementById(styleId);

  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = styleId;
    document.head.appendChild(styleTag);
  }

  styleTag.textContent = `
/* Hide Previous and Next buttons on quiz slides */
div[data-quiz="true"] #prev.cs-button.btn,
div[data-quiz="true"] #next.cs-button.btn {
  display: none !important;
}

/* Existing styles for Previous button */
#prev.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#prev.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#prev.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#prev.cs-button.btn:hover::after {
  width: 100% !important;
}

#prev.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Submit button */
#submit.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#submit.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#submit.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#submit.cs-button.btn:hover::after {
  width: 100% !important;
}

#submit.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Next button */
#next.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#next.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#next.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#next.cs-button.btn:hover::after {
  width: 100% !important;
}

#next.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Bounce animation */
@keyframes bounce {
  0%, 100% {
    transform: translate(var(--translate-x, 0), var(--translate-y, 0));
  }
  50% {
    transform: translate(var(--translate-x, 0), calc(var(--translate-y, 0) - 10px));
  }
}

#submit.cs-button.btn.bounce,
#next.cs-button.btn.bounce {
  animation: bounce 653ms ease-in-out !important;
}
  `;

  // Set CSS variables for existing transform values
  const buttons = document.querySelectorAll('.cs-button.btn');
  buttons.forEach(button => {
    const computedStyle = window.getComputedStyle(button);
    const transform = computedStyle.transform;
    if (transform && transform !== 'none') {
      const matrix = new DOMMatrix(transform);
      button.style.setProperty('--translate-x', matrix.m41 + 'px');
      button.style.setProperty('--translate-y', matrix.m42 + 'px');
    }
  });

  // Set the flag to indicate that styles have been injected
  window.customButtonStylesInjected = true;
  console.log('Custom button styles have been injected.');

  // Set up mutation observer for next button whenEnabled animation
  const nextButton = document.getElementById('next');
  if (nextButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!nextButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            nextButton.classList.add('bounce');
            setTimeout(() => {
              nextButton.classList.remove('bounce');
              observer.observe(nextButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(nextButton, { attributes: true });
  }

  // Set up mutation observer for submit button whenEnabled animation
  const submitButton = document.getElementById('submit');
  if (submitButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!submitButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            submitButton.classList.add('bounce');
            setTimeout(() => {
              submitButton.classList.remove('bounce');
              observer.observe(submitButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(submitButton, { attributes: true });
  }
}

// Call the function to inject the styles
injectCustomButtonStyles();
}

window.Script9 = function()
{
  // Check if the custom button styles have already been injected
if (typeof window.customButtonStylesInjected === 'undefined') {
  window.customButtonStylesInjected = false;
}

function injectCustomButtonStyles() {
  // If styles have already been injected, don't do it again
  if (window.customButtonStylesInjected) {
    console.log('Custom button styles have already been injected.');
    return;
  }

  const styleId = 'custom-button-styles';
  let styleTag = document.getElementById(styleId);

  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = styleId;
    document.head.appendChild(styleTag);
  }

  styleTag.textContent = `
/* Hide Previous and Next buttons on quiz slides */
div[data-quiz="true"] #prev.cs-button.btn,
div[data-quiz="true"] #next.cs-button.btn {
  display: none !important;
}

/* Existing styles for Previous button */
#prev.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#prev.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#prev.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#prev.cs-button.btn:hover::after {
  width: 100% !important;
}

#prev.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Submit button */
#submit.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#submit.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#submit.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#submit.cs-button.btn:hover::after {
  width: 100% !important;
}

#submit.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Next button */
#next.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#next.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#next.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#next.cs-button.btn:hover::after {
  width: 100% !important;
}

#next.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Bounce animation */
@keyframes bounce {
  0%, 100% {
    transform: translate(var(--translate-x, 0), var(--translate-y, 0));
  }
  50% {
    transform: translate(var(--translate-x, 0), calc(var(--translate-y, 0) - 10px));
  }
}

#submit.cs-button.btn.bounce,
#next.cs-button.btn.bounce {
  animation: bounce 653ms ease-in-out !important;
}
  `;

  // Set CSS variables for existing transform values
  const buttons = document.querySelectorAll('.cs-button.btn');
  buttons.forEach(button => {
    const computedStyle = window.getComputedStyle(button);
    const transform = computedStyle.transform;
    if (transform && transform !== 'none') {
      const matrix = new DOMMatrix(transform);
      button.style.setProperty('--translate-x', matrix.m41 + 'px');
      button.style.setProperty('--translate-y', matrix.m42 + 'px');
    }
  });

  // Set the flag to indicate that styles have been injected
  window.customButtonStylesInjected = true;
  console.log('Custom button styles have been injected.');

  // Set up mutation observer for next button whenEnabled animation
  const nextButton = document.getElementById('next');
  if (nextButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!nextButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            nextButton.classList.add('bounce');
            setTimeout(() => {
              nextButton.classList.remove('bounce');
              observer.observe(nextButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(nextButton, { attributes: true });
  }

  // Set up mutation observer for submit button whenEnabled animation
  const submitButton = document.getElementById('submit');
  if (submitButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!submitButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            submitButton.classList.add('bounce');
            setTimeout(() => {
              submitButton.classList.remove('bounce');
              observer.observe(submitButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(submitButton, { attributes: true });
  }
}

// Call the function to inject the styles
injectCustomButtonStyles();
}

window.Script10 = function()
{
  // Check if the custom button styles have already been injected
if (typeof window.customButtonStylesInjected === 'undefined') {
  window.customButtonStylesInjected = false;
}

function injectCustomButtonStyles() {
  // If styles have already been injected, don't do it again
  if (window.customButtonStylesInjected) {
    console.log('Custom button styles have already been injected.');
    return;
  }

  const styleId = 'custom-button-styles';
  let styleTag = document.getElementById(styleId);

  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = styleId;
    document.head.appendChild(styleTag);
  }

  styleTag.textContent = `
/* Hide Previous and Next buttons on quiz slides */
div[data-quiz="true"] #prev.cs-button.btn,
div[data-quiz="true"] #next.cs-button.btn {
  display: none !important;
}

/* Existing styles for Previous button */
#prev.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#prev.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#prev.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#prev.cs-button.btn:hover::after {
  width: 100% !important;
}

#prev.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Submit button */
#submit.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#submit.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#submit.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#submit.cs-button.btn:hover::after {
  width: 100% !important;
}

#submit.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Existing styles for Next button */
#next.cs-button.btn {
  border-radius: 0px !important;
  border: 4px solid #404040 !important;
  background-color: #ffffff !important;
  overflow: hidden !important;
  transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
}

#next.cs-button.btn .text {
  color: #404040 !important;
  transition: color 0.5s cubic-bezier(0.25, 1, 0.5, 1) !important;
  position: relative !important;
  z-index: 1 !important;
}

#next.cs-button.btn::after {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 0 !important;
  height: 100% !important;
  background: linear-gradient(to right, #404040, #404040) !important;
  transition: width 0.25s ease-out !important;
  z-index: 0 !important;
}

#next.cs-button.btn:hover::after {
  width: 100% !important;
}

#next.cs-button.btn:hover .text {
  color: #ffffff !important;
}

/* Bounce animation */
@keyframes bounce {
  0%, 100% {
    transform: translate(var(--translate-x, 0), var(--translate-y, 0));
  }
  50% {
    transform: translate(var(--translate-x, 0), calc(var(--translate-y, 0) - 10px));
  }
}

#submit.cs-button.btn.bounce,
#next.cs-button.btn.bounce {
  animation: bounce 653ms ease-in-out !important;
}
  `;

  // Set CSS variables for existing transform values
  const buttons = document.querySelectorAll('.cs-button.btn');
  buttons.forEach(button => {
    const computedStyle = window.getComputedStyle(button);
    const transform = computedStyle.transform;
    if (transform && transform !== 'none') {
      const matrix = new DOMMatrix(transform);
      button.style.setProperty('--translate-x', matrix.m41 + 'px');
      button.style.setProperty('--translate-y', matrix.m42 + 'px');
    }
  });

  // Set the flag to indicate that styles have been injected
  window.customButtonStylesInjected = true;
  console.log('Custom button styles have been injected.');

  // Set up mutation observer for next button whenEnabled animation
  const nextButton = document.getElementById('next');
  if (nextButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!nextButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            nextButton.classList.add('bounce');
            setTimeout(() => {
              nextButton.classList.remove('bounce');
              observer.observe(nextButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(nextButton, { attributes: true });
  }

  // Set up mutation observer for submit button whenEnabled animation
  const submitButton = document.getElementById('submit');
  if (submitButton) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (!submitButton.classList.contains('cs-disabled')) {
            observer.disconnect();
            submitButton.classList.add('bounce');
            setTimeout(() => {
              submitButton.classList.remove('bounce');
              observer.observe(submitButton, { attributes: true });
            }, 653);
          }
        }
      });
    });

    observer.observe(submitButton, { attributes: true });
  }
}

// Call the function to inject the styles
injectCustomButtonStyles();
}

};
