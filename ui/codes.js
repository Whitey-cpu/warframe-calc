/*
 * Promo codes page (codes.html). Reads the hand-checked list in data/codes.js.
 * Hides a featured code after its listed expiry date. Copy uses the clipboard when the browser allows it.
 */
(function () {
  const DATA = window.WF_CODES;
  const $ = id => document.getElementById(id);
  if (!DATA) return;

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const redeemUrl = code => 'https://www.warframe.com/promocode?code=' + encodeURIComponent(code);
  const today = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  const stillActive = item => !item.expires || item.expires >= today();
  const fmtDay = iso => {
    if (!iso) return '';
    const d = new Date(iso + 'T12:00:00');
    return isNaN(d) ? iso : d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  };

  function expiryHtml(item) {
    if (item.expires) {
      const soon = (new Date(item.expires + 'T23:59:59') - Date.now()) < 14 * 864e5;
      return `<span class="code-exp${soon ? ' soon' : ''}">Expires ${esc(fmtDay(item.expires))}</span>`;
    }
    if (item.expiresNote) return `<span class="code-exp">${esc(item.expiresNote)}</span>`;
    return '<span class="code-exp muted">No expiry listed</span>';
  }

  function actions(code) {
    return `<div class="code-actions">
      <button type="button" class="btn ghost sm" data-copy="${esc(code)}">Copy</button>
      <a class="btn ghost sm" href="${esc(redeemUrl(code))}" target="_blank" rel="noopener">Redeem</a>
    </div>`;
  }

  function featuredCard(item) {
    return `<article class="code-card">
      <div class="code-kicker">Promo code</div>
      <div class="code-value"><code>${esc(item.code)}</code></div>
      <p class="code-reward">${esc(item.reward)}</p>
      ${expiryHtml(item)}
      ${actions(item.code)}
    </article>`;
  }

  function row(item) {
    return `<div class="code-row">
      <div class="code-row-main">
        <code>${esc(item.code)}</code>
        <span class="muted small">${esc(item.reward)}</span>
      </div>
      ${actions(item.code)}
    </div>`;
  }

  const featured = (DATA.featured || []).filter(stillActive);
  $('featuredCodes').innerHTML = featured.length
    ? featured.map(featuredCard).join('')
    : '<p class="muted">No featured codes are listed as active right now.</p>';

  const community = DATA.community || [];
  $('communityCount').textContent = `(${community.length})`;
  $('communityCodes').innerHTML = community.map(row).join('');

  const creator = DATA.creator || [];
  $('creatorCount').textContent = `(${creator.length})`;
  function renderCreator(q) {
    const needle = (q || '').trim().toLowerCase();
    const shown = needle ? creator.filter(c => c.code.toLowerCase().includes(needle) || (c.reward || '').toLowerCase().includes(needle)) : creator;
    $('creatorCodes').innerHTML = shown.length ? shown.map(row).join('') : '<p class="muted small">No creator codes match that search.</p>';
    $('creatorShown').textContent = needle ? `${shown.length} of ${creator.length} creator codes` : `${creator.length} creator codes`;
  }
  renderCreator('');
  $('creatorSearch').addEventListener('input', e => renderCreator(e.target.value));

  $('codesSources').innerHTML = (DATA.sources || []).map(s =>
    `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>${s.edited ? ` <span class="muted">(edited ${esc(s.edited)})</span>` : ''}</li>`
  ).join('');

  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const code = btn.getAttribute('data-copy');
    try {
      await navigator.clipboard.writeText(code);
      btn.textContent = 'Copied';
      setTimeout(() => { btn.textContent = 'Copy'; }, 1400);
    } catch (err) {
      btn.textContent = 'Select the code';
      const card = btn.closest('.code-card, .code-row');
      const node = card && card.querySelector('code');
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }
  });
})();
