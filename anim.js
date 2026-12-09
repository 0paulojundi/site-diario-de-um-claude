// Animações do site: entrada do topo, revelar ao rolar, preço caindo, cards que inclinam.
// Quem pede "movimento reduzido" no sistema vê tudo pronto, sem animar.
(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  root.classList.add('js-anim');
  if (calmo) {
    root.classList.add('calmo');
    addEventListener('DOMContentLoaded', () => $$('svg').forEach((s) => s.pauseAnimations && s.pauseAnimations()));
  }

  // 1. Título do topo: cada palavra entra em sequência
  const h1 = document.querySelector('.hero h1');
  if (h1 && !calmo) {
    let i = 0;
    const quebra = (no) => {
      [...no.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const s = document.createElement('span');
            s.className = 'pal';
            s.style.setProperty('--i', i++);
            s.textContent = p;
            frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) quebra(n);
      });
    };
    quebra(h1);
  }
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('pronto')));

  // 2. Revelar ao rolar, com escadinha dentro de cada grupo
  const alvos = '.kicker, section h2, .sub, .card, .passo, .formato, .duas > div, .garantia, details, .aviso-ilustra, .faixa';
  $$(alvos).forEach((el) => {
    if (el.closest('.hero')) return;
    el.classList.add('rv');
    const irmaos = [...el.parentElement.children].filter((x) => x.matches(alvos));
    el.style.setProperty('--d', Math.max(0, irmaos.indexOf(el)));
  });
  const visto = (el) => {
    el.classList.add('in');
    el.dispatchEvent(new CustomEvent('visto'));
  };
  if ('IntersectionObserver' in window && !calmo) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { visto(e.target); io.unobserve(e.target); }
    }), { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach((el) => io.observe(el));
  } else $$('.rv').forEach(visto);

  // 3. Preço caindo do "de" para o "por" quando o card aparece
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const loja = window.LOJA || { produtos: [] };
  $$('.card').forEach((card) => {
    const p = loja.produtos.find((x) => x.id === card.id);
    const alvo = card.querySelector('.preco strong');
    if (!p || !p.precoDe || !alvo || calmo) return;
    alvo.textContent = brl(p.precoDe);
    card.addEventListener('visto', () => {
      const t0 = performance.now(), dur = 1400;
      const passo = (t) => {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        alvo.textContent = brl(p.precoDe + (p.preco - p.precoDe) * e);
        if (k < 1) requestAnimationFrame(passo);
        else { alvo.textContent = brl(p.preco); card.classList.add('caiu'); }
      };
      setTimeout(() => requestAnimationFrame(passo), 350);
    }, { once: true });
  });

  // 4. Dias de garantia contando
  $$('.garantia').forEach((g) => {
    const n = g.querySelector('.dias .dias-garantia');
    if (!n || calmo) return;
    const fim = Number(n.textContent) || 14;
    n.textContent = '0';
    g.addEventListener('visto', () => {
      let v = 0;
      const t = setInterval(() => { n.textContent = String(++v); if (v >= fim) clearInterval(t); }, 55);
    }, { once: true });
  });

  // Data de hoje nos elementos que mostram o calendário
  const hoje = new Date();
  $$('[data-hoje="dia"]').forEach((el) => { el.textContent = String(hoje.getDate()).padStart(2, '0'); });
  $$('[data-hoje="mes"]').forEach((el) => { el.textContent = hoje.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''); });

  // 5. Faixa que corre: duplica o conteúdo para o laço não ter emenda
  $$('.faixa .trilho').forEach((t) => { t.innerHTML += t.innerHTML; });

  // 6. Barra de progresso da leitura
  const barra = document.createElement('div');
  barra.className = 'progresso';
  document.body.appendChild(barra);
  const rolar = () => {
    const max = root.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', rolar, { passive: true });
  rolar();

  if (calmo || !fino) return;

  // 7. Topo acompanha o mouse (paralaxe leve)
  const hero = document.querySelector('.hero');
  if (hero) hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    hero.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  });

  // 8. Cards inclinam na direção do mouse
  $$('.card, .passo, .garantia').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--rx', (((e.clientY - r.top) / r.height - 0.5) * -6).toFixed(2) + 'deg');
      c.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2) + 'deg');
      c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      c.classList.add('mira');
    });
    c.addEventListener('pointerleave', () => { c.classList.remove('mira'); c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
  });

  // 9. Botões puxam de leve o cursor (magnético)
  $$('.btn').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${((e.clientX - r.left) / r.width - 0.5) * 8}px ${((e.clientY - r.top) / r.height - 0.5) * 6}px`;
    });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  });
})();
