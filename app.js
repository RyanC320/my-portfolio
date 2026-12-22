const tabButtons = document.querySelectorAll('.tab[data-tab]');
const tabPanels = document.querySelectorAll('.tab-panel');
const jumpButtons = document.querySelectorAll('[data-jump-tab]');

function activateTab(tabName) {
  const targetId = `panel-${tabName}`;

  tabButtons.forEach((btn) => {
    const isMatch = btn.dataset.tab === tabName;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-selected', String(isMatch));
  });

  tabPanels.forEach((panel) => {
    const isMatch = panel.id === targetId;
    panel.classList.toggle('active', isMatch);
    panel.hidden = !isMatch;
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activateTab(btn.dataset.tab);
  });
});

jumpButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activateTab(btn.dataset.jumpTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy Email';
      }, 2000);
    } catch {
      copyEmailBtn.textContent = email;
    }
  });
}
