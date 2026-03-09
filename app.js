const APP_STATE = {
  allIssues:   [],
  currentTab:  'all',
  searchQuery: '',
};

function injectImages() {
  const map = {
    navLogo:      IMAGES.github_logo,
    apertureIcon: IMAGES.aperture,
    apertureSmall:IMAGES.aperture,
    openTabIcon:  IMAGES.open_status,
    openBadge:    IMAGES.open_status,
    closedTabIcon:IMAGES.closed_status,
    closedBadge:  IMAGES.closed_status,
  };

  Object.entries(map).forEach(([id, src]) => {
    const el = document.getElementById(id);
    if (el) el.src = src;
  });
}

function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

async function initApp() {
  showSpinner();

  try {
    const issues = await API.getAllIssues();
    APP_STATE.allIssues = issues;
    updateCounts(issues);
    renderCards(issues);
  } catch (err) {
    console.error('Failed to load issues:', err);
    document.getElementById('cardsContainer').innerHTML = `
      <div class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none"
          viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"/>
        </svg>
        <p>Could not load issues. Check your connection and refresh.</p>
      </div>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  injectImages();
  modal.init();
  initTabs();
  initApp();
});
