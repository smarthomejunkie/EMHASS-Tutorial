// stream-energy-card: one-card battery dashboard (live flow, battery, savings, daily sankey, charts, day picker).
// Usage: type: custom:stream-energy-card  (optional: title, subtitle, capacity_kwh, entities: {key: entity_id})
const DEF = {
  soc: 'sensor.ecoflow_stream_ac_5000_0123_battery_soc',
  soc_plan: 'sensor.soc_batt_forecast',
  charge_power: 'sensor.ecoflow_stream_ac_5000_0123_battery_charge_power',
  discharge_power: 'sensor.ecoflow_stream_ac_5000_0123_battery_discharge_power',
  grid_import_power: 'sensor.ecoflow_stream_ac_5000_0123_grid_import_power',
  grid_export_power: 'sensor.ecoflow_stream_ac_5000_0123_grid_export_power',
  solar_power: 'sensor.solaredge_se5k_power',
  home_power: 'sensor.house_usage_without_battery',
  temp: 'sensor.ecoflow_stream_ac_5000_0123_battery_temp',
  soh: 'sensor.ecoflow_stream_ac_5000_0123_battery_soh',
  cycles: 'sensor.ecoflow_stream_ac_5000_0123_battery_cycles',
  voltage: 'sensor.ecoflow_stream_ac_5000_0123_battery_voltage',
  max_soc: 'sensor.ecoflow_stream_ac_5000_0123_max_charge_soc',
  min_soc: 'sensor.ecoflow_stream_ac_5000_0123_min_discharge_soc',
  work_mode: 'sensor.ecoflow_stream_ac_5000_0123_work_mode',
  ext_soc: 'sensor.ecoflow_stream_ac_5000_0123_expansion_battery_1_soc',
  max_grid_input: 'sensor.ecoflow_stream_ac_5000_0123_max_grid_input_power',
  max_grid_output: 'sensor.ecoflow_stream_ac_5000_0123_max_grid_tied_output_power',
  sched_charge: 'sensor.ecoflow_stream_ac_5000_0123_scheduled_charge_power',
  sched_target: 'sensor.ecoflow_stream_ac_5000_0123_scheduled_charge_target_soc',
  sched_discharge: 'sensor.ecoflow_stream_ac_5000_0123_scheduled_discharge_power',
  charge_switch: 'switch.ecoflow_stream_ac_5000_0123_scheduled_charge_task_1',
  discharge_switch: 'switch.ecoflow_stream_ac_5000_0123_scheduled_discharge_task_2',
  grid_import_energy: 'sensor.ecoflow_stream_ac_5000_0123_grid_import_energy',
  grid_export_energy: 'sensor.ecoflow_stream_ac_5000_0123_grid_export_energy',
  solar_energy: 'sensor.solaredge_se5k_energy',
  charge_energy: 'sensor.ecoflow_stream_ac_5000_0123_battery_charge_energy',
  discharge_energy: 'sensor.ecoflow_stream_ac_5000_0123_battery_discharge_energy',
  charge_solar_energy: 'sensor.ecoflow_stream_ac_5000_0123_battery_energy_energy_charged_from_solar',
  saving_today: 'sensor.battery_saving_today',
  grid_cost_today: 'sensor.grid_cost_today',
  saving_month: 'sensor.battery_saving_month',
  saving_total: 'sensor.battery_saving_total',
  grid_cost_total: 'sensor.grid_cost_total',
  price: 'sensor.zonneplan_current_quarter_hourly_electricity_tariff',
  price_low: 'sensor.zonneplan_lowest_price',
  price_high: 'sensor.zonneplan_highest_price',
  cheap_time: 'sensor.zonneplan_cheapest_time',
  exp_time: 'sensor.zonneplan_most_expensive_time',
  calc_plan: 'automation.emhass_calculate_plan',
  pv_forecast: 'sensor.p_pv_forecast',
};

const HA_LOGO = 'data:image/png;base64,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'; // Home Assistant logo, 56 px
const C = { grid: '#2f9bff', solar: '#f6c343', batt: '#2ee07a', home: '#f5b82e', loss: '#ef5350', exp: '#a371f7', muted: '#7f93a6' };
const eur = (v) => (v < 0 ? '-€' : '€') + Math.abs(v).toFixed(2);
const kwh = (v) => v.toFixed(2);
const pw = (w) => (Math.abs(w) >= 1000 ? [(w / 1000).toFixed(2), 'kW'] : [String(Math.round(w)), 'W']);

class StreamEnergyCard extends HTMLElement {
  setConfig(config) {
    this._cfg = config || {};
    this._e = { ...DEF, ...(this._cfg.entities || {}) };
    this._cap = Number(this._cfg.capacity_kwh || 10.048);
    this._day = this._midnight(new Date());
    this._data = null;
  }

