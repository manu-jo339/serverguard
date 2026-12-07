import './style.css'

const icon = (name, size = 18) => {
  const paths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
    boxes: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    terminal: '<path d="m4 17 6-6-6-6M12 19h8"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.9Z"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4"/>',
    memory: '<path d="M2 8h20v8H2zM6 8V5m4 3V5m4 3V5m4 3V5M6 16v3m4-3v3m4-3v3m4-3v3"/>',
    disk: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    alert: '<path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 4h.01"/>',
    external: '<path d="M14 3h7v7m0-7-9 9"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.grid}</svg>`
}

const nav = [
  ['Overview', 'grid', 'overview'],
  ['Infrastructure', 'server', 'infrastructure'],
  ['Kubernetes', 'boxes', 'kubernetes'],
  ['Security center', 'shield', 'security'],
  ['Network', 'network', 'network'],
  ['Activity logs', 'terminal', 'logs']
]

const state = { page: 'overview', lastUpdated: new Date(), alerts: 3 }

function metricCard(label, value, unit, iconName, change, tone, points) {
  return `<article class="metric-card">
    <div class="metric-top"><span class="metric-icon ${tone}">${icon(iconName, 18)}</span><span class="metric-change ${change.startsWith('+') ? 'warn' : 'good'}">${change}</span></div>
    <div class="metric-label">${label}</div>
    <div class="metric-value">${value}<small>${unit}</small></div>
    <div class="sparkline">${points.map((p, i) => `<i style="height:${p}%"></i>`).join('')}</div>
  </article>`
}

