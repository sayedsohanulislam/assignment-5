let _searchTimer = null;

async function handleSearch() {
  const query = document.getElementById('searchInput').value.trim();

  clearTimeout(_searchTimer);

  if (!query) {
    APP_STATE.searchQuery = '';
    document.getElementById('searchLabel').innerHTML = '';
    renderCards(APP_STATE.allIssues);
    return;
  }

  _searchTimer = setTimeout(async () => {
    APP_STATE.searchQuery = query;
    showSpinner();

    try {
      const results = await API.searchIssues(query);
      renderCards(results, query);
    } catch (err) {
      document.getElementById('cardsContainer').innerHTML = `
        <div class="empty-state">
          <p>Search failed. Please try again.</p>
        </div>`;
    }
  }, 380);
}

function clearSearch() {
  APP_STATE.searchQuery = '';
  document.getElementById('searchInput').value = '';
  document.getElementById('searchLabel').innerHTML = '';
  renderCards(APP_STATE.allIssues);
}

document.addEventListener('DOMContentLoaded', () => {
  const input   = document.getElementById('searchInput');
  const btnSearch = document.getElementById('searchBtn');

  if (!input || !btnSearch) return;

  input.addEventListener('input', handleSearch);

  btnSearch.addEventListener('click', handleSearch);

  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') clearSearch();
    if (e.key === 'Enter')  handleSearch();
  });
});
