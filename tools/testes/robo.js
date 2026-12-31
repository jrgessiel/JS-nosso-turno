/** Robô injetado na página: joga com toques de verdade em coordenadas do jogo. */
(() => {
  const J = window.__jogo;
  const cv = document.getElementById('jogo');
  const chan = new MessageChannel();
  let ac = null;
  chan.port1.onmessage = () => ac && ac();
  const cede = () =>
    new Promise((r) => {
      ac = r;
      chan.port2.postMessage(0);
    });
  const ev = (tipo, x, y, id = 1) => {
    const r = cv.getBoundingClientRect();
    cv.dispatchEvent(
      new PointerEvent(tipo, {
        clientX: r.left + (x * r.width) / 180,
        clientY: r.top + ((y + J.estado.off) * r.height) / J.estado.H,
        pointerId: id,
        pointerType: 'mouse',
        bubbles: true,
        cancelable: true,
      }),
    );
  };
  async function frames(n) {
    for (let i = 0; i < n; i++) {
      J.passo();
      await cede();
      await cede();
    }
  }
  async function tap(x, y) {
    ev('pointerdown', x, y);
    await frames(1);
    ev('pointerup', x, y);
    await frames(2);
  }
  async function drag(a, b, c, d, passo = 3) {
    ev('pointerdown', a, b);
    await frames(2);
    const n = Math.max(1, Math.ceil(Math.hypot(c - a, d - b) / passo));
    for (let i = 1; i <= n; i++) {
      ev('pointermove', a + ((c - a) * i) / n, b + ((d - b) * i) / n);
      await frames(2);
    }
    await frames(14);
    ev('pointerup', c, d);
    await frames(3);
  }
  let mao = null;
  const log = (window.__log = []);
  async function age() {
    const e = J.estado,
      { H, SH, FY } = e,
      t = e.instr || '';
    if (e.menu) {
      await frames(5);
      return;
    }
    if (e.cartao) {
      await frames(70);
      await tap(90, H - 40);
      return;
    }
    if (e.fala) {
      await frames(6);
      await tap(90, H - 30);
      return;
    }
    if (e.botoes.length) {
      const b = e.botoes.find((b) => !b.desab);
      await frames(6);
      await tap(b.x + b.w / 2, b.y + b.h / 2);
      return;
    }
    if (!e.mini) {
      await frames(5);
      return;
    }
    if (e.mao) mao = e.mao;
    const [mx, my, tipo, mx2, my2] = mao || [90, SH / 2];
    if (/Segure o dedo/.test(t)) {
      ev('pointerdown', 90, FY);
      await frames(80);
      ev('pointerup', 90, FY);
    } else if (/puxar o ar/.test(t)) {
      ev('pointerdown', 90, FY);
      await frames(50);
      ev('pointerup', 90, FY);
      await frames(60);
    } else if (/aparelho/.test(t)) {
      const y0 = 34,
        h = SH - 58;
      ev('pointerdown', 62, y0 + h * 0.4);
      await frames(40);
      ev('pointermove', 116, y0 + h * 0.68);
      await frames(40);
      ev('pointerup', 116, y0 + h * 0.68);
    } else if (/Um dedo|Segurem firme/.test(t)) {
      await tap(44, SH + 74);
      await tap(136, SH + 74);
      await frames(60);
    } else if (/prateleira até a bolha/.test(t)) {
      await drag(146, FY - 42, 146, FY - 57, 2);
    } else if (/marteladas/.test(t)) {
      for (const [x, y] of [
        [108, FY - 52],
        [127, FY - 52],
        [146, FY - 52],
        [32, FY + 6],
        [148, FY + 6],
      ])
        for (let i = 0; i < 3; i++) {
          const s = J.estado;
          if (!s.mini) return;
          await tap(x, y);
        }
    } else if (/rolo/.test(t)) {
      for (let y = FY - 95; y <= FY; y += 12) {
        if (!J.estado.mini) break;
        await drag(104, y, 176, y, 8);
      }
    } else if (/estrelas onde/.test(t)) {
      for (const x of [40, 70, 100, 130, 160]) await tap(x, FY - 70);
    } else if (/^"|^Esse não|mesmo na lista|isso não tava|Pergunta pra ela/.test(t)) {
      for (let i = 0; i < 6; i++) {
        if (!J.estado.mini) return;
        await tap(48 + (i % 2) * 84, 41 + ((i / 2) | 0) * 29);
      }
    } else if (/Limpe com|espuma/.test(t)) {
      for (let k = 0; k < 6; k++) {
        if (!J.estado.mini) return;
        await drag(mx, my - 8 + k * 3, mx2, my + 8 - k * 3, 6);
      }
    } else if (/Círculos|em círculos/.test(t)) {
      const r = 18;
      ev('pointerdown', mx + r, my);
      for (let a = 0; a < 80 && J.estado.mini; a++) {
        ev('pointermove', mx + Math.cos(a * 0.4) * r, my + Math.sin(a * 0.4) * r);
        await frames(2);
      }
      ev('pointerup', mx, my);
    } else if (/Siga o coração/.test(t)) {
      ev('pointerdown', 90, FY - 72);
      let i = 0;
      while (J.estado.mini && J.mini && i++ < 900) {
        ev('pointermove', 90 + (J.mini.balanco || 0) * 13, FY - 72);
        await frames(1);
      }
      ev('pointerup', 90, FY - 72);
      log.push('ninar ' + i);
    } else if (/mama|Ele parou|quer mais/.test(t)) {
      ev('pointerdown', 130, SH - 36);
      await frames(115);
      ev('pointerup', 130, SH - 36);
    } else if (/Tapinhas/.test(t)) {
      await tap(60, FY);
      await frames(18);
    } else if (/termômetro/.test(t)) {
      const y0 = 40,
        alt = SH - 86;
      await drag(18, y0 + alt * 0.2, 18, y0 + alt * 0.5, 6);
      await tap(90, SH - 22);
    } else if (/passar o café|Derramou/.test(t)) {
      ev('pointerdown', 108, FY - 50);
      await frames(75);
      ev('pointerup', 108, FY - 50);
      await frames(5);
    } else if (/maternidade/.test(t)) {
      for (const i of [0, 2, 5, 3, 6, 8]) {
        if (!J.estado.mini) return;
        await drag(32 + (i % 3) * 58, 36 + ((i / 3) | 0) * 26, 90, SH - 48, 12);
      }
    } else if (/ímãs/.test(t)) {
      for (let k = 0; k < 6; k++) {
        const passo = Math.min(27, (SH - 64) / 4);
        await tap(k % 2 ? 150 : 30, 58 + k * passo + 8);
        if (J.estado.botoes.length) return;
      }
    } else if (/esconder o rosto|olhar/.test(t)) {
      ev('pointerdown', 90, FY - 30);
      await frames(62);
      ev('pointerup', 90, FY - 30);
      await frames(35);
    } else if (/cada um toca/.test(t)) {
      await tap(34, FY + 20);
      await tap(146, FY + 20);
    } else if (/tijolo/.test(t)) {
      await tap(90, FY - 40);
      await frames(3);
    } else if (/duas abas/.test(t)) {
      const cy = Math.round(SH * 0.5);
      await tap(76, cy + 29);
      await tap(104, cy + 29);
    } else if (/espirrar|bicho/.test(t)) {
      await tap(100, FY + 10);
      await frames(8);
    } else if (tipo === 'arrasta' && my2 !== undefined) {
      await drag(mx, my, mx2, my2, 4);
    } else if (tipo === 'arrasta') {
      await drag(mx, my, mx2, my, 4);
    } else {
      await tap(mx, my);
    }
  }
  window.__bot = {
    frames,
    tap,
    drag,
    // avança até aparecer uma tela nova (ou o fim)
    async proxima(max = 4000) {
      for (let i = 0; i < max; i++) {
        const e = J.estado;
        const chave = [
          e.cap,
          e.cena,
          (e.instr || '').slice(0, 40),
          e.cartao,
          e.fala,
          e.botoes.map((b) => b.rot).join('/'),
        ].join('|');
        if (!this.vistas.has(chave) && (e.instr || e.cartao || e.fala || e.botoes.length)) {
          this.vistas.add(chave);
          await frames(e.cartao ? 50 : e.fala ? 22 : 6);
          return chave;
        }
        await age();
      }
      return null;
    },
    vistas: new Set(),
  };
})();
