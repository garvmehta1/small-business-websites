// Small helpers shared by the three static demos.
const $ = selector => document.querySelector(selector);
const rupees = value => '₹' + Math.round(value).toLocaleString('en-IN');
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Private browsing */ }
}
function read(key, initial) {
  try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
}

const panel = document.createElement('dialog');
panel.setAttribute('aria-labelledby', 'panel-title');
document.body.append(panel);
function showPanel(title, content) {
  panel.innerHTML = '<div class="row"><h2 id="panel-title"></h2><button class="close" aria-label="Close">×</button></div>' + content;
  $('#panel-title').textContent = title;
  $('.close').onclick = () => panel.close();
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  $('.close').focus();
}
panel.onclick = event => {
  if (event.target !== panel) return;
  const box = panel.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) panel.close();
};

// The preview is editable and never sent to a business.
function preview(title, text, back) {
  showPanel(title, '<p>Demo only. Edit and copy your draft below. Nothing has been sent.</p><textarea rows="7" aria-label="Your draft"></textarea><button class="cta" id="copy" aria-live="polite">Copy draft</button><button class="back">Go back</button>');
  const box = $('textarea');
  box.value = text;
  $('#copy').onclick = async function () {
    try {
      await navigator.clipboard.writeText(box.value);
      this.textContent = 'Copied ✓';
    } catch {
      box.select();
      this.textContent = 'Selected — use Copy';
    }
  };
  box.oninput = () => $('#copy').textContent = 'Copy draft';
  $('.back').onclick = back;
}