  getCardSize() { return 14; }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) this._build();
    const now = Date.now();
    if (!this._last || now - this._last > 2000) { this._last = now; this._renderLive(); }
    if (!this._loadedAt || (this._isToday() && now - this._loadedAt > 300000)) this._load();
  }

  // ---------- helpers ----------
  _midnight(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
  _isToday() { return this._day.getTime() === this._midnight(new Date()).getTime(); }
  _s(key) { const st = this._hass.states[this._e[key]]; return st ? st.state : undefined; }
  _n(key, def = 0) { const v = parseFloat(this._s(key)); return isNaN(v) ? def : v; }
  _icon(i, col) { return `<ha-icon icon="${i}" style="--mdc-icon-size:18px;color:${col || 'inherit'}"></ha-icon>`; }

  _build() {
    this._built = true;
    if (!document.getElementById('sec-font')) {
      const l = document.createElement('link');
      l.id = 'sec-font'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&display=swap';
      document.head.appendChild(l);
    }
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${CSS}</style>
      <div class="wrap">
        <div class="hdr" id="hdr"></div>
        <div class="row1">
          <div class="panel"><div class="ttl">${this._icon('mdi:chart-timeline-variant', C.grid)} Energy flow <span class="sub">(live)</span></div><div class="flow" id="flow"></div></div>
          <div class="panel" id="batt"></div>
          <div class="panel save"><div id="save"></div>
            <div class="ttl" style="margin-top:8px">${this._icon('mdi:calendar', C.grid)} Day view <span class="sub">tiles, charts and savings</span></div>
            <div class="nav">
              <button id="prev">${this._icon('mdi:chevron-left')}</button>
              <label class="pick">${this._icon('mdi:calendar-month', C.grid)}<div><b id="dlabel"></b><small id="dsub"></small></div><input type="date" id="date"></label>
              <button id="next">${this._icon('mdi:chevron-right')}</button>
              <button id="today" class="txt">Today</button>
            </div>
          </div>
        </div>
        <div class="panel"><div class="ttl">${this._icon('mdi:chart-sankey', C.grid)} Daily energy flow <span class="sub" id="sksub">kWh</span></div><div id="sankey" class="sk"></div></div>
        <div class="row3">
          <div class="panel"><div class="ttl">${this._icon('mdi:home-lightning-bolt', C.grid)} Home usage &amp; battery SoC</div><div id="ch1"></div></div>
          <div class="panel"><div class="ttl">${this._icon('mdi:battery-charging', C.grid)} Battery charge / discharge</div><div id="ch2"></div></div>
          <div class="panel"><div class="ttl">${this._icon('mdi:transmission-tower', C.grid)} Grid import / export</div><div id="ch3"></div></div>
        </div>
        <div class="row2">
          <div class="panel"><div class="ttl">${this._icon('mdi:chart-line', C.grid)} Power</div><div id="ch5"></div></div>
          <div class="panel"><div class="ttl">${this._icon('mdi:solar-power-variant', C.solar)} Solar: forecast vs actual</div><div id="ch7"></div></div>
          <div class="panel"><div class="ttl">${this._icon('mdi:currency-eur', '#e05ca8')} Zonneplan prices <span class="pnow" id="pnow"></span> <span class="sub">€/kWh incl. tax</span></div><div id="ch6"></div></div>
        </div>
        <div class="panel foot" id="foot"></div>
      </div>`;
    const $ = (id) => root.getElementById(id);
    this.$ = $;
    const shift = (n) => { const d = new Date(this._day); d.setDate(d.getDate() + n); this._setDay(d); };
    $('prev').onclick = () => shift(-1);
    $('next').onclick = () => shift(1);
    $('today').onclick = () => this._setDay(new Date());
    // the header is redrawn every 2 s, so the click is caught on the header itself
    $('hdr').onclick = (ev) => {
      if (!ev.target.closest('#run') || this._runAt > Date.now() - 5000) return;
      this._runAt = Date.now();
      this._hass.callService('automation', 'trigger', { entity_id: this._e.calc_plan });
      this._last = 0; this._renderLive();
    };
    $('date').onchange = (ev) => { if (ev.target.value) this._setDay(new Date(ev.target.value + 'T00:00:00')); };
    // every chart: tap a legend item to hide or show that series (kept per chart while the page is open)
    this._hidden = {}; this._opts = {};
    ['ch1', 'ch2', 'ch3', 'ch5', 'ch6', 'ch7'].forEach((id) => {
      this._hidden[id] = new Set();
      $(id).onclick = (ev) => {
        const g = ev.target.closest('[data-s]');
        if (!g || !this._opts[id]) return;
        const h = this._hidden[id], i = g.dataset.s;
        h.has(i) ? h.delete(i) : h.add(i);
        this._draw(id, this._opts[id]);
      };
      $(id).onpointermove = (ev) => this._hover(id, ev);
      $(id).onpointerleave = () => { const g = $(id).querySelector('.hov'); if (g) g.innerHTML = ''; };
    });
    this._navLabel();
  }

  // charts drawn with hover: true show a vertical line and the values of the visible line series at the pointer
  _hover(id, ev) {
    const o = this._opts[id];
    if (!o || !o.hover) return;
    const svg = this.$(id).querySelector('svg.chart'), g = svg && svg.querySelector('.hov');
    if (!g) return;
    const [L, pw, span, W, T, ph, min, max, rmin, rmax] = svg.dataset.g.split(',').map(Number);
    const r = svg.getBoundingClientRect();
    const h = (((ev.clientX - r.left) / r.width) * W - L) / pw * span;
    if (h < 0 || h > span) { g.innerHTML = ''; return; }
    const x = (v) => L + (v / span) * pw;
    const y = (s, v) => T + (s.axis === 'r' ? (rmax - v) / (rmax - rmin) : (max - v) / (max - min)) * ph;
    const rows = [];
    o.series.forEach((s, i) => {
      if (this._hidden[id].has(String(i)) || !s.pts.length) return;
      let best = s.pts[0];
      for (const p of s.pts) if (Math.abs(p[0] - h) < Math.abs(best[0] - h)) best = p;
      if (Math.abs(best[0] - h) <= (s.type === 'bar' ? (s.bw || 1) / 2 : 0.25)) rows.push([s, best]);
    });
    if (!rows.length) { g.innerHTML = ''; return; }
    const [s0, p0] = rows[0], tx = x(p0[0]);
    const t = p0[0] - (s0.type === 'bar' ? (s0.bw || 1) / 2 : 0);
    const tm = new Date(this._midnight(id === 'ch6' ? new Date() : this._day).getTime() + Math.round(t * 60) * 60000)
      .toLocaleTimeString([], { weekday: span > 24 ? 'short' : undefined, hour: '2-digit', minute: '2-digit' });
    const bw = 200, bh = 26 + rows.length * 17, bx = tx + 14 + bw > W ? tx - 14 - bw : tx + 14;
    g.innerHTML = `<line x1="${tx}" x2="${tx}" y1="${T}" y2="${T + ph}" stroke="#dfe8f1" stroke-opacity=".45"/>`
      + rows.map(([s, p]) => `<circle cx="${tx}" cy="${y(s, p[1])}" r="4.5" fill="${p[2] || s.col}" stroke="#06101a" stroke-width="2"/>`).join('')
      + `<rect x="${bx}" y="${T}" width="${bw}" height="${bh}" rx="6" fill="#0a1724" fill-opacity=".95" stroke="#2a4560"/>`
      + `<text x="${bx + 10}" y="${T + 17}" class="tt b">${tm}</text>`
      + rows.map(([s, p], k) => `<circle cx="${bx + 15}" cy="${T + 30 + k * 17}" r="4" fill="${p[2] || s.col}"/><text x="${bx + 26}" y="${T + 34 + k * 17}" class="tt">${s.name.replace(/ \(.*\)$/, '')}: ${(s.abs ? Math.abs(p[1]) : p[1]).toFixed(s.dec ?? 2)} ${s.unit || 'kW'}</text>`).join('');
  }

  _draw(id, opts) {
    this._opts[id] = opts;
    this.$(id).innerHTML = this._chart({ ...opts, hidden: this._hidden[id] });
  }

  _renderPrice() {
    const today = this._isToday(), d = this._data;
    const t0 = this._midnight(new Date()), nowH = today ? (Date.now() - t0) / 3600000 : null;
    let pts, bw = 0.25, plan = [], span = 24;
    if (today) {
      const st = this._hass.states[this._e.price];
      pts = ((st && st.attributes.forecast) || []).map((r) => [(new Date(r.start_date) - t0) / 3600000 + 0.125, (r.price_tax_included || {}).amount / 1e7])
        .filter(([h, v]) => h >= 0 && h < 24 && isFinite(v));
      // EMHASS planned state of charge per quarter
      const ps = this._hass.states[this._e.soc_plan];
      ((ps && ps.attributes.battery_scheduled_soc) || []).forEach((r) => {
        const h = (new Date(r.date) - t0) / 3600000, v = parseFloat(r.soc_batt_forecast);
        if (h >= 0 && h <= span && isFinite(v)) plan.push([h, v]);
      });
    } else {
      ({ pts, bw } = (d && d.price) || { pts: [], bw });
      plan = d ? d.plan : [];
    }
    if (!pts.length) { this.$('ch6').innerHTML = `<div class="err">${today ? 'No price forecast available.' : 'No prices stored for this day.'}</div>`; return; }
    const vs = pts.map((p) => p[1]), lo = Math.min(...vs), hi = Math.max(...vs);
    const col = (v) => { const t = hi > lo ? (v - lo) / (hi - lo) : 0; return `hsl(${130 - 130 * t},70%,52%)`; };
    const soc = d ? (today ? d.soc.concat([[nowH, this._n('soc')]]) : d.soc) : [];
    // y-axis runs from the day's lowest to its highest price
    this._draw('ch6', { W: 900, H: 260, hover: true, span, lmin: lo, lmax: hi > lo ? hi : lo + 0.01, ydec: 3, now: nowH, rmax: 100, rstep: 20, runit: '%', series: [
      { pts: pts.map(([h, v]) => [h, v, today && h - bw / 2 <= nowH && nowH < h + bw / 2 ? '#ffffff' : col(v)]), type: 'bar', bw, col: C.home, unit: '€/kWh', dec: 3, name: bw === 1 ? 'Price (hourly average)' : 'Price (quarter-hour)' },
      { pts: plan, type: 'line', axis: 'r', col: C.home, dash: true, unit: '%', dec: 0, name: 'Planned SoC (EMHASS)' },
      { pts: soc, type: 'line', axis: 'r', col: C.batt, unit: '%', dec: 0, name: 'Battery SoC (%)' }] });
  }

  _renderPower() {
    const d = this._data;
    if (!d) return;
    this._draw('ch5', { W: 900, H: 260, hover: true, now: this._isToday() ? (Date.now() - this._day) / 3600000 : null, series: [
      { pts: d.pc, type: 'line', col: C.batt, name: 'Battery charge (kW)' },
      { pts: d.pd, type: 'line', col: C.loss, name: 'Battery discharge (kW)' },
      { pts: d.ps, type: 'line', col: C.solar, name: 'Solar (kW)' },
      { pts: d.home, type: 'line', col: C.grid, name: 'House usage (kW)' },
      { pts: d.pg, type: 'line', col: C.exp, name: 'Grid (kW, − = export)' }] });
  }

  _renderSolar() {
    const d = this._data;
    if (!d) return;
    const today = this._isToday(), nowH = today ? (Date.now() - this._day) / 3600000 : null;
    // past: the forecast EMHASS had for each step (recorder); today after now: its current forecast
    let fc = d.pf;
    if (today) {
      const st = this._hass.states[this._e.pv_forecast];
      const ahead = ((st && st.attributes.forecasts) || []).map((r) => [(new Date(r.date) - this._day) / 3600000, parseFloat(r.p_pv_forecast) / 1000])
        .filter(([h, v]) => h > nowH && h < 24 && isFinite(v));
      fc = fc.filter((p) => p[0] <= nowH).concat(ahead);
    }
    this._draw('ch7', { W: 900, H: 260, hover: true, now: nowH, series: [
      { pts: d.ps, type: 'area', col: C.solar, name: 'Solar actual (kW)' },
      { pts: fc, type: 'line', col: '#dfe8f1', dash: true, name: 'Solar forecast EMHASS (kW)' }] });
  }

  _setDay(d) {
    d = this._midnight(d);
    if (d > this._midnight(new Date())) return;
    this._day = d;
    this._navLabel();
    this._renderLive();
    this._load();
  }

  _navLabel() {
    const $ = this.$;
    $('dlabel').textContent = this._isToday() ? 'Today' : this._day.toLocaleDateString(undefined, { weekday: 'long' });
    $('dsub').textContent = this._day.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const iso = `${this._day.getFullYear()}-${String(this._day.getMonth() + 1).padStart(2, '0')}-${String(this._day.getDate()).padStart(2, '0')}`;
    $('date').value = iso;
    $('date').max = new Date().toISOString().slice(0, 10);
    $('next').disabled = this._isToday();
    $('today').disabled = this._isToday();
  }

  // ---------- live panels ----------
  _renderLive() {
    if (!this._hass || !this.$) return;
    const $ = this.$;
    const chg = this._n('charge_power'), dis = this._n('discharge_power');
    const gin = this._n('grid_import_power'), gout = this._n('grid_export_power');
    const sol = Math.max(this._n('solar_power'), 0);
    const home = Math.max(gin - gout + sol + dis - chg, 0);
    const soc = this._n('soc'), minSoc = this._n('min_soc'), maxSoc = this._n('max_soc', 100);
    const online = !['unavailable', 'unknown', undefined].includes(this._s('soc'));
    const now = new Date();

    $('hdr').innerHTML = `
      <div class="brand"><button class="back" title="Back" onclick="history.length > 1 ? history.back() : (location.href = '/')">${this._icon('mdi:arrow-left')}</button>${this._icon('mdi:home-battery', '#dfe8f1')}<b>${this._cfg.title || 'EMHASS'}</b><span class="sep"></span><div><b class="model"><img class="hlogo" src="${HA_LOGO}" alt="">${this._cfg.subtitle || 'Home Assistant'}</b><small>Home Energy Management</small></div></div>
      <button id="run" class="run" title="Run ${this._e.calc_plan} now">${this._runAt > Date.now() - 5000 ? `${this._icon('mdi:check', C.batt)} Plan started` : `${this._icon('mdi:play', C.grid)} Calculate plan`}</button>
      <div class="right">${this._icon('mdi:calendar', C.grid)}<div><small>Today</small><b>${now.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</b></div>
      ${this._icon('mdi:clock-outline', C.grid)}<b class="clock">${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</b>
      <span class="badge ${online ? 'on' : 'off'}">${this._icon(online ? 'mdi:check-circle' : 'mdi:alert-circle')} ${online ? 'Online' : 'Offline'}</span></div>`;

    $('pnow').textContent = isNaN(parseFloat(this._s('price'))) ? '' : `€${this._n('price').toFixed(3)} now`;
    $('flow').innerHTML = this._flowSvg({ chg, dis, gin, gout, sol, home, soc });

    // battery panel
    const cap = this._cap, stored = (soc / 100) * cap;
    let eta = 'idle';
    if (dis > 20) { const h = ((soc - minSoc) / 100) * cap * 1000 / dis; eta = `${Math.round(dis)} W out · empty in ${this._dur(h)}`; }
    else if (chg > 20) { const h = ((maxSoc - soc) / 100) * cap * 1000 / chg; eta = `${Math.round(chg)} W in · full in ${this._dur(h)}`; }
    const state = dis > 20 ? 'Discharging' : chg > 20 ? 'Charging' : 'Idle';
    const r = 70, circ = 2 * Math.PI * r, frac = Math.min(Math.max(soc / 100, 0), 1);
    const ringCol = soc < 20 ? C.loss : soc < 40 ? C.home : C.batt;
    const ticks = Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * 2 * Math.PI; return `<line x1="${90 + 80 * Math.sin(a)}" y1="${90 - 80 * Math.cos(a)}" x2="${90 + 86 * Math.sin(a)}" y2="${90 - 86 * Math.cos(a)}"/>`; }).join('');
    const tile = (ic, l, v) => `<div class="tile"><small>${this._icon(ic)} ${l}</small><b>${v}</b></div>`;
    $('batt').innerHTML = `
      <div class="ttl">${this._icon('mdi:battery-high', C.grid)} Battery <span class="pill">● ${state}</span></div>
      <svg viewBox="0 0 180 180" class="ring">
        <g stroke="#1d3347" stroke-width="2">${ticks}</g>
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="#14273a" stroke-width="12"/>
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="${ringCol}" stroke-width="12" stroke-linecap="round"
          stroke-dasharray="${circ * frac} ${circ}" transform="rotate(-90 90 90)" style="filter:drop-shadow(0 0 6px ${ringCol})"/>
        <text x="90" y="92" class="big">${Math.round(soc)}%</text>
        <text x="90" y="112" class="tiny">${stored.toFixed(2)} / ${cap.toFixed(2)} kWh</text>
        <text x="90" y="126" class="tiny">${eta}</text>
      </svg>
      <div class="tiles">
        ${tile('mdi:flash', 'Power', `${Math.round(chg - dis)} W`)}
        ${tile('mdi:thermometer', 'Temp', `${this._n('temp').toFixed(1)} °C`)}
        ${tile('mdi:heart-pulse', 'Health', `${Math.round(this._n('soh'))}%`)}
        ${tile('mdi:sync', 'Cycles', Math.round(this._n('cycles')))}
        ${tile('mdi:battery-arrow-up', 'Max charge', `${Math.round(maxSoc)}%`)}
        ${tile('mdi:battery-arrow-down', 'Min discharge', `${Math.round(minSoc)}%`)}
      </div>
      <div class="tile wide"><small>${this._icon('mdi:swap-horizontal')} Operating mode</small><b style="color:${C.batt}">${(this._s('work_mode') || '-').replace(/_/g, ' ')}</b></div>`;

    // savings panel
    const today = this._isToday();
    const saving = today ? this._n('saving_today') : (this._data ? this._data.saving : 0);
    const gcost = today ? this._n('grid_cost_today') : (this._data ? this._data.gridCost : 0);
    const month = this._n('saving_month'), total = this._n('saving_total');
    const est = month / new Date().getDate() * 365;
    const price = this._n('price');
    $('save').innerHTML = `
      <div class="ttl">${this._icon('mdi:cash-multiple', C.grid)} Energy &amp; savings</div>
      <div class="savetop">
        <div><small>Net saving ${today ? 'since 00:00' : 'on this day'}</small><div class="money">${eur(saving)}</div><small class="dim">Estimate from recorded power and your dynamic tariff</small></div>
        <table>
          <tr><td>Cost without battery</td><td>${eur(gcost + saving)}</td></tr>
          <tr><td>Actual grid cost</td><td>${eur(gcost)}</td></tr>
          <tr><td>Battery saving</td><td style="color:${C.batt}">${eur(saving)}</td></tr>
        </table>
      </div>
      <div class="three"><div><small>This month</small><b>${eur(month)}</b></div><div><small>Since start</small><b>${eur(total)}</b></div><div><small>Est. annual</small><b>${month ? eur(est) : '—'}</b></div></div>
      <div class="ttl" style="margin-top:8px">${this._icon('mdi:currency-eur', '#e05ca8')} Zonneplan dynamic <span class="sub">quarter-hourly</span><span class="pill">Now: €${price.toFixed(3)}/kWh</span></div>
      <div class="tariff">
        <div>${this._icon('mdi:arrow-down-bold', C.batt)}<div><small>Lowest today</small><b>€${this._n('price_low').toFixed(3)}</b><small class="dim">at ${this._s('cheap_time') || '-'}</small></div></div>
        <div>${this._icon('mdi:arrow-up-bold', C.loss)}<div><small>Highest today</small><b>€${this._n('price_high').toFixed(3)}</b><small class="dim">at ${this._s('exp_time') || '-'}</small></div></div>
      </div>`;

    // footer
    const f = (ic, l, v) => `<div>${this._icon(ic, C.grid)}<div><small>${l}</small><b>${v}</b></div></div>`;
    const chOn = this._s('charge_switch') === 'on', diOn = this._s('discharge_switch') === 'on';
    $('foot').innerHTML = [
      f('mdi:transmission-tower-import', 'Max grid input', pw(this._n('max_grid_input')).join(' ')),
      f('mdi:transmission-tower-export', 'Max grid output', pw(this._n('max_grid_output')).join(' ')),
      f('mdi:battery-clock', 'Scheduled charge', chOn ? `${pw(this._n('sched_charge')).join(' ')} to ${Math.round(this._n('sched_target'))}%` : 'off'),
      f('mdi:battery-clock-outline', 'Scheduled discharge', diOn ? pw(this._n('sched_discharge')).join(' ') : '0 W'),
      f('mdi:battery-plus-variant', 'Expansion battery', `${Math.round(this._n('ext_soc'))}%`),
      f('mdi:sine-wave', 'Battery voltage', `${this._n('voltage').toFixed(1)} V`),
      f('mdi:update', 'Last update', now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })),
    ].join('');
  }

  _dur(h) {
    if (!isFinite(h) || h <= 0) return '-';
    const m = Math.round(h * 60);
    return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`;
  }

  // isometric house + live boxes
  _flowSvg({ chg, dis, gin, gout, sol, home, soc }) {
    const P = (a, b, c, u, v) => [a[0] + u * (b[0] - a[0]) + v * (c[0] - a[0]), a[1] + u * (b[1] - a[1]) + v * (c[1] - a[1])];
    const poly = (pts, fill, extra = '') => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" ${extra}/>`;
    const quad = (a, b, c, u0, u1, v0, v1) => [P(a, b, c, u0, v0), P(a, b, c, u1, v0), P(a, b, c, u1, v1), P(a, b, c, u0, v1)];
    const A = [330, 250], B = [450, 310], Cc = [450, 390], D = [330, 330], E = [570, 250], F = [570, 330];
    const R1 = [390, 150], R2 = [510, 210], H = [450, 190];
    const lit = home > 50;
    const win = lit ? '#ffb43a' : '#22384d';
    const glow = lit ? 'filter="url(#glow)"' : '';
    const panels = [0, 1, 2, 3].map((i) => poly(quad(A, B, R1, 0.06 + i * 0.225, 0.06 + i * 0.225 + 0.2, 0.12, 0.88), 'url(#pv)', 'stroke="#3b6fb0" stroke-width="1.5"')).join('');
    const wins = [[0.12, 0.38], [0.5, 0.76]].map(([u0, u1]) => poly(quad(A, B, D, u0, u1, 0.22, 0.62), win, `stroke="#5a3b12" stroke-width="2" ${glow}`)).join('')
      + poly(quad(B, E, Cc, 0.35, 0.7, 0.25, 0.7), win, `stroke="#5a3b12" stroke-width="2" ${glow}`);
    const line = (d, col, on, rev) => `<path d="${d}" fill="none" stroke="${col}" stroke-opacity=".18" stroke-width="5"/>
      <path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="${on ? '10 10' : '2 10'}" class="${on ? (rev ? 'rev' : 'fwd') : ''}" stroke-opacity="${on ? 1 : 0.35}" style="${on ? `filter:drop-shadow(0 0 4px ${col})` : ''}"/>`;
    const box = (x, y, col, icon, label, val, sub, dashed) => {
      const [n, u] = pw(val);
      return `<div class="fbox" style="left:${x / 9}%;top:${y / 4.4}%;--c:${col};${dashed ? 'border-style:dashed' : ''}">
        <div class="fl">${label}</div><div class="fv">${this._icon(icon, col).replace('18px', '4.2cqw')}<span>${n}</span><em>${u}</em></div><div class="fs" style="color:${dashed ? col : ''}">${sub}</div></div>`;
    };
    const bState = dis > 20 ? 'Discharging' : chg > 20 ? 'Charging' : 'Idle';
    const gState = gout > gin ? 'Exporting' : gin > 20 ? 'Importing' : 'Idle';
    return `<svg viewBox="0 0 900 440" class="house">
      <defs>
        <linearGradient id="pv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d3f73"/><stop offset="1" stop-color="#10264a"/></linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      ${poly([[450, 160], [790, 330], [450, 470], [110, 330]], '#0e2233', 'stroke="#1e3a52"')}
      ${poly([R1, R2, E, H], '#1a2a3c')}
      ${poly([A, B, Cc, D], '#2a3a4e')}
      ${poly([B, E, F, Cc], '#3a4c62')}
      ${poly([B, E, R2], '#44576e')}
      ${poly([A, B, R2, R1], '#26354a', 'stroke="#4d6684" stroke-width="2"')}
      ${panels}${wins}
      ${line('M250,100 H300 L395,190', C.solar, sol > 20, false)}
      ${line('M540,255 V100 H650', C.home, home > 20, false)}
      ${line('M250,345 H546', C.batt, chg > 20 || dis > 20, chg > 20)}
      ${line('M650,345 H615 L579,330', C.grid, gin > 20 || gout > 20, gout > gin)}
      ${(() => {
        // battery unit mounted on the right wall: back face on the wall (u 0.74..0.94 from C to F), 16 deep, 42 high
        const up = (p) => [p[0], p[1] - 42];
        const P0 = P(Cc, F, Cc, 0.74, 0), P1 = P(Cc, F, Cc, 0.94, 0);
        const P2 = [P0[0] + 16, P0[1] + 8], P3 = [P1[0] + 16, P1[1] + 8];
        return poly([up(P0), up(P1), up(P3), up(P2)], '#f4f7fa')
          + poly([P0, P2, up(P2), up(P0)], '#b4c0cc')
          + poly([P2, P3, up(P3), up(P2)], '#d5dde5')
          + `<line x1="${P2[0] + 4}" y1="${P2[1] - 32}" x2="${P2[0] + 10}" y2="${P2[1] - 35}" stroke="${C.batt}" stroke-width="2"/>`;
      })()}
    </svg>
    ${box(30, 40, C.solar, 'mdi:solar-panel-large', 'SOLAR', sol, sol > 20 ? 'Producing' : 'Idle', true)}
    ${box(650, 40, C.home, 'mdi:home', 'HOME', home, 'In use')}
    ${box(30, 285, C.batt, soc > 60 ? 'mdi:battery-high' : soc > 25 ? 'mdi:battery-medium' : 'mdi:battery-low', 'BATTERY', Math.max(chg, dis), bState)}
    ${box(650, 285, C.grid, 'mdi:transmission-tower', 'GRID', Math.max(gin, gout), gState)}`;
  }

  // ---------- history ----------
  async _load() {
    if (!this._hass || this._loading) return;
    this._loading = true;
    this._loadedAt = Date.now();
    const day = new Date(this._day);
    const s = day, e = new Date(day); e.setDate(e.getDate() + 1);
    const E = this._e;
    const eIds = ['grid_import_energy', 'grid_export_energy', 'solar_energy', 'charge_energy', 'discharge_energy', 'charge_solar_energy', 'saving_total', 'grid_cost_total'].map((k) => E[k]);
    const q = (ids, period, types) => this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: s.toISOString(), end_time: e.toISOString(), statistic_ids: ids, period, types });
    try {
      // hourly rows only appear after the hour ends; today uses 5-minute rows so the current hour shows too
      // (5-minute rows are purged after purge_keep_days, so older days stay on hourly rows)
      const hr = await q(eIds, this._isToday() ? '5minute' : 'hour', ['change']);
      const fIds = [E.home_power, E.soc, E.soc_plan, E.charge_power, E.discharge_power, E.solar_power, E.grid_import_power, E.grid_export_power, E.pv_forecast];
      let fine = await q(fIds, '5minute', ['mean']);
      if (!(fine[E.home_power] || []).length) fine = await q(fIds, 'hour', ['mean']);
      // past days: prices from the recorder; 5-minute rows give exact quarter prices, older days only hourly means
      let price = null;
      if (!this._isToday()) {
        let bw = 0.25, rows = (await q([E.price], '5minute', ['mean']))[E.price] || [];
        if (!rows.length) { bw = 1; rows = (await q([E.price], 'hour', ['mean']))[E.price] || []; }
        const m = new Map(); // last row of each quarter, so a row that spans a price change is overwritten
        rows.forEach((r) => { if (r.mean == null) return; const t = new Date(r.start); m.set(Math.floor((t.getHours() + t.getMinutes() / 60) / bw) * bw, r.mean); });
        price = { bw, pts: [...m].map(([h, v]) => [h + bw / 2, v]) };
      }
      if (day.getTime() !== this._day.getTime()) return; // day changed while loading
      const hourly = (k) => { const a = new Array(24).fill(0); (hr[E[k]] || []).forEach((r) => { a[new Date(r.start).getHours()] += r.change || 0; }); return a; };
      const sum = (k) => (hr[E[k]] || []).reduce((t, r) => t + (r.change || 0), 0);
      const pts = (id, f = 1) => (fine[id] || []).filter((r) => r.mean != null).map((r) => { const d = new Date(r.start); return [d.getHours() + d.getMinutes() / 60, r.mean * f]; });
      const socPts = pts(E.soc);
      // net grid power: import minus export, both come from the same statistics periods
      const gExp = new Map(pts(E.grid_export_power, 0.001));
      const pg = pts(E.grid_import_power, 0.001).map(([h, v]) => [h, v - (gExp.get(h) || 0)]);
      const socStart = socPts.length ? socPts[0][1] : this._n('soc');
      const socEnd = this._isToday() ? this._n('soc') : socPts.length ? socPts[socPts.length - 1][1] : socStart;
      this._data = {
        gin: sum('grid_import_energy'), gout: sum('grid_export_energy'), solar: Math.max(sum('solar_energy'), 0),
        chg: sum('charge_energy'), dis: sum('discharge_energy'), chgSolar: sum('charge_solar_energy'),
        saving: sum('saving_total'), gridCost: sum('grid_cost_total'),
        socStart, socEnd,
        hChg: hourly('charge_energy'), hDis: hourly('discharge_energy'), hIn: hourly('grid_import_energy'), hOut: hourly('grid_export_energy'),
        home: pts(E.home_power, 0.001), soc: socPts, plan: pts(E.soc_plan), pc: pts(E.charge_power, 0.001), pd: pts(E.discharge_power, 0.001), ps: pts(E.solar_power, 0.001), pg, price, pf: pts(E.pv_forecast, 0.001),
      };
      this._renderHistory();
      this._renderLive();
    } catch (err) {
      this.$('sankey').innerHTML = `<div class="err">Could not load statistics: ${err.message || err}</div>`;
    } finally {
      this._loading = false;
    }
  }

  _renderHistory() {
    const d = this._data, $ = this.$;
    const chgSolar = Math.min(Math.max(d.chgSolar, 0), d.chg);
    const chgGrid = Math.max(d.chg - chgSolar, 0);
    const delta = ((d.socEnd - d.socStart) / 100) * this._cap;
    const stored = Math.max(delta, 0), drain = Math.max(-delta, 0);
    const loss = Math.max(d.chg + drain - d.dis - stored, 0);
    const exp = Math.min(d.gout, Math.max(d.solar - chgSolar, 0));
    const solarHome = Math.max(d.solar - chgSolar - exp, 0);
    const gridHome = Math.max(d.gin - chgGrid, 0);
    const home = gridHome + solarHome + d.dis;
    const today = this._isToday();
    $('sksub').textContent = `${today ? 'today' : this._day.toLocaleDateString()} · kWh`;
    $('sankey').innerHTML = this._sankeySvg({
      nodes: {
        grid: { c: 0, l: 'Grid', col: C.grid, sub: `${eur(d.gridCost)} grid cost` },
        solar: { c: 0, l: 'Solar', col: C.solar, sub: d.solar > 0 ? 'produced' : 'none' },
        drain: { c: 0, l: 'From storage', col: C.batt, sub: `SoC ${Math.round(d.socStart)}% → ${Math.round(d.socEnd)}%` },
        batt: { c: 1, l: 'Battery', col: C.batt, sub: `${kwh(d.chg)} in · ${kwh(d.dis)} out` },
        home: { c: 2, l: 'Home', col: C.home, sub: `${home ? Math.round((d.dis / home) * 100) : 0}% from battery` },
        export: { c: 2, l: 'Export', col: C.exp, sub: 'to grid' },
        stored: { c: 2, l: 'Still in battery', col: '#27ae60', sub: `SoC ${Math.round(d.socStart)}% → ${Math.round(d.socEnd)}%` },
        loss: { c: 2, l: 'Losses', col: C.loss, sub: `${d.chg ? Math.round((loss / d.chg) * 100) : 0}% of charge` },
      },
      links: [['grid', 'batt', chgGrid], ['solar', 'batt', chgSolar], ['drain', 'batt', drain], ['grid', 'home', gridHome], ['solar', 'home', solarHome], ['solar', 'export', exp], ['batt', 'home', d.dis], ['batt', 'stored', stored], ['batt', 'loss', loss]],
    });
    const hours = (a) => a.map((v, i) => [i + 0.5, v]);
    const nowH = today ? (Date.now() - this._day) / 3600000 : null;
    this._draw('ch2', { hover: true, now: nowH, series: [{ pts: hours(d.hChg), type: 'bar', col: C.batt, unit: 'kWh', name: 'Charge (kWh)' }, { pts: hours(d.hDis.map((v) => -v)), type: 'bar', col: C.grid, unit: 'kWh', abs: true, name: 'Discharge (kWh)' }] });
    // past plan from recorder statistics; for today also the forward plan from the forecast attribute
    const fc = [];
    if (today) {
      const st = this._hass.states[this._e.soc_plan];
      ((st && st.attributes.battery_scheduled_soc) || []).forEach((r) => {
        const t = new Date(r.date), h = (t - this._day) / 3600000;
        if (h >= 0 && h <= 24) fc.push([h, parseFloat(r.soc_batt_forecast)]);
      });
    }
    this._draw('ch1', { hover: true, now: nowH, rmax: 100, runit: '%', series: [
      { pts: d.home, type: 'area', col: C.grid, name: 'Home usage (kW)' },
      { pts: d.plan.concat(fc), type: 'line', col: C.home, axis: 'r', dash: true, unit: '%', dec: 0, name: 'Planned SoC (%)' },
      { pts: d.soc, type: 'line', col: C.batt, axis: 'r', unit: '%', dec: 0, name: 'Battery SoC (%)' }] });
    this._renderPower();
    this._renderSolar();
    this._renderPrice();
    this._draw('ch3', { hover: true, now: nowH, series: [{ pts: hours(d.hIn), type: 'bar', col: C.grid, unit: 'kWh', name: 'Import (kWh)' }, { pts: hours(d.hOut.map((v) => -v)), type: 'bar', col: C.exp, unit: 'kWh', abs: true, name: 'Export (kWh)' }] });
  }

  _sankeySvg({ nodes, links }) {
    const W = 1200, H = 220, NW = 8, GAP = 26, X = [150, 596, 1030];
    links = links.filter((l) => l[2] > 0.01);
    if (!links.length) return '<div class="err">No energy data for this day.</div>';
    const used = {};
    links.forEach(([a, b, v]) => {
      used[a] = used[a] || { in: 0, out: 0 }; used[b] = used[b] || { in: 0, out: 0 };
      used[a].out += v; used[b].in += v;
    });
    const cols = [[], [], []];
    Object.keys(nodes).forEach((k) => { if (used[k]) cols[nodes[k].c].push(k); });
    const val = (k) => Math.max(used[k].in, used[k].out);
    const k = Math.min(...cols.filter((c) => c.length).map((c) => (H - GAP * (c.length - 1)) / c.reduce((t, n) => t + val(n), 0)));
    const pos = {};
    cols.forEach((c, ci) => {
      const tot = c.reduce((t, n) => t + val(n) * k, 0) + GAP * (c.length - 1);
      let y = 20 + (H - tot) / 2;
      c.forEach((n) => { pos[n] = { x: X[ci], y, h: Math.max(val(n) * k, 2), oo: 0, io: 0 }; y += val(n) * k + GAP; });
    });
    let defs = '', paths = '';
    links.forEach(([a, b, v], i) => {
      const s = pos[a], t = pos[b], h = v * k;
      const sx = s.x + NW, tx = t.x, sy = s.y + s.oo, ty = t.y + t.io, mx = (sx + tx) / 2;
      s.oo += h; t.io += h;
      defs += `<linearGradient id="g${i}" gradientUnits="userSpaceOnUse" x1="${sx}" x2="${tx}" y1="0" y2="0"><stop offset="0" stop-color="${nodes[a].col}"/><stop offset="1" stop-color="${nodes[b].col}"/></linearGradient>`;
      paths += `<path d="M${sx},${sy} C${mx},${sy} ${mx},${ty} ${tx},${ty} L${tx},${ty + h} C${mx},${ty + h} ${mx},${sy + h} ${sx},${sy + h} Z" fill="url(#g${i})" fill-opacity=".45"><title>${nodes[a].l} → ${nodes[b].l}: ${kwh(v)} kWh</title></path>`;
    });
    const labels = Object.keys(pos).map((n) => {
      const p = pos[n], nd = nodes[n], c = nd.c;
      const tx = c === 0 ? p.x - 10 : c === 2 ? p.x + NW + 10 : p.x + NW / 2;
      const ty = c === 1 ? p.y - 18 : p.y + p.h / 2 - 2;
      const anchor = c === 0 ? 'end' : c === 2 ? 'start' : 'middle';
      return `<rect x="${p.x}" y="${p.y}" width="${NW}" height="${p.h}" rx="2" fill="${nd.col}" style="filter:drop-shadow(0 0 5px ${nd.col})"/>
        <text x="${tx}" y="${ty}" text-anchor="${anchor}" class="skl">${nd.l} <tspan class="skv">${kwh(val(n))}</tspan></text>
        <text x="${tx}" y="${ty + 14}" text-anchor="${anchor}" class="sks">${nd.sub}</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H + 40}" class="sksvg"><defs>${defs}</defs>${paths}${labels}</svg>`;
  }

  _chart({ series, rmax, runit, lmin, lmax, lunit = '', now, hidden, W = 600, H = 200, span = 24, ystep, ydec = 0, rmin = 0, rstep = 20, hover }) {
    const off = (i) => hidden && hidden.has(String(i));
    const L = 36, R = rmax ? 48 : 10, T = 22, B = 20;
    const pw_ = W - L - R, ph = H - T - B;
    const left = series.filter((s, i) => s.axis !== 'r' && !off(i));
    const vals = left.flatMap((s) => s.pts.map((p) => p[1]));
    const vmax = Math.max(0, ...vals);
    const max = lmax || (ystep ? Math.max(ystep, Math.ceil(vmax / ystep) * ystep) : Math.max(1, Math.ceil(vmax)));
    const min = lmin != null ? lmin : Math.min(0, Math.floor(Math.min(0, ...vals)));
    const base = Math.min(Math.max(0, min), max); // bars and areas start here: 0, or the axis bottom when lmin is above 0
    const x = (h) => L + (h / span) * pw_;
    const y = (v) => T + ((max - v) / (max - min)) * ph;
    const yr = (v) => T + ((rmax - v) / (rmax - rmin)) * ph;
    let g = '';
    const step = lmin != null ? (max - min) / 4 : ystep || (max > 10 ? 20 : 1);
    for (let i = 0; min + i * step <= max + 1e-9; i++) { const v = min + i * step; g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${L - 6}" y="${y(v) + 4}" class="ax" text-anchor="end">${v.toFixed(ydec)}${lunit}</text>`; }
    if (rmax) for (let v = rmin; v <= rmax + 1e-9; v += rstep) g += `<text x="${W - R + 6}" y="${yr(v) + 4}" class="ax">${v}${runit}</text>`;
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let h = 0; h < span; h += span > 24 ? 6 : 4) {
      const lab = h && h % 24 === 0 ? days[new Date(this._midnight(new Date()).getTime() + h * 3600000).getDay()] : `${String(h % 24).padStart(2, '0')}:00`;
      if (h && h % 24 === 0) g += `<line x1="${x(h)}" x2="${x(h)}" y1="${T}" y2="${T + ph}" class="gl"/>`;
      g += `<text x="${x(h)}" y="${H - 4}" class="ax" text-anchor="middle">${lab}</text>`;
    }
    g += `<line x1="${L}" x2="${W - R}" y1="${y(base)}" y2="${y(base)}" stroke="#3a5068"/>`;
    if (now != null) g += `<line x1="${x(now)}" x2="${x(now)}" y1="${T}" y2="${T + ph}" stroke="#dfe8f1" stroke-opacity=".5" stroke-dasharray="3 4"/><text x="${x(now) + 4}" y="${T + 10}" class="ax">now</text>`;
    let body = '', legend = '';
    series.forEach((s, i) => {
      const yy = s.axis === 'r' ? yr : y;
      legend += `<g transform="translate(${W / 2 - series.length * 70 + i * 140},8)" ${hidden ? `data-s="${i}" class="lg"` : ''} opacity="${off(i) ? 0.3 : 1}"><rect x="-4" y="-9" width="136" height="16" fill="transparent"/><rect width="14" height="3" y="-2" fill="${s.col}"/><text x="20" y="2" class="ax">${s.name}</text></g>`;
      if (!s.pts.length || off(i)) return;
      if (s.type === 'bar') {
        const bw = (pw_ / span) * (s.bw || 1) * (s.bw ? 0.8 : 0.55);
        s.pts.forEach(([h, v, c]) => {
          const t = new Date(this._midnight(new Date()).getTime() + (h - (s.bw || 1) / 2) * 3600000).toLocaleTimeString([], { weekday: span > 24 ? 'short' : undefined, hour: '2-digit', minute: '2-digit' });
          if (Math.abs(v) > 0.005 || base) body += `<rect x="${x(h) - bw / 2}" y="${Math.min(y(v), y(base) - 1.5)}" width="${bw}" height="${Math.max(1.5, Math.abs(y(v) - y(base)))}" fill="${c || s.col}" rx="1">${hover ? '' : `<title>${t} ${v.toFixed(s.dec || 2)} ${s.unit || 'kWh'}</title>`}</rect>`;
        });
      } else {
        const d = s.pts.map((p, j) => `${j ? 'L' : 'M'}${x(p[0]).toFixed(1)},${yy(p[1]).toFixed(1)}`).join(' ');
        if (s.type === 'area') {
          body += `<path d="${d} L${x(s.pts[s.pts.length - 1][0])},${y(base)} L${x(s.pts[0][0])},${y(base)} Z" fill="${s.col}" fill-opacity=".18"/>`;
        }
        body += `<path d="${d}" fill="none" stroke="${s.col}" stroke-width="${s.type === 'line' ? 2.5 : 1.5}" ${s.dash ? 'stroke-dasharray="8 6"' : ''} style="filter:drop-shadow(0 0 3px ${s.col})"/>`;
      }
    });
    return `<svg viewBox="0 0 ${W} ${H}" class="chart" data-g="${[L, pw_, span, W, T, ph, min, max, rmin, rmax].join(',')}">${g}${body}${legend}<g class="hov"></g></svg>`;
  }
}

const CSS = `
:host{display:block}
.wrap{background:#06101a;color:#dfe8f1;font-family:Rajdhani,'Segoe UI',sans-serif;padding:8px;border-radius:12px;display:flex;flex-direction:column;gap:8px}
small{display:block;font-size:11px;color:${C.muted}}
.dim{color:#5d7286;font-size:10px}
.panel{background:linear-gradient(180deg,#0c1a28,#09141f);border:1px solid #17293b;border-radius:10px;padding:10px 12px;position:relative;min-width:0}
.ttl{font-size:12px;letter-spacing:.06em;font-weight:700;text-transform:uppercase;display:flex;gap:6px;align-items:center}
.hlogo{height:1.25em;width:1.25em;vertical-align:-.25em;margin-right:6px}
.pnow{color:#e05ca8;text-transform:none;letter-spacing:0}
.sub{font-weight:500;color:${C.muted};text-transform:none;letter-spacing:0}
.pill{margin-left:auto;border:1px solid ${C.grid};color:${C.grid};border-radius:20px;padding:1px 9px;font-size:11px;text-transform:none;letter-spacing:0}
.hdr{display:flex;justify-content:space-between;align-items:center;padding:2px 8px;position:relative}
.run{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:6px;background:#0a1724;border:1px solid #17293b;color:#dfe8f1;border-radius:8px;height:36px;padding:0 14px;cursor:pointer;font-family:inherit;font-size:14px;font-weight:600}.run:hover{border-color:#2f9bff}
.brand{display:flex;align-items:center;gap:10px}.brand>b{font-size:22px;letter-spacing:.2em}
.back{background:#0a1724;border:1px solid #17293b;color:#dfe8f1;border-radius:8px;width:36px;height:36px;cursor:pointer;display:flex;align-items:center;justify-content:center}.back:hover{border-color:#2f9bff}
.brand .sep{width:1px;height:30px;background:#22364a}.brand .model{font-size:17px}
.right{display:flex;align-items:center;gap:10px}.right b{font-size:13px}.right .clock{font-size:20px}
.badge{display:flex;align-items:center;gap:4px;border:1px solid;border-radius:6px;padding:3px 10px;font-size:12px}
.badge.on{color:${C.batt};border-color:${C.batt};background:#0d2a1a}.badge.off{color:${C.loss};border-color:${C.loss}}
.row1{display:grid;grid-template-columns:44fr 21fr 33fr;gap:8px}
.row3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.flow{position:relative;aspect-ratio:900/440;margin-top:4px;container-type:inline-size}
.house{position:absolute;inset:0;width:100%;height:100%}
.fwd{animation:dash 1s linear infinite}.rev{animation:dash 1s linear infinite reverse}
@keyframes dash{to{stroke-dashoffset:-20}}
.fbox{position:absolute;width:24.4%;height:27%;box-sizing:border-box;border:2px solid var(--c);border-radius:12px;background:rgba(6,16,26,.85);
  box-shadow:0 0 14px color-mix(in srgb,var(--c) 45%,transparent),inset 0 0 18px color-mix(in srgb,var(--c) 12%,transparent);
  display:flex;flex-direction:column;justify-content:center;gap:.5cqw;padding:0 4%;overflow:hidden;line-height:1.1}
.fl,.fs{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fl{font-size:2.3cqw;font-weight:700;letter-spacing:.06em;text-align:center}
.fv{display:flex;align-items:center;justify-content:center;gap:.8cqw;white-space:nowrap}
.fv>*{flex-shrink:0}
.fv span{font-size:3.9cqw;font-weight:700}.fv em{font-style:normal;font-size:2.6cqw;font-weight:700;padding-right:.2em}
.fs{font-size:2.2cqw;text-align:center;color:#c9d6e2}
.ring{display:block;width:72%;margin:6px auto}
.ring line{stroke-linecap:round}
.big{font-size:34px;font-weight:700;fill:#eaf2f9;text-anchor:middle}.tiny{font-size:7.5px;fill:${C.muted};text-anchor:middle}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:5px}
.tile{background:#0a1724;border:1px solid #17293b;border-radius:6px;padding:4px 8px}
.tile small{display:flex;align-items:center;gap:3px;--mdc-icon-size:12px}.tile b{font-size:15px;text-transform:capitalize}
.tile.wide{margin-top:5px;display:flex;justify-content:space-between;align-items:center}
.save{display:flex;flex-direction:column}
.savetop{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.money{font-size:40px;font-weight:700;color:${C.batt};line-height:1.1}
table{width:100%;border-collapse:collapse;font-size:12px}td{padding:4px 0;border-bottom:1px solid #17293b}td:last-child{text-align:right;font-weight:700}
.three{display:grid;grid-template-columns:repeat(3,1fr);margin-top:12px;border-top:1px solid #17293b;padding-top:8px}
.three>div{border-left:1px solid #17293b;padding-left:8px}.three>div:first-child{border:0;padding:0}.three b{font-size:17px}
.tariff{display:grid;grid-template-columns:1fr 1fr;margin-top:6px}
.tariff>div{display:flex;gap:8px;align-items:center}.tariff b{font-size:18px}
.nav{display:flex;gap:6px;margin-top:6px;align-items:stretch}
.nav button{background:#0a1724;border:1px solid #17293b;color:#dfe8f1;border-radius:6px;cursor:pointer;padding:0 8px;font-family:inherit}
.nav button:disabled{opacity:.35;cursor:default}.nav .txt{font-size:12px}
.pick{flex:1;display:flex;align-items:center;gap:8px;background:#0a1d33;border:1px solid #1d3d63;border-radius:6px;padding:4px 10px;position:relative;cursor:pointer}
.pick b{font-size:14px;text-transform:capitalize}
.pick input{position:absolute;inset:0;opacity:0;cursor:pointer}
.sk{min-height:120px}.sksvg{width:100%;display:block}
.skl{font-size:13px;font-weight:700;fill:#dfe8f1}.skv{font-size:15px}.sks{font-size:10px;fill:${C.muted}}
.chart{width:100%;display:block}.lg{cursor:pointer}.hov{pointer-events:none}.tt{font-size:12px;fill:#dfe8f1}.tt.b{font-weight:700}
.row2{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.gl{stroke:#15273a}.ax{font-size:10px;fill:${C.muted}}
.foot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}
.foot>div{display:flex;align-items:center;gap:8px;flex:1;min-width:120px;border-left:1px solid #17293b;padding-left:10px}
.foot>div:first-child{border:0}.foot b{font-size:16px}
.err{color:${C.muted};padding:20px;text-align:center}
@media (max-width:1100px){.row1,.row2,.row3{grid-template-columns:1fr}.hdr{flex-wrap:wrap;gap:8px}.run{position:static;transform:none}}
`;

customElements.define('stream-energy-card', StreamEnergyCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'stream-energy-card', name: 'Stream energy card', description: 'Home battery dashboard: live flow, savings, daily sankey and charts.' });
