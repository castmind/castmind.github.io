// Decorative waveforms for the application overview.
(() => {
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--blue-600').trim();
  const domains = {
    energy: ['M13 2 4 14h7l-1 8 10-12h-7z', 3.5, 0.4],
    industry: ['M3 21V9l7 4V8l7 4V4h4v17zM7 17h1m4 0h1m4 0h1', 6.1, 0.45],
    science: ['M9 3h6m-5 0v7l-6 9a1.3 1.3 0 0 0 1.1 2h13.8a1.3 1.3 0 0 0 1.1-2l-6-9V3M7 16h10', 6.6, 1.2]
  };

  for (const card of document.querySelectorAll('.case-domain-card')) {
    const icon = card.querySelector('.case-domain-icon');
    const wave = card.querySelector('.case-domain-wave');
    const [path, cycles, phase] = domains[icon.dataset.domain];
    const iconContext = icon.getContext('2d');
    const waveContext = wave.getContext('2d');

    if (iconContext) {
      iconContext.scale(icon.width / 24, icon.height / 24);
      iconContext.strokeStyle = accent;
      iconContext.lineWidth = 1.65;
      iconContext.lineJoin = 'round';
      iconContext.lineCap = 'round';
      iconContext.stroke(new Path2D(path));
    }

    if (!waveContext) continue;

    const { width, height } = wave;
    const intervals = 120;
    const wavePath = new Path2D();

    for (let point = 0; point <= intervals; point++) {
      const position = point / intervals;
      const angle = position * Math.PI * 2 * cycles + phase;
      const signal = Math.sin(angle) + 0.32 * Math.sin(angle * 2.4 + phase)
        + 0.24 * Math.sin(position * Math.PI * 2 * 1.2);
      const x = position * width;
      const y = height * (0.47 - 0.18 * signal);

      if (point === 0) wavePath.moveTo(x, y);
      else wavePath.lineTo(x, y);
    }

    const area = new Path2D(wavePath);
    area.lineTo(width, height);
    area.lineTo(0, height);
    area.closePath();

    const gradient = waveContext.createLinearGradient(0, height * 0.2, 0, height);
    gradient.addColorStop(0, accent + '27');
    gradient.addColorStop(1, accent + '00');
    waveContext.fillStyle = gradient;
    waveContext.fill(area);
    waveContext.strokeStyle = accent + '67';
    waveContext.lineWidth = 2.2;
    waveContext.stroke(wavePath);
  }
})();

