(function (global) {
  'use strict';

  let activeScenario = 'tcp';
  let scenarioStep = 0;
  let portFilter = 'all';
  let ipInput = '192.168.1.45/24';
  let fwPort = '443';
  let fwProto = 'TCP';
  let fwSource = '203.0.113.45';
  let fwAllowSshTrustedOnly = true;

  function inspectIpv4(raw) {
    const cleaned = String(raw || '').trim();
    const parts = cleaned.split('/');
    const ipStr = parts[0];
    const cidr = parts.length > 1 ? Number(parts[1]) : 24;

    const rawOctets = ipStr.split('.');
    const validIp = rawOctets.length === 4 && rawOctets.every((s) => /^\d{1,3}$/.test(s) && Number(s) >= 0 && Number(s) <= 255);
    const validCidr = Number.isInteger(cidr) && cidr >= 0 && cidr <= 32;

    if (!validIp || !validCidr) {
      return { valid: false };
    }

    const nums = rawOctets.map(Number);
    const ipInt = ((nums[0] << 24) >>> 0) + (nums[1] << 16) + (nums[2] << 8) + nums[3];
    const maskInt = cidr === 0 ? 0 : ((0xffffffff << (32 - cidr)) >>> 0);
    const netInt = (ipInt & maskInt) >>> 0;
    const bcastInt = (netInt | (~maskInt >>> 0)) >>> 0;

    function intToIp(val) {
      return [(val >>> 24) & 255, (val >>> 16) & 255, (val >>> 8) & 255, val & 255].join('.');
    }

    let scope = 'Public Internet IP';
    let scopeBadge = 'badge-blue';
    if (nums[0] === 127) {
      scope = 'Loopback (Localhost)';
      scopeBadge = 'badge-purple';
    } else if (
      nums[0] === 10 ||
      (nums[0] === 172 && nums[1] >= 16 && nums[1] <= 31) ||
      (nums[0] === 192 && nums[1] === 168)
    ) {
      scope = 'Private RFC 1918 (LAN)';
      scopeBadge = 'badge-green';
    } else if (nums[0] === 169 && nums[1] === 254) {
      scope = 'Link-Local (APIPA)';
      scopeBadge = 'badge-amber';
    }

    const totalAddrs = Math.pow(2, 32 - cidr);
    const usableHosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : Math.max(0, totalAddrs - 2);

    return {
      valid: true,
      ip: ipStr,
      cidr,
      scope,
      scopeBadge,
      mask: intToIp(maskInt),
      network: intToIp(netInt),
      broadcast: intToIp(bcastInt),
      usableHosts: usableHosts.toLocaleString(),
      binary: nums.map((n) => n.toString(2).padStart(8, '0')).join('.')
    };
  }

  function evaluateFirewall(src, portNum, proto, sshTrustedOnly) {
    const p = Number(portNum);
    const rules = [
      { id: 1, action: 'ALLOW', port: 443, proto: 'TCP', source: 'ANY', note: 'Allow public HTTPS web traffic' },
      { id: 2, action: 'ALLOW', port: 80, proto: 'TCP', source: 'ANY', note: 'Allow HTTP redirect to HTTPS' },
      {
        id: 3,
        action: 'ALLOW',
        port: 22,
        proto: 'TCP',
        source: sshTrustedOnly ? '10.0.0.5' : 'ANY',
        note: sshTrustedOnly ? 'Allow SSH only from Admin VPN (10.0.0.5)' : 'Allow SSH from any IP (Risky!)'
      },
      { id: 4, action: 'DENY', port: 3306, proto: 'TCP', source: 'ANY', note: 'Block external MySQL database access' },
      { id: 5, action: 'DENY', port: '*', proto: '*', source: 'ANY', note: 'Default Deny Catch-All Policy' }
    ];

    for (const rule of rules) {
      const portMatch = rule.port === '*' || rule.port === p;
      const protoMatch = rule.proto === '*' || rule.proto === proto;
      const srcMatch = rule.source === 'ANY' || rule.source === src.trim();
      if (portMatch && protoMatch && srcMatch) {
        return { matched: rule, rules };
      }
    }
    return { matched: rules[rules.length - 1], rules };
  }

  function renderNetworking(container) {
    const { NETWORKING_TOPICS, COMMON_PORTS, HANDSHAKE_SCENARIOS, UI, icon } = global.CyberLearn;
    const { escapeHtml } = UI;

    const scenario = HANDSHAKE_SCENARIOS[activeScenario];
    const stepObj = scenario.steps[scenarioStep] || scenario.steps[0];
    const ipData = inspectIpv4(ipInput);
    const fwResult = evaluateFirewall(fwSource, fwPort, fwProto, fwAllowSshTrustedOnly);

    const filteredPorts = COMMON_PORTS.filter((p) => {
      if (portFilter === 'encrypted') return p.encrypted;
      if (portFilter === 'plaintext') return !p.encrypted;
      return true;
    });

    container.innerHTML = `
      <div class="view-enter">
        <div class="page-header">
          <div class="container">
            <div class="eyebrow">${icon('network', 15)}<span>Interactive Learning Hub</span></div>
            <h1 class="page-title">Networking Learning Hub</h1>
            <p class="page-subtitle">Explore TCP/IP, DNS, HTTP/HTTPS, IP &amp; MAC addresses, ports, and firewalls with visual packet simulators and live testers.</p>
          </div>
        </div>

        <section class="section-tight">
          <div class="container">
            <h2 style="font-size:1.45rem;margin-bottom:18px;">Core Networking Concepts</h2>
            <div class="grid-2" style="margin-bottom:44px;">
              ${NETWORKING_TOPICS.map((topic) => `
                <article class="card">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">
                    <h3 style="font-size:1.18rem;">${escapeHtml(topic.title)}</h3>
                    <span class="badge badge-blue">${escapeHtml(topic.badge)}</span>
                  </div>
                  <p style="font-size:0.95rem;margin-bottom:12px;">${escapeHtml(topic.summary)}</p>
                  <ul class="lesson-bullets" style="font-size:0.89rem;margin-bottom:14px;">
                    ${topic.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
                  </ul>
                  <div style="padding:11px 13px;border-radius:var(--radius-sm);background:rgba(0,245,155,0.07);border:1px solid rgba(0,245,155,0.2);font-size:0.86rem;">
                    <strong class="text-green">Security Takeaway:</strong>
                    <span class="text-muted">${escapeHtml(topic.securityTakeaway)}</span>
                  </div>
                </article>
              `).join('')}
            </div>

            <div class="eyebrow">${icon('zap', 14)}<span>Hands-On Simulations</span></div>
            <h2 style="font-size:1.55rem;margin-bottom:20px;">Interactive Networking Labs</h2>

            <div class="grid-2" style="margin-bottom:24px;">
              <!-- Lab 1: TCP & DNS Simulator -->
              <div class="card">
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
                  <div>
                    <span class="badge badge-green" style="margin-bottom:6px;">Lab 1</span>
                    <h3 style="font-size:1.18rem;">${escapeHtml(scenario.title)}</h3>
                  </div>
                  <div class="chip-row">
                    <button type="button" class="filter-chip ${activeScenario === 'tcp' ? 'active' : ''}" data-sim-mode="tcp">TCP Handshake</button>
                    <button type="button" class="filter-chip ${activeScenario === 'dns' ? 'active' : ''}" data-sim-mode="dns">DNS Lookup</button>
                  </div>
                </div>
                <p class="text-muted" style="font-size:0.88rem;margin-bottom:14px;">${escapeHtml(scenario.subtitle)}</p>

                <div class="packet-stage">
                  ${scenario.steps.map((st, idx) => `
                    <div class="packet-node ${idx === scenarioStep ? 'active' : ''}">
                      <div class="font-mono" style="font-size:0.75rem;color:${idx === scenarioStep ? 'var(--neon-green)' : 'var(--text-muted)'};margin-bottom:4px;">
                        ${escapeHtml(st.label)}
                      </div>
                      <div style="font-size:0.82rem;font-weight:600;">${escapeHtml(st.from.split(' ')[0])} → ${escapeHtml(st.to.split(' ')[0])}</div>
                    </div>
                  `).join('')}
                </div>

                <div style="padding:14px;border-radius:var(--radius-md);background:var(--bg-inset);border:1px solid var(--border-default);margin-bottom:14px;">
                  <div class="font-mono text-blue" style="font-size:0.84rem;margin-bottom:6px;">${escapeHtml(stepObj.packet)}</div>
                  <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:8px;">
                    <strong>Route:</strong> ${escapeHtml(stepObj.from)} ➔ ${escapeHtml(stepObj.to)}
                  </div>
                  <p style="font-size:0.9rem;">${escapeHtml(stepObj.explain)}</p>
                </div>

                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                  <button type="button" id="sim-prev-btn" class="btn btn-secondary btn-sm" ${scenarioStep === 0 ? 'disabled' : ''}>
                    ${icon('arrowLeft', 14)}<span>Prev Step</span>
                  </button>
                  <span class="font-mono text-muted" style="font-size:0.82rem;">Step ${scenarioStep + 1} / ${scenario.steps.length}</span>
                  <button type="button" id="sim-next-btn" class="btn btn-primary btn-sm">
                    <span>${scenarioStep < scenario.steps.length - 1 ? 'Next Step' : 'Restart'}</span>
                    ${icon('arrowRight', 14)}
                  </button>
                </div>
              </div>

              <!-- Lab 2: IPv4 & Subnet Inspector -->
              <div class="card">
                <span class="badge badge-blue" style="margin-bottom:6px;">Lab 2</span>
                <h3 style="font-size:1.18rem;margin-bottom:6px;">IPv4 &amp; Subnet Inspector</h3>
                <p class="text-muted" style="font-size:0.88rem;margin-bottom:14px;">Enter an IPv4 address with CIDR notation (or pick a preset) to inspect network vs host bits and private/public scope.</p>

                <div class="chip-row" style="margin-bottom:12px;">
                  ${['192.168.1.45/24', '10.0.4.18/16', '8.8.8.8/32', '127.0.0.1/8'].map((preset) => `
                    <button type="button" class="filter-chip ${ipInput === preset ? 'active' : ''}" data-ip-preset="${preset}">${preset}</button>
                  `).join('')}
                </div>

                <div style="display:flex;gap:10px;margin-bottom:14px;">
                  <input type="text" id="ip-inspector-input" class="input-field font-mono" value="${escapeHtml(ipInput)}" placeholder="e.g. 192.168.1.45/24" aria-label="IPv4 CIDR input" />
                </div>

                ${ipData.valid ? `
                  <div style="display:grid;gap:8px;padding:14px;border-radius:var(--radius-md);background:var(--bg-inset);border:1px solid var(--border-subtle);font-size:0.87rem;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span class="text-muted">Address Scope:</span>
                      <span class="badge ${ipData.scopeBadge}">${escapeHtml(ipData.scope)}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;">
                      <span class="text-muted">Subnet Mask:</span>
                      <code class="text-blue">${escapeHtml(ipData.mask)}</code>
                    </div>
                    <div style="display:flex;justify-content:space-between;">
                      <span class="text-muted">Network ID / Broadcast:</span>
                      <code class="text-green">${escapeHtml(ipData.network)} / ${escapeHtml(ipData.broadcast)}</code>
                    </div>
                    <div style="display:flex;justify-content:space-between;">
                      <span class="text-muted">Usable Hosts:</span>
                      <code class="font-mono">${escapeHtml(ipData.usableHosts)}</code>
                    </div>
                    <div>
                      <div class="text-muted" style="margin-bottom:4px;">32-bit Binary:</div>
                      <div class="syntax-pill" style="font-size:0.78rem;">${escapeHtml(ipData.binary)}</div>
                    </div>
                  </div>
                ` : `
                  <div class="callout callout-warn" style="margin:0;">
                    <p style="font-size:0.88rem;">Enter a valid IPv4/CIDR address such as <code>192.168.1.10/24</code>.</p>
                  </div>
                `}
              </div>
            </div>

            <!-- Lab 3: Firewall Rule Simulator -->
            <div class="card" style="margin-bottom:24px;">
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;">
                <div>
                  <span class="badge badge-green" style="margin-bottom:6px;">Lab 3</span>
                  <h3 style="font-size:1.18rem;">Interactive Firewall Rule Simulator</h3>
                  <p class="text-muted" style="font-size:0.88rem;">Test how an inbound packet is evaluated top-to-bottom against ordered firewall rules.</p>
                </div>
                <label style="display:inline-flex;align-items:center;gap:8px;font-size:0.88rem;cursor:pointer;">
                  <input type="checkbox" id="fw-ssh-toggle" ${fwAllowSshTrustedOnly ? 'checked' : ''} />
                  <span>Restrict SSH (22) to Admin VPN (10.0.0.5)</span>
                </label>
              </div>

              <div class="grid-2" style="align-items:start;">
                <div>
                  <form id="fw-sim-form" class="fw-sim-form">
                    <div>
                      <label class="text-muted" style="font-size:0.78rem;display:block;margin-bottom:4px;">Source IP</label>
                      <input type="text" id="fw-src-input" class="input-field font-mono" value="${escapeHtml(fwSource)}" />
                    </div>
                    <div>
                      <label class="text-muted" style="font-size:0.78rem;display:block;margin-bottom:4px;">Dest Port</label>
                      <input type="number" id="fw-port-input" class="input-field font-mono" value="${escapeHtml(fwPort)}" min="1" max="65535" />
                    </div>
                    <div>
                      <label class="text-muted" style="font-size:0.78rem;display:block;margin-bottom:4px;">Protocol</label>
                      <select id="fw-proto-select" class="input-field">
                        <option value="TCP" ${fwProto === 'TCP' ? 'selected' : ''}>TCP</option>
                        <option value="UDP" ${fwProto === 'UDP' ? 'selected' : ''}>UDP</option>
                      </select>
                    </div>
                    <button type="submit" class="btn btn-primary" style="height:44px;">Test Packet</button>
                  </form>

                  <div class="chip-row" style="margin-bottom:14px;">
                    <button type="button" class="filter-chip" data-fw-preset="203.0.113.45|443|TCP">Public → 443 (HTTPS)</button>
                    <button type="button" class="filter-chip" data-fw-preset="203.0.113.45|22|TCP">Public → 22 (SSH)</button>
                    <button type="button" class="filter-chip" data-fw-preset="10.0.0.5|22|TCP">Admin VPN → 22 (SSH)</button>
                    <button type="button" class="filter-chip" data-fw-preset="203.0.113.45|3306|TCP">Public → 3306 (MySQL)</button>
                  </div>

                  <div style="padding:16px;border-radius:var(--radius-md);background:var(--bg-inset);border:1px solid ${fwResult.matched.action === 'ALLOW' ? 'var(--border-accent-green)' : 'rgba(248,113,113,0.4)'};">
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                      <span class="text-muted" style="font-size:0.85rem;">Firewall Decision:</span>
                      <span class="badge ${fwResult.matched.action === 'ALLOW' ? 'badge-green' : 'badge-danger'}">${fwResult.matched.action}</span>
                    </div>
                    <div style="font-size:0.9rem;">
                      Matched <strong>Rule #${fwResult.matched.id}</strong>: ${escapeHtml(fwResult.matched.note)}
                    </div>
                  </div>
                </div>

                <div class="data-table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Action</th>
                        <th>Port</th>
                        <th>Source</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${fwResult.rules.map((r) => `
                        <tr style="${r.id === fwResult.matched.id ? 'background:rgba(56,189,248,0.1);' : ''}">
                          <td class="font-mono">${r.id}</td>
                          <td><span class="badge ${r.action === 'ALLOW' ? 'badge-green' : 'badge-danger'}">${r.action}</span></td>
                          <td class="font-mono">${r.port}/${r.proto}</td>
                          <td class="font-mono">${escapeHtml(r.source)}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- Lab 4: Common Ports & Protocols Explorer -->
            <div class="card">
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;">
                <div>
                  <span class="badge badge-blue" style="margin-bottom:6px;">Lab 4</span>
                  <h3 style="font-size:1.18rem;">Ports &amp; Protocols Security Reference</h3>
                </div>
                <div class="chip-row">
                  <button type="button" class="filter-chip ${portFilter === 'all' ? 'active' : ''}" data-port-filter="all">All Ports</button>
                  <button type="button" class="filter-chip ${portFilter === 'encrypted' ? 'active' : ''}" data-port-filter="encrypted">Encrypted</button>
                  <button type="button" class="filter-chip ${portFilter === 'plaintext' ? 'active' : ''}" data-port-filter="plaintext">Plaintext / Risky</button>
                </div>
              </div>

              <div class="data-table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Port</th>
                      <th>Protocol</th>
                      <th>Service</th>
                      <th>Encryption</th>
                      <th>Exposure Risk</th>
                      <th>Defender Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${filteredPorts.map((row) => `
                      <tr>
                        <td class="font-mono text-blue" style="font-weight:700;">${row.port}</td>
                        <td class="font-mono">${escapeHtml(row.protocol)}</td>
                        <td><strong>${escapeHtml(row.service)}</strong></td>
                        <td>
                          <span class="badge ${row.encrypted ? 'badge-green' : 'badge-amber'}">
                            ${row.encrypted ? 'Encrypted' : 'Plaintext'}
                          </span>
                        </td>
                        <td class="text-muted">${escapeHtml(row.risk)}</td>
                        <td class="text-muted">${escapeHtml(row.note)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    // Bind Lab 1 controls
    container.querySelectorAll('[data-sim-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeScenario = btn.dataset.simMode;
        scenarioStep = 0;
        renderNetworking(container);
      });
    });

    const prevBtn = document.getElementById('sim-prev-btn');
    const nextBtn = document.getElementById('sim-next-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (scenarioStep > 0) {
          scenarioStep -= 1;
          renderNetworking(container);
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        scenarioStep = scenarioStep < scenario.steps.length - 1 ? scenarioStep + 1 : 0;
        renderNetworking(container);
      });
    }

    // Bind Lab 2 controls
    container.querySelectorAll('[data-ip-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ipInput = btn.dataset.ipPreset;
        renderNetworking(container);
      });
    });
    const ipField = document.getElementById('ip-inspector-input');
    if (ipField) {
      ipField.addEventListener('input', (e) => {
        ipInput = e.target.value;
        renderNetworking(container);
        const ref = document.getElementById('ip-inspector-input');
        if (ref) {
          ref.focus();
          ref.setSelectionRange(ref.value.length, ref.value.length);
        }
      });
    }

    // Bind Lab 3 controls
    const sshToggle = document.getElementById('fw-ssh-toggle');
    if (sshToggle) {
      sshToggle.addEventListener('change', (e) => {
        fwAllowSshTrustedOnly = e.target.checked;
        renderNetworking(container);
      });
    }
    const fwForm = document.getElementById('fw-sim-form');
    const fwSrcEl = document.getElementById('fw-src-input');
    const fwPortEl = document.getElementById('fw-port-input');
    const fwProtoEl = document.getElementById('fw-proto-select');
    if (fwForm) {
      fwForm.addEventListener('submit', (e) => {
        e.preventDefault();
        fwSource = fwSrcEl.value;
        fwPort = fwPortEl.value;
        fwProto = fwProtoEl.value;
        renderNetworking(container);
      });
    }
    if (fwProtoEl) fwProtoEl.addEventListener('change', (e) => { fwProto = e.target.value; renderNetworking(container); });

    container.querySelectorAll('[data-fw-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [s, p, pr] = btn.dataset.fwPreset.split('|');
        fwSource = s;
        fwPort = p;
        fwProto = pr;
        renderNetworking(container);
      });
    });

    // Bind Lab 4 port filters
    container.querySelectorAll('[data-port-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        portFilter = btn.dataset.portFilter;
        renderNetworking(container);
      });
    });
  }

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.Views = global.CyberLearn.Views || {};
  global.CyberLearn.Views.networking = renderNetworking;
})(window);
