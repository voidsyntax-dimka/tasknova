(() => {
  'use strict';
  document.getElementById('verify-year').textContent = new Date().getFullYear();
  document.getElementById('verify-submit').addEventListener('click', () => {
    const field = document.getElementById('certificate-id');
    const result = document.getElementById('verify-result');
    const id = field.value.trim();
    const heading = document.createElement('b');
    heading.textContent = 'Live verification is not available yet';
    const message = document.createElement('span');
    message.textContent = id
      ? `Certificate ID “${id}” cannot be checked in this preview. No credential status is being confirmed.`
      : 'Enter a certificate ID to see how the live verification lookup will respond. No credentials can be validated in this preview.';
    result.replaceChildren(heading, message);
    result.classList.add('verify-result-alert');
  });
})();