// Interactive case studies.
(() => {
  const samples = {
    store: {
      start: "2014-11-04T00:00:00Z",
      history: [5869,4998,5174,4212,4236,0,10654,7820,6965,6533,6601,4113,0,5573,4961,5003,5124,5454,3901,0,9642,11091,6792,8010,0,5167,0,10851,9307,7205,6318,7005,4257,0,5688,5729,6074,5187,5396,4365,0,9292,8007,6487,6517,6390,3970,0,5506,5041,5096,6792,0,5564,0,11488],
      actual: [9354,8180,7611,7583,4717,0,9189,7500,6976,7065,6737,4262,0,5731,5778,0,7203,6063,4789,0,10756,7774,7393,7990,9185,5685,0,11658],
      initial: [8406,6948,6616,6024,4507,4,6906,6408,6054,6000,5627,4661,152,7576,6758,6189,5932,5561,4606,0,7210,6848,6236,6237,5652,4542,0,7115],
      adjusted: [8406,6948,6616,6400,4507,0,9500,8500,6700,6600,6300,4661,0,5500,5200,0,5700,5450,4500,0,9500,8500,6700,6600,6300,4500,0,9500]
    },
    parking: {
      start: "2017-11-26T00:00:00Z",
      history: [9.42179966,9.48180008,9.30179977,9.18179989,9.30179977,9.30179977,9.18179989,7.2013998,6.54129982,6.9612999,7.50139999,7.44140005,8.04150009,8.2816,8.04150009,7.7414999,8.40159988,10.20199966,10.86209965,10.74209976,9.90190029,11.76229954,9.78190041,9.24180031,9.18179989,9.24180031,9.30179977,9.30179977,9.18179989,9.18179989,9.18179989,7.26140022,5.82110023,5.88110018,5.82110023,5.82110023,5.82110023,5.88110018,5.70109987,5.94110012,5.82110023,9.24180031,10.08189964,9.96189976,9.36180019,10.74209976,10.08189964,9.0618,9.12170029,9.18179989,9.18179989,9.24180031,9.18179989,9.42179966,9.48180008,7.56150007,5.94110012,6.18120003,6.60129976,6.36119986,7.2013998,7.44140005,9.0618,9.42179966,6.66130018,10.02190018,9.72189999,12.84249973,11.52219963,9.72189999,9.48180008,9.42179966,9.48180008,9.42179966,9.24180031,9.24180031,9.30179977,9.24180031,9.18179989,7.14139986,5.94110012,5.94110012,6.0012002,6.0012002,5.76109982,6.30119991,6.36119986,6.30119991,6.30119991,9.6019001,9.42179966,9.84189987,9.42179966,9.6019001,9.42179966,9.66189957],
      actual: [9.36180019,9.18179989,9.18179989,9.42179966,9.42179966,9.36180019,9.24180031,7.2013998,5.88110018,5.94110012,6.12120008,6.30119991,6.48129988,6.66130018,6.30119991,7.32140017,6.4211998,9.54179955,9.78190041,9.78190041,9.78190041,9.78190041,9.48180008,9.42179966],
      initial: [9.38629627,9.35149193,9.32226562,9.3117485,9.29488564,9.32130241,9.29578209,7.46882534,6.45547724,6.55720758,6.7287426,6.78790665,7.17334843,7.38922024,7.53962374,7.63251925,7.50851536,9.77343941,10.00712872,10.11920929,9.76367378,9.77968884,9.60004807,9.49924469],
      adjusted: [9.38629627,9.35149193,9.32226562,9.3117485,9.29488564,9.32130241,9.29578209,7.46882534,5.95547724,6.05720758,6.2287426,6.28790665,6.67334843,6.88922024,7.03962374,7.13251925,7.00851536,9.77343941,10.00712872,10.11920929,9.76367378,9.77968884,9.60004807,9.49924469]
    },
    cloud: {
      start: "2025-07-28T00:00:00Z",
      history: [2238,2277,2317,2461,2341,2318,2318,2344,2290,2331,2257,2378,2388,2376,2422,2434,2397,2500,2495,2495,2492,2294,2330,2130,2178,2179,2158,2106,2062,2007,1990,2051,2072,2012,2362,2384,2382,2381,2384,2484,2480,2482,2371,2545,2550,2553,2566,2576,2575,2581,2580,2629,2646,2731,2682,2685],
      actual: [2698,2732,2734,2761,2768,2769,2763,2764,2773,2815,2824,2825,2845,2845],
      initial: [2692,2698,2695,2703,2693,2699,2696,2700,2689,2692,2690,2688,2680,2683],
      adjusted: [2692,2708.76923077,2716.53846154,2735.30769231,2736.07692308,2752.84615385,2760.61538462,2775.38461538,2775.15384615,2788.92307692,2797.69230769,2806.46153846,2809.23076923,2823]
    }
  };
  const scales = {
    store: { unit: translate('日销售额'), precision: 0, bounds: [0, 12000, 3000], minutes: 1440,
      focus: 6, ticks: [-56, -42, -28, -14, 0, 6, 13, 20, 27] },
    parking: { unit: translate('用电负荷 (千瓦)'), precision: 2, bounds: [5, 13, 2], minutes: 60,
      focus: 12, ticks: [-96, -72, -48, -24, 0, 12, 23] },
    cloud: { unit: translate('云实例数 (个)'), precision: 0, bounds: [1900, 2900, 250], zoomBounds: [2650, 2850, 50], minutes: 1440,
      focus: 13, ticks: [-56, -42, -28, -14, 0, 4, 13] }
  };
  const lines = [
    {key: 'actual', name: translate('实测'), color: '#183852'},
    {key: 'initial', name: translate('初始预测'), color: '#b85b13'},
    {key: 'adjusted', name: 'CastMind', color: '#1d63dc'}
  ];

  const historyLabel = translate('历史');
  const forecastWindow = translate('预测期');
  const zoomLabel = translate('放大预测期');
  const fullTimelineLabel = translate('查看完整走势');
  const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function makeChart(figure) {
    const key = figure.dataset.chart;
    const {history, actual, initial, adjusted, start} = samples[key];
    const {unit, bounds, minutes, precision, ticks, focus} = scales[key];
    const first = -history.length;
    const last = actual.length - 1;
    const format = new Intl.NumberFormat(isEnglish ? 'en' : 'zh-CN', {maximumFractionDigits: precision});
    const chartLabel = isEnglish ? `${unit}. Use the left and right arrow keys to inspect values.` : `${unit}，用左右方向键查看各时刻的数值`;
    const separator = isEnglish ? ', ' : '，';
    const chart = document.createElement('div');
    chart.className = 'case-chart';
    chart.innerHTML = `
      <svg role="slider" tabindex="0" aria-label="${chartLabel}"></svg>
      <div class="case-readings">
        <b class="case-date"></b>
        ${lines.map(l => `<span class="${l.key}" style="--line:${l.color}"><em>${l.name}</em><b></b></span>`).join('')}
        <button class="case-zoom" type="button">${zoomLabel}</button>
      </div>`;
    figure.querySelector('figcaption').after(chart);
    const plot = chart.querySelector('svg');
    const zoom = chart.querySelector('button');
    const stamp = chart.querySelector('.case-date');
    const values = chart.querySelectorAll('span b');
    const measure = chart.querySelector('.actual em');
    let detail = false, current = focus, pinned = focus, left, x, y, cursor;
    const date = i => new Date(Date.parse(start) + i * minutes * 60000);
    function label(i, full = false) {
      const t = date(i);
      const day = (t.getUTCMonth() + 1) + '/' + t.getUTCDate();
      const hour = String(t.getUTCHours()).padStart(2, '0') + ':00';
      if (minutes === 60) return full ? day + ' ' + hour : (detail || t.getUTCHours() ? hour : day);
      if (!full) return day;
      const weekday = t.getUTCDay();
      return isEnglish ? `${day} ${weekdayNames[weekday]}` : day + ' 周' + '日一二三四五六'[weekday];
    }

    function select(i) {
      current = Math.max(left, Math.min(last, i));
      const point = current < 0 ? [history[current - first]] : [actual[current], initial[current], adjusted[current]];
      const text = point.map(n => format.format(n));
      stamp.textContent = label(current, true);
      measure.textContent = current < 0 ? historyLabel : lines[0].name;
      values.forEach((v, j) => { v.textContent = text[j] ?? '—'; });
      plot.setAttribute('aria-valuenow', current);
      plot.setAttribute('aria-valuetext', stamp.textContent + separator + text.map((v, j) => (current < 0 ? historyLabel : lines[j].name) + ' ' + v).join(separator));
      cursor.setAttribute('transform', `translate(${x(current)} 0)`);
      cursor.querySelectorAll('circle').forEach(dot => {
        const n = point[dot.dataset.index];
        dot.setAttribute('visibility', n == null ? 'hidden' : 'visible');
        if (n != null) dot.setAttribute('cy', y(n));
      });
    }

    function draw() {
      const w = plot.clientWidth, h = plot.clientHeight;
      if (!w) return;
      const small = w < 600;
      const pad = (minutes === 1440 ? 48 : 35) - (small ? 6 : 0);
      const edge = w - 9, top = 34, bottom = h - 32;
      const [lo, hi, step] = (detail && scales[key].zoomBounds) || bounds;
      left = detail ? 0 : first;
      x = i => pad + (i - left) * (edge - pad) / (last - left);
      y = n => bottom - (n - lo) * (bottom - top) / (hi - lo);
      const split = detail ? pad : x(-0.5);
      const parts = [
        `<rect x="${split}" y="${top}" width="${edge-split}" height="${bottom-top}" fill="#eef5ff"/>`,
        `<text x="${pad}" y="19">${unit}</text>`,
        `<text x="${edge}" y="19" text-anchor="end" fill="#1d63dc">${forecastWindow}</text>`
      ];
      if (w > (isEnglish ? 450 : 310)) {
        const hint = translate(small ? '滑动查看数值' : '移动指针或点按曲线查看数值');
        parts.push(`<text x="${w/2}" y="19" text-anchor="middle" fill="#64748b">${hint}</text>`);
      }
      for (let n = lo; n <= hi; n += step) {
        parts.push(`<path d="M${pad} ${y(n)} H${edge}" stroke="#dfe8f2"/>
          <text x="${pad-8}" y="${y(n)+4}" text-anchor="end">${format.format(n)}</text>`);
      }
      let axis = detail ? [0, Math.round(last/4), Math.round(last/2), Math.round(last*3/4), last] : ticks;
      if (small) axis = axis.filter((_, i) => i % 2 === 0);
      if (!detail && w < 290) {
        if (key === 'store') axis = [-56, -28, 0, last];
        if (key === 'parking') axis = [-96, -48, 0];
      }
      axis.forEach(i => {
        const anchor = i === last ? 'end' : i === left ? 'start' : 'middle';
        parts.push(`<text x="${x(i)}" y="${bottom+21}" text-anchor="${anchor}">${label(i)}</text>`);
      });
      if (!detail) {
        parts.push(`<path d="M${split} ${top} V${bottom}" stroke="#8eabd3" stroke-dasharray="4 4"/>`);
      }
      const line = (points, color, width, dash = '') => {
        const coords = points.map(([i, n]) => x(i).toFixed(2) + ',' + y(n).toFixed(2)).join(' ');
        parts.push(`<polyline points="${coords}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash || 'none'}"/>`);
      };
      const pairs = arr => arr.map((v,i) => [i,v]);
      if (!detail) line([...history.map((n,i) => [first+i,n]), [0,actual[0]]], '#8399b1', small ? 1.35 : 1.8);
      line(pairs(initial), lines[1].color, 2, '5 4');
      line(pairs(adjusted), lines[2].color, small ? 2.3 : 3);
      line(pairs(actual), lines[0].color, small ? 1.4 : 1.9);
      if (x(1)-x(0) > 8) actual.forEach((n,i) => {
        parts.push(`<circle cx="${x(i)}" cy="${y(n)}" r="2.2" fill="${lines[0].color}"/>`);
      });
      parts.push(`<g><path d="M0 ${top} V${bottom}" stroke="#597ca9" stroke-dasharray="3 3"/>
        ${[1,2,0].map(j => `<circle data-index="${j}" r="${j === 0 ? 3.5 : 5}" stroke="white" stroke-width="1.5" fill="${lines[j].color}"/>`).join('')}</g>`);
      plot.setAttribute('viewBox', `0 0 ${w} ${h}`);
      plot.setAttribute('fill', 'currentColor');
      plot.setAttribute('aria-valuemin', left);
      plot.setAttribute('aria-valuemax', last);
      plot.innerHTML = parts.join('');
      cursor = plot.querySelector('g');
      select(current);
    }

    function pointAt(event) {
      if (!cursor) return;
      const local = event.clientX - plot.getBoundingClientRect().left;
      const i = Math.round(left + (local - x(left)) / (x(1)-x(0)));
      select(i);
      if (event.type === 'pointerdown' || event.buttons) pinned = current;
    }
    plot.addEventListener('pointerdown', pointAt);
    plot.addEventListener('pointermove', pointAt);
    plot.addEventListener('pointerleave', () => { if (cursor) select(pinned); });
    plot.addEventListener('keydown', event => {
      const next = {ArrowLeft: current-1, ArrowDown: current-1, ArrowRight: current+1,
        ArrowUp: current+1, Home: left, End: last}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(next);
      pinned = current;
    });
    zoom.addEventListener('click', () => {
      detail = !detail;
      zoom.textContent = detail ? fullTimelineLabel : zoomLabel;
      if (current < 0) current = pinned = focus;
      draw();
    });
    new ResizeObserver(draw).observe(plot);
    draw();
  }

  document.querySelectorAll('#cases [data-chart]').forEach(makeChart);

  // Preserve bookmarks to a specific example when the list starts collapsed.
  const examples = document.querySelector('.case-examples');
  if (!examples) return;
  function openLinkedCase() {
    const tab = [...examples.querySelectorAll('[role="tab"]')].find(button =>
      location.hash === '#' + button.id || location.hash === '#' + button.getAttribute('aria-controls')
    );
    if (!tab) return;
    examples.open = true;
    tab.click();
    examples.scrollIntoView({block: 'start'});
  }
  openLinkedCase();
  window.addEventListener('hashchange', openLinkedCase);
})();
