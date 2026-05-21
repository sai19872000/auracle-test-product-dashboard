/* auracle test product — plain JS, no framework, no window.MOCK.
   Backend is inferred by compose_product from the fetch() calls below. */

async function loadOverview() {
  const r = await fetch('/api/overview');
  const data = await r.json();
  document.querySelector('[data-bind="services_up"]').textContent = data.services_up ?? '—';
  document.querySelector('[data-bind="intents_24h"]').textContent = data.intents_24h ?? '—';
}

async function loadItems() {
  const r = await fetch('/api/items');
  const data = await r.json();
  const ul = document.querySelector('[data-bind="items"]');
  ul.innerHTML = '';
  (data.items || []).forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.id} · ${item.topic} · ${item.status}`;
    ul.appendChild(li);
  });
}

(async function init() {
  try {
    await Promise.all([loadOverview(), loadItems()]);
  } catch (err) {
    console.error('[test-product] init failed', err);
    document.querySelector('main').insertAdjacentHTML('beforeend',
      `<p class="error">load failed: ${err.message}</p>`);
  }
})();
