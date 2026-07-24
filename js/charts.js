/* =========================================================
   charts.js — custom canvas trend chart + SVG heatmap
   (No charting library: hand-rolled with the Canvas & SVG APIs.)
   ========================================================= */

const Charts = (() => {
  let canvas, ctx, tooltipEl;
  let currentRange = '7D';
  let points = []; // cached point coordinates for hit-testing

  const COLOR_LINE = '#4F6EF7';
  const COLOR_LINE_SOFT = 'rgba(79, 110, 247, 0.12)';
  const COLOR_GRID = '#EEF0F7';
  const COLOR_AXIS_TEXT = '#98A2B3';

  /* ---------------- Trend line chart ---------------- */

  function resizeCanvas() {
    const wrap = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;
    const rect = wrap.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    draw(currentRange);
  }

  function draw(range) {
    const { labels, values } = DashboardData.trendSeries[range];
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const padding = { top: 16, right: 16, bottom: 28, left: 34 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    ctx.clearRect(0, 0, w, h);

    const maxY = 100;
    const minY = 0;
    const stepX = chartW / (values.length - 1);

    // Y grid lines + labels
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = COLOR_AXIS_TEXT;
    ctx.strokeStyle = COLOR_GRID;
    ctx.lineWidth = 1;

    const ySteps = [0, 25, 50, 75, 100];
    ySteps.forEach(val => {
      const y = padding.top + chartH - (val / maxY) * chartH;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(w - padding.right, y);
      ctx.stroke();
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(val, padding.left - 10, y);
    });

    // X labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    labels.forEach((label, i) => {
      const x = padding.left + stepX * i;
      ctx.fillText(label, x, h - padding.bottom + 10);
    });

    // Compute points
    points = values.map((val, i) => ({
      x: padding.left + stepX * i,
      y: padding.top + chartH - ((val - minY) / (maxY - minY)) * chartH,
      value: val,
      label: labels[i]
    }));

    // Area fill
    ctx.beginPath();
    ctx.moveTo(points[0].x, padding.top + chartH);
    points.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(points[points.length - 1].x, padding.top + chartH);
    ctx.closePath();
    const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartH);
    gradient.addColorStop(0, COLOR_LINE_SOFT);
    gradient.addColorStop(1, 'rgba(79, 110, 247, 0)');
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line
    ctx.beginPath();
    points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.strokeStyle = COLOR_LINE;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Last point marker
    const last = points[points.length - 1];
    ctx.beginPath();
    ctx.arc(last.x, last.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = COLOR_LINE;
    ctx.stroke();
  }

  function handleHover(e) {
    if (!points.length) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;

    let closest = points[0];
    let minDist = Infinity;
    points.forEach(p => {
      const dist = Math.abs(p.x - mouseX);
      if (dist < minDist) {
        minDist = dist;
        closest = p;
      }
    });

    tooltipEl.textContent = `${closest.label}: ${closest.value}`;
    tooltipEl.style.left = `${rect.left + closest.x}px`;
    tooltipEl.style.top = `${rect.top + closest.y}px`;
    tooltipEl.classList.add('tooltip--visible');
  }

  function handleLeave() {
    tooltipEl.classList.remove('tooltip--visible');
  }

  function bindFilters() {
    Utils.qsa('.chart-card__filter').forEach(btn => {
      btn.addEventListener('click', () => {
        Utils.qsa('.chart-card__filter').forEach(b => {
          b.classList.remove('chart-card__filter--active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('chart-card__filter--active');
        btn.setAttribute('aria-selected', 'true');
        currentRange = btn.dataset.range;
        draw(currentRange);
      });
    });
  }

  function initTrendChart() {
    canvas = Utils.qs('#trendChart');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    tooltipEl = Utils.qs('#tooltip');

    bindFilters();
    resizeCanvas();

    canvas.addEventListener('mousemove', handleHover);
    canvas.addEventListener('mouseleave', handleLeave);
    window.addEventListener('resize', Utils.debounce(resizeCanvas, 150));
  }

  /* ---------------- World risk heatmap (SVG) ---------------- */

  function riskColor(risk) {
    // 0 (low) -> blue, 100 (high) -> red, via a light midpoint
    const stops = [
      { pos: 0, color: [79, 110, 247] },   // primary blue
      { pos: 50, color: [199, 210, 254] }, // light lavender
      { pos: 75, color: [252, 165, 165] }, // light red
      { pos: 100, color: [239, 68, 68] }   // danger red
    ];
    let lower = stops[0], upper = stops[stops.length - 1];
    for (let i = 0; i < stops.length - 1; i++) {
      if (risk >= stops[i].pos && risk <= stops[i + 1].pos) {
        lower = stops[i];
        upper = stops[i + 1];
        break;
      }
    }
    const range = upper.pos - lower.pos || 1;
    const t = (risk - lower.pos) / range;
    const rgb = lower.color.map((c, i) => Math.round(c + (upper.color[i] - c) * t));
    return `rgb(${rgb.join(',')})`;
  }

  function buildMapSvg() {
    const { mapRegions, mapMarkers } = DashboardData;
    const regionPaths = mapRegions.map(r => (
      `<path class="map-country" d="${r.d}" fill="${riskColor(r.risk)}" data-name="${r.name}" data-risk="${r.risk}"></path>`
    )).join('');

    const markerLevelColor = { high: '#EF4444', medium: '#F59E0B', low: '#22C55E' };
    const markers = mapMarkers.map(m => (
      `<circle class="map-marker" cx="${m.x}" cy="${m.y}" r="5" fill="${markerLevelColor[m.level]}" data-name="${m.name}"></circle>`
    )).join('');

    return `<svg viewBox="0 0 940 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Global risk heatmap">${regionPaths}${markers}</svg>`;
  }

  function initHeatmap() {
    const mapWrap = Utils.qs('#worldMap');
    if (!mapWrap) return;
    mapWrap.innerHTML = buildMapSvg();

    const svg = mapWrap.querySelector('svg');
    let scale = 1;
    const zoomIn = Utils.qs('#zoomIn');
    const zoomOut = Utils.qs('#zoomOut');

    function applyZoom() {
      svg.style.transform = `scale(${scale})`;
    }

    zoomIn.addEventListener('click', () => {
      scale = Utils.clamp(scale + 0.2, 1, 2.6);
      applyZoom();
    });
    zoomOut.addEventListener('click', () => {
      scale = Utils.clamp(scale - 0.2, 1, 2.6);
      applyZoom();
    });

    // Tooltip on hover for regions/markers
    const tooltipEl = Utils.qs('#tooltip');
    Utils.qsa('.map-country, .map-marker', mapWrap).forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const name = el.dataset.name;
        const risk = el.dataset.risk;
        tooltipEl.textContent = risk ? `${name}: risk ${risk}/100` : name;
        tooltipEl.style.left = `${e.clientX}px`;
        tooltipEl.style.top = `${e.clientY}px`;
        tooltipEl.classList.add('tooltip--visible');
      });
      el.addEventListener('mouseleave', () => {
        tooltipEl.classList.remove('tooltip--visible');
      });
    });
  }

  function init() {
    initTrendChart();
    initHeatmap();
  }

  return { init };
})();
