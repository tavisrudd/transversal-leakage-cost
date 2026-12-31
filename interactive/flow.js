const PUBLIC=false;

if (PUBLIC) document.querySelector('#theorem-link').href = '../../read/#thm:budgets';
const theme = localStorage.getItem('theme')
  ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'carbon' : 'atlas');
document.documentElement.dataset.theme = theme;

const measures = [...document.querySelectorAll('#measure button')];
let minimizeMean = true;
const frequency = document.querySelector('#frequency');
const stems = document.querySelector('#stems');
const readout = document.querySelector('#readout');

function updateDeficits() {
  const selected = Number(frequency.value);
  const deficit = k => minimizeMean ? 1 - (-1) ** k : Math.PI / 2;

  stems.innerHTML = Array.from({length: 10}, (_, i) => {
    const k = i + 1;
    const x = 44 + i * 30;
    const y = 124 - 50 * deficit(k);
    const highlight = k === selected ? ' selected' : '';
    return `<path d="M${x} 124V${y}" class="stem${highlight}"/>
      <circle cx="${x}" cy="${y}" r="${highlight ? 4 : 2.5}" class="${highlight}"/>
      <text x="${x}" y="145" text-anchor="middle">${k}</text>`;
  }).join('');

  const shown = minimizeMean ? deficit(selected) : 'π/2';
  const mean = minimizeMean ? '1' : 'π/2';
  const peak = minimizeMean ? '2' : 'π/2';
  readout.textContent = `k = ${selected} · deficit = ${shown} · mean = ${mean} · peak = ${peak}`;
}
for (const button of measures) button.addEventListener('click', () => {
  minimizeMean = button.dataset.measure === 'mean';
  for (const other of measures) other.setAttribute('aria-pressed', String(other === button));
  updateDeficits();
});
frequency.addEventListener('input', updateDeficits);
updateDeficits();
figureType(document.body);
// Inside the Reader the frame takes the height of its content.
if (PUBLIC && new URLSearchParams(location.search).has('embed')) {
  const main = document.querySelector('main');
  new ResizeObserver(() => parent.postMessage(
    {plateHeight: Math.ceil(main.getBoundingClientRect().height)}, location.origin
  )).observe(main);
}
