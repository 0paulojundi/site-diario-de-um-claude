(() => {
  const $ = (s) => document.querySelector(s);
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const loja = window.LOJA || { produtos: [] };

  const RASTREIO = ['src', 'sck', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 's1', 's2', 's3'];
  const daqui = new URLSearchParams(location.search);
  function linkCheckout(url) {
    try {
      const u = new URL(url);
      for (const k of RASTREIO) if (daqui.get(k) && !u.searchParams.has(k)) u.searchParams.set(k, daqui.get(k));
      if (!u.searchParams.has('src')) u.searchParams.set('src', 'site');
      return u.toString();
    } catch { return '#'; }
  }
  const configurado = (url) => /^https:\/\/pay\.kiwify\.com\.br\/(?!COLE_AQUI)[\w-]+/.test(url || '');

  $('#ano').textContent = new Date().getFullYear();
  if (loja.suporte) $('#suporte').innerHTML = `Suporte: <a href="mailto:${esc(loja.suporte)}">${esc(loja.suporte)}</a>`;
  document.querySelectorAll('.dias-garantia').forEach((el) => { el.textContent = loja.garantiaDias || 14; });

  const desconto = (p) => (p.precoDe ? Math.round((1 - p.preco / p.precoDe) * 100) : 0);

  $('#lista-produtos').innerHTML = loja.produtos.map((p, n) => `
    <div class="card ${p.destaque ? 'destaque' : ''}" id="${esc(p.id)}">
      ${p.destaque ? '<span class="selo">Mais vendido</span>' : ''}
      <span class="num">Produto ${n + 1}</span>
      <h3>${esc(p.nome)}</h3>
      <p class="resumo">${esc(p.resumo)}</p>
      <div class="preco">
        ${p.precoDe ? `<s>de ${brl(p.precoDe)}</s> <b class="off">-${desconto(p)}%</b>` : ''}
        <strong>${brl(p.preco)}</strong>
        <em>pagamento único · PIX, cartão ou boleto</em>
      </div>
      <ul>${p.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      <a class="btn" href="${configurado(p.checkout) ? esc(linkCheckout(p.checkout)) : '#'}" data-ok="${configurado(p.checkout)}">Quero este agora</a>
      <small class="mini">${loja.garantiaDias || 14} dias de garantia</small>
    </div>`).join('');

  // Cronômetro de oferta: por dispositivo (localStorage). Ao acabar, reinicia.
  (() => {
    const DUR = (loja.promoHoras || 6) * 3600 * 1000;
    const KEY = 'fr_promo_inicio';
    const el = $('#promo-tempo');
    if (!el) return;
    let ini = NaN;
    try { ini = Number(localStorage.getItem(KEY)); } catch {}
    const agora = Date.now();
    const primeira = !ini;
    let reiniciou = false;
    if (!ini || ini > agora || agora - ini >= DUR) {
      reiniciou = !!ini && ini <= agora;   // acabou enquanto a pessoa estava fora
      ini = agora;
      try { localStorage.setItem(KEY, String(ini)); } catch {}
    }
    function popup(tipo) {
      if (document.getElementById('promo-pop')) return;
      const T = tipo === 'boas-vindas'
        ? { e: '🎁', t: 'Desconto de 80% liberado para você!', p: 'Você entrou na hora certa: os dois produtos estão com <b>80% OFF</b> agora. Garanta o seu antes que o cronômetro acabe.', b: 'Ver o desconto' }
        : { e: '⏰', t: 'O tempo acabou… mas você ganhou mais uma chance!', p: 'Liberamos o desconto de <b>80% OFF</b> de novo para você. O cronômetro recomeçou: aproveite antes que acabe.', b: 'Aproveitar o desconto' };
      const d = document.createElement('div');
      d.id = 'promo-pop';
      d.innerHTML = `<div class="pop-caixa" role="dialog" aria-modal="true" aria-labelledby="pop-t">
        <button class="pop-x" aria-label="Fechar">×</button>
        <div class="pop-emoji">${T.e}</div>
        <h3 id="pop-t">${T.t}</h3>
        <p>${T.p}</p>
        <a class="btn" href="#produtos">${T.b}</a>
      </div>`;
      document.body.appendChild(d);
      const fechar = () => d.remove();
      d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.pop-x') || e.target.closest('a')) fechar(); });
    }
    const p = (n) => String(n).padStart(2, '0');
    function tick() {
      let resta = DUR - (Date.now() - ini);
      if (resta <= 0) {
        ini = Date.now();
        try { localStorage.setItem(KEY, String(ini)); } catch {}
        resta = DUR;
        popup();
      }
      const s = Math.floor(resta / 1000);
      el.textContent = `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
    }
    tick();
    if (reiniciou) popup();
    else if (primeira) setTimeout(() => popup('boas-vindas'), 1200);
    setInterval(tick, 1000);
  })();

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-ok="false"]');
    if (!a) return;
    e.preventDefault();
    alert('Link de checkout ainda não configurado. Cole o link da Kiwify no arquivo config.js.');
  });
})();
