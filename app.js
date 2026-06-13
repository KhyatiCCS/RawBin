const STEPS = [
  { step: 1, message: 'Please feed waste paper.' },
  { step: 2, message: 'Scanning for contamination...' },
  { step: 3, message: 'Scan your college ID to get paid.' },
];

const TARGET_WEIGHT = 1.00;
const TARGET_AMOUNT = 0.20;

let flowTimer = null;

function setActiveStep(n) {
  document.querySelectorAll('.iconbar').forEach(bar => {
    const s = parseInt(bar.dataset.step, 10);
    bar.classList.remove('active', 'done');
    if (s === n) bar.classList.add('active');
    else if (s < n) bar.classList.add('done');
  });
}

function setMessage(text) {
  document.getElementById('status-message').textContent = text;
}

function animateCounter(id, start, end, duration, decimals) {
  const el = document.getElementById(id);
  const startTime = performance.now();
  function tick(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = (start + (end - start) * eased).toFixed(decimals);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function showSuccess(weight, amount) {
  const overlay = document.getElementById('success-overlay');
  document.getElementById('success-summary').textContent =
    `${weight.toFixed(2)} lbs recycled — $${amount.toFixed(2)} added to your student account.`;
  overlay.classList.add('visible');
  overlay.setAttribute('aria-hidden', 'false');
}

function simulateFlow() {
  resetFlow();

  // Step 1 — active immediately
  setActiveStep(1);
  setMessage(STEPS[0].message);

  // Step 2 — after 1.5s, start counting weight
  flowTimer = setTimeout(() => {
    setActiveStep(2);
    setMessage(STEPS[1].message);
    animateCounter('weight-display', 0, TARGET_WEIGHT, 2000, 2);

    // Step 3 — after another 2.5s, count amount then show success
    flowTimer = setTimeout(() => {
      setActiveStep(3);
      setMessage(STEPS[2].message);
      animateCounter('amount-display', 0, TARGET_AMOUNT, 1500, 2);

      flowTimer = setTimeout(() => showSuccess(TARGET_WEIGHT, TARGET_AMOUNT), 2200);
    }, 2500);
  }, 1500);
}

function resetFlow() {
  clearTimeout(flowTimer);

  document.querySelectorAll('.iconbar').forEach(bar =>
    bar.classList.remove('active', 'done')
  );

  setMessage('Please feed waste paper.');
  document.getElementById('weight-display').textContent = '0.00';
  document.getElementById('amount-display').textContent = '0.00';

  const overlay = document.getElementById('success-overlay');
  overlay.classList.remove('visible');
  overlay.setAttribute('aria-hidden', 'true');
}
