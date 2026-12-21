const PUBLIC=false;

if (PUBLIC) document.querySelector('#theorem-link').href = '../../read/#thm:budgets';
const theme = localStorage.getItem('theme')
  ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'carbon' : 'atlas');
document.documentElement.dataset.theme = theme;

const measure = document.querySelector('#measure');
const frequency = document.querySelector('#frequency');
const stems = document.querySelector('#stems');
const readout = document.querySelector('#readout');

function updateDeficits() {
  const minimizeMean = measure.value === 'mean';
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
measure.addEventListener('change', updateDeficits);
frequency.addEventListener('input', updateDeficits);
updateDeficits();
