(function (global) {
  'use strict';

  const NETWORKING_TOPICS = [
    {
      id: 'tcp-ip',
      title: 'TCP/IP Model',
      badge: 'Core Architecture',
      summary: 'TCP/IP is the foundational rulebook of the internet. It splits network communication into 4 clean layers so apps do not need to worry about physical cables or Wi-Fi radios.',
      details: [
        'Application Layer: Protocols apps speak directly (HTTP, HTTPS, DNS, SSH, SMTP).',
        'Transport Layer: End-to-end delivery via TCP (reliable, ordered) or UDP (fast, connectionless).',
        'Internet Layer: Logical IP addressing and packet routing across networks (IPv4, IPv6, ICMP).',
        'Network Access Layer: Physical delivery across local links using MAC addresses and Ethernet/Wi-Fi frames.'
      ],
      securityTakeaway: 'Defenders inspect different layers depending on the threat: firewalls filter Transport/Internet layers (IP + port), while WAFs inspect the Application layer (HTTP payloads).'
    },
    {
      id: 'dns',
      title: 'DNS (Domain Name System)',
      badge: 'Name Resolution',
      summary: 'DNS acts like the internet’s phonebook—translating human-readable domains like cyberlearn.dev into numeric IP addresses computers can route to.',
      details: [
        'A Record maps a domain to an IPv4 address; AAAA maps to an IPv6 address.',
        'MX Record directs email to the domain’s mail servers.',
        'TXT Record stores verification strings and email anti-spoofing policies (SPF, DKIM, DMARC).',
        'Recursive Resolvers cache answers locally according to each record’s TTL (Time To Live).'
      ],
      securityTakeaway: 'DNS tunneling, spoofed DNS responses, and typo-squatted domains are major phishing and malware delivery vectors—DNSSEC and encrypted DNS (DoH/DoT) improve integrity and privacy.'
    },
    {
      id: 'http-https',
      title: 'HTTP and HTTPS',
      badge: 'Web Transport',
      summary: 'HTTP is the request-response protocol powering websites and APIs. HTTPS wraps that exact HTTP conversation inside an encrypted TLS tunnel.',
      details: [
        'HTTP requests include a Method (GET, POST, PUT, DELETE), Path, Headers, and optional Body.',
        'Status Codes tell the client what happened: 200 OK, 301 Redirect, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Server Error.',
        'HTTPS uses TLS certificates to verify server identity and encrypt traffic so Wi-Fi eavesdroppers cannot read passwords or session cookies.'
      ],
      securityTakeaway: 'Plain HTTP sends passwords, cookies, and API keys in readable plaintext. Modern apps must enforce HTTPS everywhere with HSTS enabled.'
    },
    {
      id: 'ip-addresses',
      title: 'IP Addresses (IPv4 & IPv6)',
      badge: 'Logical Addressing',
      summary: 'An IP address identifies a device’s logical location on a network so routers know where to forward packets across the globe.',
      details: [
        'IPv4 uses 32 bits written as four decimal numbers from 0 to 255 (e.g., 192.168.1.10).',
        'Private IPv4 ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) work inside local networks and share a public IP via NAT.',
        '127.0.0.1 is the loopback address ("localhost")—traffic never leaves your own computer.',
        'IPv6 uses 128 bits written in hexadecimal (e.g., 2001:db8::1) to solve IPv4 exhaustion.'
      ],
      securityTakeaway: 'Never expose internal private-network admin tools directly to public IPs; check IP reputation and CIDR ranges when writing firewall allowlists.'
    },
    {
      id: 'mac-addresses',
      title: 'MAC Addresses',
      badge: 'Hardware Identity',
      summary: 'A MAC (Media Access Control) address is a 48-bit hardware identifier assigned to a network interface card (NIC) for communication within a local network segment.',
      details: [
        'Written as six hex pairs separated by colons or hyphens (e.g., 3C:22:FB:A1:4E:09).',
        'The first 3 bytes identify the hardware manufacturer (OUI); the last 3 bytes are device-specific.',
        'ARP (Address Resolution Protocol) asks "Who has IP 192.168.1.1?" so your device learns the router’s MAC address.'
      ],
      securityTakeaway: 'MAC addresses do NOT cross internet routers—and can be spoofed in software—so MAC filtering alone is never strong security.'
    },
    {
      id: 'ports-protocols',
      title: 'Ports and Protocols',
      badge: 'Service Endpoints',
      summary: 'While an IP address reaches the right machine, a port number (0–65535) routes traffic to the exact service listening on that machine.',
      details: [
        'Well-Known Ports (0–1023): Standard services like SSH (22), DNS (53), HTTP (80), HTTPS (443).',
        'Registered Ports (1024–49151): Databases and apps like MySQL (3306), RDP (3389), PostgreSQL (5432).',
        'Ephemeral Ports (49152–65535): Temporary source ports chosen by your OS for outgoing connections.'
      ],
      securityTakeaway: 'Every open listening port runs software that could contain bugs. Audit listening ports with "ss -tuln" and close anything unused.'
    },
    {
      id: 'firewalls',
      title: 'Firewalls',
      badge: 'Traffic Enforcement',
      summary: 'A firewall acts as a network security checkpoint—inspecting traffic against ordered rules to allow legitimate connections and drop unauthorized probes.',
      details: [
        'Packet Filtering / Stateless: Checks source IP, destination IP, port, and protocol on each packet.',
        'Stateful Inspection: Remembers active connections so legitimate reply packets are automatically permitted.',
        'Next-Gen / Application Firewalls (WAF): Inspect deep application content such as malicious SQL or XSS payloads inside HTTP.'
      ],
      securityTakeaway: 'Rules are usually evaluated top-to-bottom until the first match, ending with a Default Deny catch-all rule.'
    }
  ];

  const COMMON_PORTS = [
    { port: 21, protocol: 'TCP', service: 'FTP', encrypted: false, risk: 'High (Plaintext credentials)', note: 'Use SFTP (port 22) instead.' },
    { port: 22, protocol: 'TCP', service: 'SSH / SFTP', encrypted: true, risk: 'Medium if password auth enabled', note: 'Restrict to SSH keys & trusted IPs.' },
    { port: 23, protocol: 'TCP', service: 'Telnet', encrypted: false, risk: 'Critical (Plaintext shell)', note: 'Always disable; replace with SSH.' },
    { port: 25, protocol: 'TCP', service: 'SMTP', encrypted: false, risk: 'Medium (Mail relay)', note: 'Require TLS & SPF/DKIM/DMARC.' },
    { port: 53, protocol: 'UDP/TCP', service: 'DNS', encrypted: false, risk: 'Low–Medium', note: 'Watch for amplification or tunneling.' },
    { port: 80, protocol: 'TCP', service: 'HTTP', encrypted: false, risk: 'Medium (Unencrypted)', note: 'Redirect all traffic to HTTPS (443).' },
    { port: 443, protocol: 'TCP', service: 'HTTPS', encrypted: true, risk: 'Low (Transport secured)', note: 'Standard encrypted web traffic via TLS.' },
    { port: 445, protocol: 'TCP', service: 'SMB', encrypted: false, risk: 'Critical if exposed publicly', note: 'Never expose SMB to the public internet.' },
    { port: 3306, protocol: 'TCP', service: 'MySQL', encrypted: false, risk: 'High if public', note: 'Bind databases to localhost or private VPC.' },
    { port: 3389, protocol: 'TCP/UDP', service: 'RDP', encrypted: true, risk: 'High (Brute-force target)', note: 'Put behind VPN + MFA, never raw internet.' }
  ];

  const HANDSHAKE_SCENARIOS = {
    tcp: {
      title: 'TCP 3-Way Handshake',
      subtitle: 'How a browser and server establish a reliable connection before sending data.',
      steps: [
        {
          label: 'Step 1: SYN',
          from: 'Client (192.168.1.20:54100)',
          to: 'Server (93.184.216.34:443)',
          activeNode: 0,
          packet: 'Flags: [SYN] | Seq = 100',
          explain: 'Your device sends a SYN (Synchronize) packet asking to open a connection and announces its starting sequence number (100).'
        },
        {
          label: 'Step 2: SYN-ACK',
          from: 'Server (93.184.216.34:443)',
          to: 'Client (192.168.1.20:54100)',
          activeNode: 1,
          packet: 'Flags: [SYN, ACK] | Seq = 500, Ack = 101',
          explain: 'The server acknowledges your SYN (Ack = 101) and sends its own starting sequence number (Seq = 500).'
        },
        {
          label: 'Step 3: ACK — Connected!',
          from: 'Client (192.168.1.20:54100)',
          to: 'Server (93.184.216.34:443)',
          activeNode: 2,
          packet: 'Flags: [ACK] | Seq = 101, Ack = 501',
          explain: 'Your device acknowledges the server’s sequence number. The reliable TCP connection is now OPEN and ready for TLS/HTTP!'
        }
      ]
    },
    dns: {
      title: 'DNS Lookup Flow',
      subtitle: 'How typing cyberlearn.dev becomes a routable IP address in milliseconds.',
      steps: [
        {
          label: 'Step 1: Local Cache & Resolver Query',
          from: 'Browser / OS',
          to: 'Recursive Resolver (e.g. 1.1.1.1)',
          activeNode: 0,
          packet: 'DNS Query: A record for cyberlearn.dev',
          explain: 'Your OS checks its local DNS cache first. If missing, it asks your configured recursive DNS resolver over UDP port 53.'
        },
        {
          label: 'Step 2: Root → .dev TLD → Authoritative NS',
          from: 'Recursive Resolver',
          to: 'Authoritative Nameserver',
          activeNode: 1,
          packet: 'Referral chain: Root (.) -> .dev TLD -> ns1.cyberlearn.dev',
          explain: 'If uncached, the resolver follows referrals from a Root Server to the .dev TLD server, then to the domain’s authoritative nameserver.'
        },
        {
          label: 'Step 3: IP Returned & Cached',
          from: 'Recursive Resolver',
          to: 'Browser / OS',
          activeNode: 2,
          packet: 'Answer: 93.184.216.34 (TTL: 300s)',
          explain: 'Your browser receives the IPv4 address and caches it for 300 seconds, then immediately starts the TCP/TLS connection!'
        }
      ]
    }
  };

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.NETWORKING_TOPICS = NETWORKING_TOPICS;
  global.CyberLearn.COMMON_PORTS = COMMON_PORTS;
  global.CyberLearn.HANDSHAKE_SCENARIOS = HANDSHAKE_SCENARIOS;
})(window);
