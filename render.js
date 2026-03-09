const API_BASE = 'https://phi-lab-server.vercel.app/api/v1/lab';

const API = {

  async getAllIssues() {
    const res  = await fetch(`${API_BASE}/issues`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : (data.data || data.issues || []);
  },

  async getIssueById(id) {
    const res  = await fetch(`${API_BASE}/issue/${id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.data || data.issue || data;
  },

  async searchIssues(query) {
    const url  = `${API_BASE}/issues/search?q=${encodeURIComponent(query)}`;
    const res  = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : (data.data || data.issues || []);
  },
};
