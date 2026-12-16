const choices = document.querySelector('.choices');
const buttons = choices.querySelectorAll('button');
function selectCase(selected) {
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
    document.getElementById(button.getAttribute('aria-controls')).hidden = button !== selected;
  }
}
buttons.forEach(button => button.addEventListener('click', () => selectCase(button)));
selectCase(buttons[0]);
choices.hidden = false;

const blurInput = document.querySelector('#blur');
function updateChart() {
  const radius = blurInput.valueAsNumber.toFixed(2);
  document.querySelector('#soften feGaussianBlur').setAttribute('stdDeviation', radius);
  document.querySelector('#radius').value = radius + ' px';
  blurInput.setAttribute('aria-valuetext', radius + ' pixels');
}
blurInput.addEventListener('input', updateChart);
updateChart();
blurInput.parentElement.hidden = false;

const sectionLinks = [...document.querySelectorAll('.sections a')];
const targets = sectionLinks.map(link => document.querySelector(link.hash));
let current = -1;
function markSection() {
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const index = atEnd ? targets.length - 1 :
    Math.max(0, targets.findLastIndex(target => target.getBoundingClientRect().top <= 110));
  if (current === index) return;
  current = index;
  for (const link of sectionLinks) link.removeAttribute('aria-current');
  sectionLinks[index].setAttribute('aria-current', 'location');
}
window.addEventListener('scroll', markSection, {passive: true});
window.addEventListener('resize', markSection);
window.addEventListener('load', markSection);
markSection();