function render() {
  const active = nav.find(n => n[2] === state.page)
  document.querySelector('#app').innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <a class="brand" href="#" data-page="overview">
          <span class="brand-mark">${icon('shield', 23)}</span>
          <span><b>SERVER<span>GUARD</span></b><small>SECURITY OPERATIONS</small></span>
        </a>
        <div class="side-label">WORKSPACE</div>
        <nav class="nav-list">
          ${nav.map(([label, ico, id]) => `<button class="nav-item ${state.page === id ? 'active' : ''}" data-page="${id}">${icon(ico)}<span>${label}</span>${id === 'security' ? '<em>3</em>' : ''}</button>`).join('')}
        </nav>
        <div class="sidebar-bottom">
          <div class="cluster-mini">
            <div class="cluster-mini-head"><span class="live-dot"></span> CLUSTER STATUS</div>
            <strong>k3s-lab</strong>
            <div class="cluster-mini-row"><span>Nodes online</span><b>2 / 2</b></div>
            <div class="cluster-mini-row"><span>Pods running</span><b>8</b></div>
            <div class="cluster-progress"><i></i></div>
          </div>
          <button class="nav-item" data-page="settings">${icon('settings')}<span>Settings</span></button>
          <div class="profile"><div class="avatar">SG</div><div><b>Administrator</b><small>Local session</small></div><span class="profile-dots">•••</span></div>
        </div>
      </aside>

      <main class="main-content">
        <header class="topbar">
          <div class="breadcrumb"><span>Workspace</span>${icon('arrow', 14)}<b>${active?.[0] || 'Settings'}</b></div>
          <div class="top-actions"><span class="demo-pill"><i></i> DEMO DATA</span><button class="icon-btn" aria-label="Search">${icon('search')}</button><button class="icon-btn notification" aria-label="Notifications">${icon('bell')}<i></i></button><div class="top-date">${new Intl.DateTimeFormat('fr-FR',{dateStyle:'medium'}).format(new Date())}</div></div>
        </header>

        <section class="page-heading">
          <div><div class="eyebrow">SECURITY OPERATIONS CENTER <span> / 01</span></div><h1>${pageTitle()}</h1><p>${pageSubtitle()}</p></div>
          <div class="heading-actions"><button class="btn btn-ghost" id="refresh">${icon('activity', 16)} Refresh data</button><button class="btn btn-primary" id="export">${icon('arrow', 16)} Export report</button></div>
        </section>

        ${state.page === 'overview' ? overview() : modulePage()}
        <footer><span><i class="live-dot"></i> SERVERGUARD SYSTEMS OPERATIONAL</span><span>Frontend preview · v1.0.0 <b>•</b> Data is simulated</span></footer>
      </main>
    </div>`

  document.querySelectorAll('[data-page]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault()
    state.page = el.dataset.page
    render()
  }))
  document.querySelector('#refresh')?.addEventListener('click', refresh)
  document.querySelector('#export')?.addEventListener('click', exportReport)
  document.querySelectorAll('.alert-row').forEach(el => el.addEventListener('click', () => {
    state.page = 'security'; render()
  }))
}

function pageTitle() {
  return ({overview:'Infrastructure overview', infrastructure:'Infrastructure health', kubernetes:'Kubernetes overview', security:'Security center', network:'Network monitor', logs:'Activity logs', settings:'Settings'})[state.page]
}
function pageSubtitle() {
  return ({overview:'Real-time visibility across your infrastructure and security posture.', infrastructure:'Monitor host resources, uptime and critical services.', kubernetes:'Track cluster nodes, workloads and orchestration health.', security:'Review threat signals and security events from your environment.', network:'Observe network interfaces and connectivity status.', logs:'A chronological view of important infrastructure events.', settings:'Configure your ServerGuard workspace.'})[state.page]
}

function overview() {
  return `
    <section class="status-banner"><div class="status-symbol">${icon('check', 22)}</div><div><b>All systems operational</b><span>Your Kubernetes lab is reporting healthy status in this preview.</span></div><div class="banner-right"><span>LAST CHECK</span><b id="last-check">Just now</b></div></section>
    <section class="metrics-grid">
      ${metricCard('CPU UTILIZATION','24.8','%','cpu','-3.2%','green',[32,44,37,52,45,61,50,43,57,48,65,52])}
      ${metricCard('MEMORY USAGE','6.4','GB / 16 GB','memory','+1.4%','blue',[38,42,40,51,48,54,60,56,64,59,68,62])}
      ${metricCard('DISK CAPACITY','68','%','disk','+0.8%','purple',[30,34,35,40,39,43,48,46,52,55,54,58])}
      ${metricCard('SYSTEM UPTIME','12d 08h','','clock','Stable','cyan',[75,75,75,75,75,75,75,75,75,75,75,75])}
    </section>
    <section class="content-grid">
      <article class="panel resource-panel">
        <div class="panel-heading"><div><h2>Resource utilization</h2><p>Host performance · Last 60 minutes</p></div><button class="select-like">Last hour⌄</button></div>
        <div class="chart-legend"><span><i class="legend-cpu"></i> CPU</span><span><i class="legend-ram"></i> Memory</span></div>
        <div class="chart-wrap"><div class="chart-y"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div><div class="chart-main"><div class="chart-grid-lines"><i></i><i></i><i></i><i></i><i></i></div><svg class="line-chart" viewBox="0 0 700 210" preserveAspectRatio="none"><defs><linearGradient id="cpuFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#37e6a5" stop-opacity=".22"/><stop offset="1" stop-color="#37e6a5" stop-opacity="0"/></linearGradient></defs><path d="M0 142 C35 135 40 108 75 118 S120 147 155 122 S200 100 235 112 S275 90 315 106 S355 130 390 100 S430 86 470 96 S510 120 550 90 S610 74 650 92 S680 84 700 70 L700 210 L0 210Z" fill="url(#cpuFill)"/><path d="M0 142 C35 135 40 108 75 118 S120 147 155 122 S200 100 235 112 S275 90 315 106 S355 130 390 100 S430 86 470 96 S510 120 550 90 S610 74 650 92 S680 84 700 70" fill="none" stroke="#39e6a6" stroke-width="2.5"/><path d="M0 165 C40 160 50 155 85 160 S140 145 175 151 S220 138 255 148 S310 135 350 143 S400 130 440 140 S490 128 530 137 S580 120 620 132 S670 119 700 125" fill="none" stroke="#55a8ff" stroke-width="2" stroke-dasharray="5 4"/></svg><div class="chart-x"><span>14:30</span><span>14:40</span><span>14:50</span><span>15:00</span><span>15:10</span><span>15:20</span><span>15:30</span></div></div></div>
        <div class="chart-foot"><span><b class="green-text">24.8%</b> Current CPU</span><span><b class="blue-text">40.1%</b> Current memory</span><span class="muted">Illustrative values</span></div>
      </article>
      <article class="panel cluster-panel">
        <div class="panel-heading"><div><h2>Cluster health</h2><p>k3s · Node status</p></div><span class="tag tag-green">HEALTHY</span></div>
        <div class="cluster-score"><div class="score-ring"><div><strong>100</strong><small>HEALTH</small></div></div><div><b>Cluster stable</b><span>All nodes responding</span></div></div>
        <div class="node-list">
          <div class="node-row"><span class="node-icon">${icon('server',17)}</span><div><b>k3s-serveur</b><small>Control plane · 192.168.56.10</small></div><span class="tag tag-green">READY</span></div>
          <div class="node-row"><span class="node-icon">${icon('server',17)}</span><div><b>k3s-agent</b><small>Worker · 192.168.56.11</small></div><span class="tag tag-green">READY</span></div>
        </div>
        <div class="cluster-stats"><div><b>8</b><span>Pods running</span></div><div><b>5</b><span>Deployments</span></div><div><b>4</b><span>Namespaces</span></div></div>
      </article>
    </section>
    <section class="content-grid lower-grid">
      <article class="panel alerts-panel"><div class="panel-heading"><div><h2>Recent security events</h2><p>Latest signals from security monitoring</p></div><button class="text-link" data-page="security">View all ${icon('arrow',14)}</button></div>
        <div class="alert-list">
          <div class="alert-row"><span class="alert-icon high">${icon('alert',17)}</span><div><b>Multiple SSH authentication failures</b><small>192.168.56.25 · 4 minutes ago</small></div><span class="severity sev-high">HIGH</span></div>
          <div class="alert-row"><span class="alert-icon medium">${icon('alert',17)}</span><div><b>Package update available</b><small>k3s-agent · 18 minutes ago</small></div><span class="severity sev-medium">MEDIUM</span></div>
          <div class="alert-row"><span class="alert-icon low">${icon('check',17)}</span><div><b>Wazuh agent connection restored</b><small>ubuntu-node · 32 minutes ago</small></div><span class="severity sev-low">INFO</span></div>
        </div>
      </article>
      <article class="panel services-panel"><div class="panel-heading"><div><h2>Critical services</h2><p>Service availability snapshot</p></div><span class="tag tag-green">4 / 4 UP</span></div>
        ${[['Kubernetes API','6443','Operational'],['SSH daemon','22','Operational'],['Traefik ingress','80 / 443','Operational'],['Wazuh manager','55000','Demo only']].map(([n,p,s])=>`<div class="service-row"><span class="service-dot"></span><div><b>${n}</b><small>Port ${p}</small></div><span>${s}</span></div>`).join('')}
      </article>
    </section>`
}

function modulePage() {
  const rows = {
    infrastructure: [['CPU','24.8%','Normal'],['Memory','6.4 GB / 16 GB','Normal'],['Disk','68% used','Attention'],['System uptime','12 days, 8 hours','Normal']],
    kubernetes: [['k3s-serveur','Ready · Control plane','Healthy'],['k3s-agent','Ready · Worker','Healthy'],['Pods','8 Running / 8 total','Healthy'],['Deployments','5 available','Healthy']],
    security: [['SSH authentication failures','High · 192.168.56.25','Review'],['Package update available','Medium · k3s-agent','Review'],['Wazuh agent connection restored','Info · ubuntu-node','Resolved']],
    network: [['enp0s3','10.0.2.15 · DHCP','Up'],['enp0s8','192.168.56.10/24','Up'],['Cluster connectivity','2 nodes reachable','Healthy'],['Ingress','Traefik · ports 80/443','Up']],
    logs: [['15:28:04','SSH authentication failure detected','Warning'],['15:14:22','k3s-agent node heartbeat received','Info'],['14:59:11','Wazuh agent status changed','Info'],['14:42:37','Cluster health check completed','Success']],
    settings: [['Data source','Demo mode','Not connected'],['Kubernetes API','Not configured','Pending'],['Wazuh API','Not configured','Pending'],['Refresh interval','30 seconds','Default']]
  }[state.page] || []
  return `<section class="panel table-panel"><div class="panel-heading"><div><h2>${pageTitle()}</h2><p>Preview data — backend integration will be configured next.</p></div><span class="tag tag-blue">PREVIEW</span></div><div class="data-table"><div class="table-head"><span>RESOURCE</span><span>DETAILS</span><span>STATUS</span></div>${rows.map(r=>`<div class="table-row"><b>${r[0]}</b><span>${r[1]}</span><span class="table-status">${r[2]}</span></div>`).join('')}</div></section><section class="integration-note"><span>${icon('shield',20)}</span><div><b>Live integration not connected yet</b><p>These values are demonstration data. The next phase will connect ServerGuard to the Kubernetes API and Wazuh through a secured backend service.</p></div></section>`
}

function refresh() {
  state.lastUpdated = new Date()
  const b = document.querySelector('#refresh')
  b.innerHTML = `${icon('check',16)} Refreshed`
  const check = document.querySelector('#last-check')
  if (check) check.textContent = 'Just now'
  setTimeout(() => { if (b.isConnected) b.innerHTML = `${icon('activity',16)} Refresh data` }, 1600)
}
function exportReport() {
  const report = `SERVERGUARD — DEMO REPORT\nGenerated: ${new Date().toISOString()}\n\nThis report contains demonstration data only.\nCluster: k3s-lab\nNodes: 2/2 Ready\nPods: 8 Running\nCPU: 24.8%\nMemory: 6.4 GB / 16 GB\nDisk: 68%\nSecurity events: 3\n\nLive Kubernetes and Wazuh integrations are not connected yet.`
  const blob = new Blob([report], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = 'serverguard-report.txt'; a.click()
  URL.revokeObjectURL(url)
}

render()
