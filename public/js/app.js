// public/js/app.js
// Client-side UI wiring and fetch helpers. No inline JS in HTML.
(() => {
  const base = '';
  const resultsEl = document.getElementById('results');
  const categoryInput = document.getElementById('categoryInput');
  const searchBtn = document.getElementById('searchBtn');
  const addBtn = document.getElementById('addBtn');

  // Render jokes safely using textContent
  function renderJokes(jokes) {
    resultsEl.innerHTML = '';
    if (!Array.isArray(jokes) || jokes.length === 0) {
      resultsEl.textContent = 'No jokes found.';
      return;
    }
    const frag = document.createDocumentFragment();
    jokes.forEach(j => {
      const el = document.createElement('div');
      el.className = 'joke';
      const cat = document.createElement('div');
      cat.className = 'cat';
      cat.textContent = j.category || 'unknown';
      const setup = document.createElement('div');
      setup.className = 'setup';
      setup.textContent = j.setup;
      const delivery = document.createElement('div');
      delivery.className = 'delivery';
      delivery.textContent = j.delivery;
      el.appendChild(cat);
      el.appendChild(setup);
      el.appendChild(delivery);
      frag.appendChild(el);
    });
    resultsEl.appendChild(frag);
  }

  async function fetchJson(url, opts = {}) {
    const res = await fetch(url, opts);
    if (!res.ok) {
      let msg;
      try { msg = await res.json(); } catch (_) { msg = await res.text(); }
      const error = new Error(`Request failed: ${res.status} ${res.statusText}`);
      error.info = msg;
      throw error;
    }
    return res.json();
  }

  async function onSearch() {
    const category = categoryInput.value.trim();
    if (!category) {
      alert('Please enter a category.');
      return;
    }
    searchBtn.disabled = true;
    try {
      const url = `${base}/jokebook/category/${encodeURIComponent(category)}`;
      const jokes = await fetchJson(url, { method: 'GET' });
      renderJokes(jokes);
    } catch (err) {
      console.error(err);
      if (err.info && err.info.error) {
        resultsEl.textContent = err.info.error;
      } else {
        resultsEl.textContent = String(err.message || 'Error fetching jokes');
      }
    } finally {
      searchBtn.disabled = false;
    }
  }

  async function onAdd() {
    const category = document.getElementById('addCategory').value.trim();
    const setup = document.getElementById('setup').value.trim();
    const delivery = document.getElementById('delivery').value.trim();
    if (!category || !setup || !delivery) {
      alert('Category, setup and delivery are required.');
      return;
    }
    addBtn.disabled = true;
    try {
      const res = await fetchJson(`${base}/jokebook/joke/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, setup, delivery })
      });
      renderJokes(res);
    } catch (err) {
      console.error(err);
      alert(err.info?.error || err.message);
    } finally {
      addBtn.disabled = false;
    }
  }

  searchBtn.addEventListener('click', onSearch);
  addBtn.addEventListener('click', onAdd);
  categoryInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') onSearch(); });

  // Load all jokes on start (silent fail)
  async function loadAll() {
    try {
      const all = await fetchJson(`${base}/jokebook/jokes`);
      renderJokes(all);
    } catch (err) {
      console.info('No initial jokes or failed to load:', err.message);
    }
  }
  loadAll();
})();
