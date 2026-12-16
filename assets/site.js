for (const button of document.querySelectorAll('.copy')) {
  if (!navigator.clipboard?.writeText) continue;
  button.hidden = false;
  const email = button.previousElementSibling;
  const feedback = button.nextElementSibling;
  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      feedback.textContent = 'Email copied';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(email);
      feedback.textContent = 'Select Copy to copy the address';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { feedback.textContent = ''; }, 2500);
  });
}

const angle = document.querySelector('#angle');
if (angle) {
  const slack = document.querySelector("#slack");
  const box = document.querySelector('#box');
  const corners = document.querySelectorAll('.corner');
  const center = document.querySelector('#center');
  const updatePacking = () => {
    const degrees = angle.valueAsNumber;
    const radians = degrees * Math.PI / 180;
    // At contact, the projection of the inner corner on the rotated axis is 1/2.
    const side = 2 + 1 / (Math.sin(radians) + Math.cos(radians)) + slack.valueAsNumber;
    document.querySelector("#space").value = slack.valueAsNumber.toFixed(2);
    const radius = 50 * side;
    for (const axis of ['x', 'y']) box.setAttribute(axis, -radius);
    for (const size of ['width', 'height']) box.setAttribute(size, 2 * radius);
    corners.forEach((rect, i) => {
      rect.setAttribute('x', i % 2 ? radius - 100 : -radius);
      rect.setAttribute('y', i >= 2 ? radius - 100 : -radius);
    });
    center.setAttribute('transform', 'rotate(' + degrees + ')');
    document.querySelector('#degrees').value = degrees + '°';
    document.querySelector('#side').value = side.toFixed(3);
    angle.setAttribute('aria-valuetext', degrees + ' degrees');
  };
  slack.addEventListener("input", updatePacking);
  angle.addEventListener('input', updatePacking);
  updatePacking();
  angle.parentElement.hidden = false;
}
