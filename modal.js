const modal = {
  overlay: null,
  box:     null,

  init() {
    this.overlay = document.getElementById('modalOverlay');
    document.getElementById('modalCloseBtn').addEventListener('click', () => this.close());

    this.overlay.addEventListener('click', e => {
      if (e.target === this.overlay) this.close();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') this.close();
    });
  },

  open() {
    this.overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  close() {
    this.overlay.classList.remove('open');
    document.body.style.overflow = '';
  },
};

async function openModal(id) {
  document.getElementById('modalTitle').textContent  = 'Loading…';
  document.getElementById('modalBody').innerHTML     = `
    <div class="spinner-wrap">
      <div class="spinner"></div>
    </div>`;
  document.getElementById('modalFooter').innerHTML  = '';
  modal.open();

  try {
    const issue = await API.getIssueById(id);
    renderModal(issue, id);
  } catch (err) {
    document.getElementById('modalBody').innerHTML = `
      <div class="empty-state">
        <p>Failed to load issue details. Please try again.</p>
      </div>`;
  }
}

function renderModal(issue, id) {
  const status   = getStatus(issue);
  const author   = issue.author || issue.user?.login || 'Unknown';
  const initials = author.slice(0, 2).toUpperCase();
  const label    = issue.label || issue.labels?.[0]?.name || '—';
  const priority = issue.priority || '—';
  const pClass   = priorityClass(priority);

  const createdRaw = issue.createdAt || issue.created_at || '';
  const updatedRaw = issue.updatedAt || issue.updated_at || '';

  const createdStr = createdRaw
    ? new Date(createdRaw).toLocaleString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      })
    : '—';

  const updatedStr = updatedRaw
    ? new Date(updatedRaw).toLocaleString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric',
      })
    : '—';

  document.getElementById('modalTitle').textContent = issue.title || 'Untitled Issue';

  document.getElementById('modalBody').innerHTML = `

    ${(issue.description || issue.body) ? `
      <div class="modal-desc">${escHtml(issue.description || issue.body)}</div>
    ` : ''}

    <div class="modal-meta-grid">

      <div class="modal-meta-item">
        <div class="modal-meta-label">Status</div>
        <div class="modal-meta-value">
          <span class="status-pill ${status === 'open' ? 'open-pill' : 'closed-pill'}">
            ${status === 'open' ? '● Open' : '✓ Closed'}
          </span>
        </div>
      </div>

      <div class="modal-meta-item">
        <div class="modal-meta-label">Author</div>
        <div class="modal-meta-value">
          <div class="card-author">
            <div class="author-avatar">${initials}</div>
            ${escHtml(author)}
          </div>
        </div>
      </div>

      <div class="modal-meta-item">
        <div class="modal-meta-label">Label</div>
        <div class="modal-meta-value">
          <span class="card-label">${escHtml(label)}</span>
        </div>
      </div>

      <div class="modal-meta-item">
        <div class="modal-meta-label">Priority</div>
        <div class="modal-meta-value">
          <span class="card-priority ${pClass}">${escHtml(priority)}</span>
        </div>
      </div>

      <div class="modal-meta-item">
        <div class="modal-meta-label">Created At</div>
        <div class="modal-meta-value" style="font-size:0.8rem">
          ${createdStr}
        </div>
      </div>

      <div class="modal-meta-item">
        <div class="modal-meta-label">Updated At</div>
        <div class="modal-meta-value" style="font-size:0.8rem">
          ${updatedStr}
        </div>
      </div>

    </div>`;

  document.getElementById('modalFooter').textContent =
    `Issue #${id} · Last updated ${updatedStr}`;
}
