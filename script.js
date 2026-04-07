// ── DONUT CHART ──
new Chart(document.getElementById('pieChart').getContext('2d'), {
  type: 'doughnut',
  data: {
    labels: ['Food', 'Transpo', 'Bills', 'Shopping'],
    datasets: [{
      data: [40, 30, 20, 10],
      backgroundColor: ['#3b82f6', '#8b5cf6', '#f59e0b', '#f43f5e'],
      borderWidth: 0,
      hoverOffset: 6
    }]
  },
  options: {
    cutout: '72%',
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0f2044',
        borderColor: 'rgba(59,130,246,.25)',
        borderWidth: 1,
        titleColor: '#fff',
        bodyColor: '#94a3b8',
        padding: 10,
        callbacks: { label: c => `  ${c.parsed}%` }
      }
    },
    animation: { duration: 1000, easing: 'easeOutQuart' }
  }
});

// ── NAV ──
function setActive(e, el) {
  e.preventDefault();
  document.querySelectorAll('.nav-item').forEach(i => {
    i.classList.remove('nav-active');
    i.classList.add('text-slate-400');
    i.classList.remove('text-blue-400');
  });
  el.classList.add('nav-active');
  el.classList.remove('text-slate-400');
}

// ── MODAL ──
function openModal(type) {
  setType(type || 'expense');
  const m = document.getElementById('modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeModal() {
  const m = document.getElementById('modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function handleBdClick(e) {
  if (e.target === document.getElementById('modal')) closeModal();
}

function setType(type) {
  const eBtn = document.getElementById('btn-expense');
  const iBtn = document.getElementById('btn-income');
  if (type === 'expense') {
    eBtn.className = 'flex-1 py-2 rounded-lg text-xs font-semibold transition bg-red-950/80 text-red-300 border border-red-900/40';
    iBtn.className = 'flex-1 py-2 rounded-lg text-xs font-semibold transition text-slate-500 hover:text-slate-300';
  } else {
    iBtn.className = 'flex-1 py-2 rounded-lg text-xs font-semibold transition bg-emerald-950/80 text-emerald-300 border border-emerald-900/40';
    eBtn.className = 'flex-1 py-2 rounded-lg text-xs font-semibold transition text-slate-500 hover:text-slate-300';
  }
}

// Initialize modal type on load
setType('expense');
