(function (global) {
  'use strict';

  const MODULES = [
    {
      id: 'networking-fundamentals',
      title: 'Networking Fundamentals',
      shortTitle: 'Networking',
      level: 'Beginner',
      duration: '45 min',
      icon: 'network',
      accent: 'blue',
      featured: true,
      summary: 'Understand how data travels across the internet—from IP addresses and DNS lookups to TCP handshakes, ports, and firewalls.',
      outcomes: ['OSI & TCP/IP models', 'IPv4 vs MAC addressing', 'Ports, DNS, and HTTP/HTTPS', 'Packet inspection basics'],
      lessons: [
        {
          id: 'net-1',
          title: 'How the Internet Moves Data (TCP/IP & OSI)',
          duration: '12 min',
          explanation: 'Every time you open a website or send a message, your device breaks data into small chunks called packets. Networking models like TCP/IP describe the step-by-step rules (protocols) that package, address, route, and reassemble those packets reliably.',
          note: 'Think of sending a parcel by courier: Application data is the letter inside, TCP is the tracking & delivery confirmation, IP is the street address on the box, and Ethernet/Wi-Fi is the truck driving on the road.',
          keyPoints: [
            'TCP/IP uses 4 practical layers: Application, Transport, Internet, and Network Access.',
            'TCP (Transmission Control Protocol) guarantees delivery using sequence numbers and acknowledgments.',
            'UDP (User Datagram Protocol) skips acknowledgments for lower latency—ideal for DNS queries, gaming, and video calls.'
          ],
          exampleTitle: 'Real-World Packet Flow',
          exampleCode: {
            lang: 'text',
            code: '[Browser] HTTP GET /index.html\n   ↓  (Transport Layer adds Source/Dest Port: 51422 -> 443)\n[TCP Segment]\n   ↓  (Internet Layer adds Source/Dest IP: 192.168.1.15 -> 93.184.216.34)\n[IP Packet]\n   ↓  (Link Layer adds Local Router MAC Address)\n[Ethernet/Wi-Fi Frame] ──▶ Transmitted across wire or air'
          },
          commands: [
            { cmd: 'ping -c 4 8.8.8.8', desc: 'Send 4 ICMP echo requests to test reachability and round-trip latency.' },
            { cmd: 'traceroute example.com', desc: 'List every router hop packets pass through on the way to a destination.' }
          ],
          knowledgeCheck: {
            question: 'Which transport protocol prioritizes speed over guaranteed retransmission and is commonly used by DNS?',
            options: ['TCP', 'UDP', 'ICMP', 'ARP'],
            correctIndex: 1,
            explanation: 'UDP is connectionless and avoids handshake/retransmission overhead, making short lookups like DNS very fast.'
          }
        },
        {
          id: 'net-2',
          title: 'IP Addresses, Subnetting & MAC Addresses',
          duration: '12 min',
          explanation: 'Devices on a network have two main identifiers: a MAC address burned into the network card for local delivery, and an IP address assigned by the network for routing across the internet.',
          note: 'A MAC address is like your fingerprint (tied to hardware on your local LAN), while an IP address is like your hotel room number (it changes when you connect to a different Wi-Fi network).',
          keyPoints: [
            'IPv4 addresses are 32-bit numbers written as four octets (e.g., 192.168.1.25).',
            'Private IP ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) stay inside local networks and use NAT to reach the internet.',
            'CIDR notation like /24 tells you the first 24 bits identify the network and the remaining 8 bits identify hosts.'
          ],
          exampleTitle: 'Inspecting Local IP & MAC Addresses',
          exampleCode: {
            lang: 'bash',
            code: '$ ip addr show eth0\ninet 192.168.1.42/24 brd 192.168.1.255 scope global eth0\nlink/ether 00:1a:2b:3c:4d:5e brd ff:ff:ff:ff:ff:ff'
          },
          commands: [
            { cmd: 'ip addr', desc: 'Display IP addresses and MAC addresses on Linux interfaces.' },
            { cmd: 'arp -a', desc: 'View the local ARP table mapping IP addresses to MAC addresses.' }
          ],
          knowledgeCheck: {
            question: 'Which IP address belongs to a private RFC 1918 local network?',
            options: ['8.8.8.8', '192.168.10.5', '172.32.0.1', '1.1.1.1'],
            correctIndex: 1,
            explanation: '192.168.0.0/16 is reserved for private networks. Note that 172.32.0.1 is just outside the 172.16.0.0–172.31.255.255 private range.'
          }
        },
        {
          id: 'net-3',
          title: 'DNS, Ports & Common Protocols',
          duration: '11 min',
          explanation: 'Humans remember names like cyberlearn.dev, while computers route traffic using IP addresses and port numbers. DNS translates domain names into IPs, and ports direct traffic to the right application on a server.',
          note: 'Think of an IP address as an apartment building street address, and a port number (0–65535) as the specific apartment number inside.',
          keyPoints: [
            'Port 22 = SSH (encrypted remote terminal), Port 53 = DNS, Port 80 = HTTP, Port 443 = HTTPS.',
            'DNS records include A (IPv4), AAAA (IPv6), MX (mail servers), and TXT (verification & SPF security records).',
            'Attackers often scan open ports first to discover what services are running on a target.'
          ],
          exampleTitle: 'Querying DNS Records with dig',
          exampleCode: {
            lang: 'bash',
            code: '$ dig +short A example.com\n93.184.216.34\n\n$ dig +short MX gmail.com\n5 gmail-smtp-in.l.google.com.'
          },
          commands: [
            { cmd: 'ss -tuln', desc: 'List listening TCP and UDP ports on a Linux host.' },
            { cmd: 'nslookup example.com', desc: 'Resolve a domain name to its IP address using DNS.' }
          ],
          knowledgeCheck: {
            question: 'Which port is the standard encrypted port for HTTPS web traffic?',
            options: ['21', '53', '80', '443'],
            correctIndex: 3,
            explanation: 'HTTPS runs over TLS on TCP port 443 by default, whereas unencrypted HTTP uses port 80.'
          }
        },
        {
          id: 'net-4',
          title: 'Firewalls & Network Segmentation',
          duration: '10 min',
          explanation: 'A firewall inspects incoming and outgoing network traffic and decides whether to allow or block packets based on security rules such as IP address, port, and protocol.',
          note: 'Always follow the principle of "Default Deny" for inbound servers: block everything by default, then explicitly allow only the ports your app needs (like 443).',
          keyPoints: [
            'Stateless firewalls inspect each packet individually; stateful firewalls track active connections.',
            'Network segmentation isolates sensitive databases from public web servers so a breach cannot easily spread.',
            'On Linux, tools like ufw (Uncomplicated Firewall) or nftables enforce host-level rules.'
          ],
          exampleTitle: 'Configuring UFW Firewall Rules',
          exampleCode: {
            lang: 'bash',
            code: 'sudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow 22/tcp\nsudo ufw allow 443/tcp\nsudo ufw enable'
          },
          commands: [
            { cmd: 'sudo ufw status verbose', desc: 'Check active firewall rules and default policies on Ubuntu/Debian.' }
          ],
          knowledgeCheck: {
            question: 'What is the safest default inbound policy for a public-facing server firewall?',
            options: ['Allow all incoming, block known bad IPs', 'Deny all incoming, allow only required ports', 'Disable firewall inside cloud VPCs', 'Allow all TCP ports above 1024'],
            correctIndex: 1,
            explanation: 'Default deny minimizes the attack surface by exposing only explicitly approved services.'
          }
        }
      ]
    },
    {
      id: 'linux-fundamentals',
      title: 'Linux Fundamentals',
      shortTitle: 'Linux',
      level: 'Beginner',
      duration: '50 min',
      icon: 'terminal',
      accent: 'green',
      featured: true,
      summary: 'Master the Linux command line, filesystem hierarchy, file permissions, process inspection, and log hunting used daily by security engineers.',
      outcomes: ['Terminal navigation & pipes', 'chmod & ownership permissions', 'Users, sudo & privilege boundaries', 'Searching logs & processes'],
      lessons: [
        {
          id: 'lin-1',
          title: 'Linux Filesystem & Core Navigation',
          duration: '12 min',
          explanation: 'Most cloud servers, security tools, and containers run on Linux. Unlike Windows drive letters (C:\\), Linux organizes everything under a single root directory called /.',
          note: 'Knowing key directories saves hours during incident response: /etc holds configs, /var/log holds logs, /home holds user files, and /tmp is world-writable.',
          keyPoints: [
            '/etc stores system and service configuration files (like /etc/passwd and /etc/ssh/sshd_config).',
            '/var/log contains authentication, kernel, and web server logs critical for investigations.',
            'Dotfiles (like .bashrc or .ssh) are hidden by default until you run ls -la.'
          ],
          exampleTitle: 'Navigating and Listing Hidden Files',
          exampleCode: {
            lang: 'bash',
            code: '$ pwd\n/home/analyst\n$ ls -la /var/log\ndrwxr-xr-x 12 root root  4096 Dec  6 10:15 .\n-rw-r-----  1 root adm  84210 Dec  6 14:22 auth.log'
          },
          commands: [
            { cmd: 'pwd && ls -la', desc: 'Print current directory and list all files including hidden ones and permissions.' },
            { cmd: 'cd /var/log', desc: 'Change into the system logs directory.' }
          ],
          knowledgeCheck: {
            question: 'Which Linux directory primarily stores system configuration files?',
            options: ['/tmp', '/etc', '/bin', '/dev'],
            correctIndex: 1,
            explanation: '/etc holds system-wide configuration files, whereas /tmp is for temporary files and /dev contains device nodes.'
          }
        },
        {
          id: 'lin-2',
          title: 'File Permissions, Ownership & chmod',
          duration: '14 min',
          explanation: 'Linux protects files using three permission groups—Owner (u), Group (g), and Others (o)—and three actions: Read (r=4), Write (w=2), and Execute (x=1).',
          note: 'Never give sensitive SSH private keys permissions like 777! SSH will actually refuse to use a private key unless it is restricted (e.g., chmod 600 ~/.ssh/id_ed25519).',
          keyPoints: [
            'Numeric permissions add values: r(4) + w(2) + x(1) = 7; r(4) + x(1) = 5; r(4) = 4.',
            'chmod 640 file.txt gives Owner read/write (6), Group read (4), and Others no access (0).',
            'SUID (Set User ID) binaries run with the file owner’s privileges—misconfigured SUID files are a classic privilege escalation risk.'
          ],
          exampleTitle: 'Reading Permission Strings',
          exampleCode: {
            lang: 'bash',
            code: '-rwxr-x---  1 root secops  2048 Dec 06 backup.sh\n│└┬┘└┬┘└┬┘\n│ │  │  └── Others: --- (0)\n│ │  └───── Group (secops): r-x (5)\n│ └──────── Owner (root): rwx (7)\n└────────── File type (- = file, d = directory)'
          },
          commands: [
            { cmd: 'chmod 600 ~/.ssh/id_rsa', desc: 'Restrict a private key so only the owner can read and write it.' },
            { cmd: 'chown analyst:secops report.txt', desc: 'Change file owner and group.' }
          ],
          knowledgeCheck: {
            question: 'What does chmod 750 script.sh set for Owner, Group, and Others?',
            options: [
              'Owner: rwx, Group: r-x, Others: ---',
              'Owner: rw-, Group: r--, Others: r--',
              'Owner: rwx, Group: rwx, Others: r-x',
              'Owner: r-x, Group: rw-, Others: ---'
            ],
            correctIndex: 0,
            explanation: '7 = 4+2+1 (rwx), 5 = 4+1 (r-x), and 0 = --- (no permissions).'
          }
        },
        {
          id: 'lin-3',
          title: 'Pipes, grep & Log Investigation',
          duration: '12 min',
          explanation: 'Security analysts combine small Linux commands using the pipe operator (|) to filter thousands of log lines in seconds and spot suspicious activity like brute-force login attempts.',
          note: 'The pipe | takes the text output of the left command and feeds it directly as input into the right command.',
          keyPoints: [
            'grep searches lines matching a pattern; add -i for case-insensitive and -r for recursive folder search.',
            'tail -f watches a log file live as new entries are written.',
            'sort and uniq -c count repeated entries, such as the top offending IP addresses.'
          ],
          exampleTitle: 'Finding Failed SSH Logins in Logs',
          exampleCode: {
            lang: 'bash',
            code: '$ grep "Failed password" /var/log/auth.log | awk \'{print $(NF-3)}\' | sort | uniq -c | sort -nr | head -n 5\n  142 203.0.113.77\n   19 198.51.100.12'
          },
          commands: [
            { cmd: 'grep -i "error" /var/log/syslog', desc: 'Find lines containing error regardless of letter case.' },
            { cmd: 'tail -n 50 /var/log/auth.log', desc: 'Inspect the last 50 authentication log lines.' }
          ],
          knowledgeCheck: {
            question: 'Which command flag makes grep ignore uppercase/lowercase differences?',
            options: ['-r', '-i', '-v', '-n'],
            correctIndex: 1,
            explanation: '-i stands for case-insensitive matching. (-r is recursive, -v inverts the match, -n shows line numbers).'
          }
        },
        {
          id: 'lin-4',
          title: 'Users, sudo & Process Monitoring',
          duration: '12 min',
          explanation: 'Knowing who is logged in, which users have sudo (administrator) privileges, and what processes are currently running helps you detect unauthorized software or persistence mechanisms.',
          note: 'Always use sudo for individual administrative commands instead of staying logged in as root—it prevents accidental system damage and creates an audit trail.',
          keyPoints: [
            'id and whoami show your current username, user ID (UID), and group memberships.',
            'ps aux lists all running processes along with the user running them and CPU/memory usage.',
            'sudo -l reveals which commands your current user is allowed to execute with elevated privileges.'
          ],
          exampleTitle: 'Checking Processes and Sudo Privileges',
          exampleCode: {
            lang: 'bash',
            code: '$ whoami\nanalyst\n$ ps aux | grep sshd\nroot       812  0.0  0.2  15420  6120 ?  Ss  09:00  0:00 sshd: /usr/sbin/sshd -D'
          },
          commands: [
            { cmd: 'ps aux', desc: 'Show every running process on the system.' },
            { cmd: 'sudo -l', desc: 'List commands the current user is permitted to run via sudo.' }
          ],
          knowledgeCheck: {
            question: 'Which UID (User ID) always belongs to the root superuser on Linux?',
            options: ['1', '0', '100', '1000'],
            correctIndex: 1,
            explanation: 'UID 0 is reserved exclusively for root. Standard human user accounts typically start at UID 1000.'
          }
        }
      ]
    },
    {
      id: 'python-cybersecurity',
      title: 'Python for Cybersecurity',
      shortTitle: 'Python Sec',
      level: 'Beginner',
      duration: '50 min',
      icon: 'code',
      accent: 'blue',
      featured: true,
      summary: 'Learn how security engineers automate log parsing, hashing, network checks, and API auditing safely with clean Python scripts.',
      outcomes: ['File & log parsing scripts', 'Hashing & password strength checks', 'Socket port checking', 'Safe HTTP requests'],
      lessons: [
        {
          id: 'py-1',
          title: 'Why Python Dominates Security Automation',
          duration: '11 min',
          explanation: 'Cybersecurity teams deal with massive logs, repetitive checks, and custom file formats. Python’s readable syntax and built-in standard library (hashlib, socket, json, re) let you build tools in minutes.',
          note: 'You do not need third-party libraries to start writing useful security utilities—Python’s built-in modules already include networking, cryptography hashing, and regex.',
          keyPoints: [
            'Use virtual environments (python -m venv venv) to keep project dependencies isolated.',
            'Never hardcode API keys or passwords inside Python scripts—use environment variables instead.',
            'Read files line-by-line with "with open(...)" so large log files do not exhaust memory.'
          ],
          exampleTitle: 'Scanning Logs for Suspicious Status Codes',
          exampleCode: {
            lang: 'python',
            code: 'failed_ips = {}\nwith open("access.log", "r", encoding="utf-8") as f:\n    for line in f:\n        if " 401 " in line:\n            ip = line.split()[0]\n            failed_ips[ip] = failed_ips.get(ip, 0) + 1\n\nprint("Unauthorized attempts:", failed_ips)'
          },
          commands: [
            { cmd: 'python3 -m venv venv', desc: 'Create an isolated Python virtual environment for security scripts.' }
          ],
          knowledgeCheck: {
            question: 'Why should security scripts open files using Python’s "with open(...) as f:" block?',
            options: [
              'It encrypts the file automatically',
              'It guarantees the file is closed properly even if an error occurs',
              'It converts logs to JSON',
              'It runs the script with root privileges'
            ],
            correctIndex: 1,
            explanation: 'The "with" context manager automatically closes file handles when the block exits, preventing resource leaks.'
          }
        },
        {
          id: 'py-2',
          title: 'File Integrity Verification with hashlib',
          duration: '13 min',
          explanation: 'How do you verify a downloaded installer wasn’t tampered with? By computing its cryptographic hash (like SHA-256) and comparing it to the publisher’s checksum.',
          note: 'Avoid MD5 and SHA-1 for security checks—modern scripts use SHA-256 or SHA-512 from Python’s hashlib module.',
          keyPoints: [
            'A tiny 1-byte change in a file produces a completely different SHA-256 hash.',
            'Read large files in chunks (e.g., 4096 bytes) so memory stays low.',
            'Use hmac.compare_digest() when comparing secret tokens to avoid timing attacks.'
          ],
          exampleTitle: 'Computing a SHA-256 File Checksum',
          exampleCode: {
            lang: 'python',
            code: 'import hashlib\n\ndef sha256_file(path):\n    h = hashlib.sha256()\n    with open(path, "rb") as f:\n        for chunk in iter(lambda: f.read(4096), b""):\n            h.update(chunk)\n    return h.hexdigest()\n\nprint(sha256_file("sample.bin"))'
          },
          commands: [
            { cmd: 'sha256sum sample.bin', desc: 'Verify the same SHA-256 digest directly from Linux terminal.' }
          ],
          knowledgeCheck: {
            question: 'Which standard Python module provides SHA-256 hashing functions?',
            options: ['os', 'hashlib', 'subprocess', 'sys'],
            correctIndex: 1,
            explanation: 'hashlib includes sha256(), sha512(), blake2b(), and other secure hash algorithms.'
          }
        },
        {
          id: 'py-3',
          title: 'Checking Open Ports Safely with socket',
          duration: '13 min',
          explanation: 'Python’s socket module lets your scripts speak TCP/UDP directly. Administrators use small socket scripts to confirm whether critical services on their own servers are reachable.',
          note: 'Only scan hosts and networks you own or have explicit written authorization to test. Always set a socket timeout so your script never hangs forever.',
          keyPoints: [
            'socket.AF_INET specifies IPv4 and socket.SOCK_STREAM specifies TCP.',
            'connect_ex() returns 0 when a TCP connection succeeds, making checks clean without raising exceptions.',
            'Always call sock.settimeout(1.0) to bound wait times.'
          ],
          exampleTitle: 'Minimal Authorized Port Checker',
          exampleCode: {
            lang: 'python',
            code: 'import socket\n\ndef check_port(host, port):\n    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:\n        s.settimeout(1.0)\n        return s.connect_ex((host, port)) == 0\n\nfor p in [22, 80, 443]:\n    print(f"Port {p}:", "OPEN" if check_port("127.0.0.1", p) else "CLOSED")'
          },
          commands: [
            { cmd: 'python3 port_check.py', desc: 'Run a local port verification script against localhost.' }
          ],
          knowledgeCheck: {
            question: 'In Python’s socket module, what does connect_ex() return when a TCP port is open?',
            options: ['True', '0', '200', '-1'],
            correctIndex: 1,
            explanation: 'connect_ex() returns 0 on success and an OS error code (non-zero) when the connection fails.'
          }
        },
        {
          id: 'py-4',
          title: 'Safe Subprocesses & Avoiding Injection Bugs',
          duration: '13 min',
          explanation: 'When calling system commands or handling user input in Python, unsafe patterns like shell=True with user-supplied strings or eval() create severe security vulnerabilities.',
          note: 'If a script builds a shell string from user input, an attacker can append "; rm -rf /" and hijack the machine. Pass command arguments as a list instead!',
          keyPoints: [
            'Prefer subprocess.run(["ping", "-c", "2", host], shell=False) over string formatting with shell=True.',
            'Never use eval() or pickle.loads() on untrusted input from users or networks.',
            'Validate inputs strictly (e.g., allowlist valid hostnames or IP formats).'
          ],
          exampleTitle: 'Safe vs Unsafe Command Execution',
          exampleCode: {
            lang: 'python',
            code: 'import subprocess\n\n# UNSAFE: vulnerable to command injection if user_ip = "8.8.8.8; whoami"\n# subprocess.run(f"ping -c 1 {user_ip}", shell=True)\n\n# SAFE: arguments passed as a list with shell=False\nsubprocess.run(["ping", "-c", "1", "8.8.8.8"], shell=False, check=False)'
          },
          commands: [],
          knowledgeCheck: {
            question: 'Which practice helps prevent OS command injection in Python’s subprocess.run()?',
            options: [
              'Always set shell=True',
              'Pass the command and arguments as a list with shell=False',
              'Wrap user input in eval()',
              'Use string concatenation with +'
            ],
            correctIndex: 1,
            explanation: 'Passing an argument list with shell=False bypasses the shell interpreter, preventing injected characters like ; or | from executing extra commands.'
          }
        }
      ]
    },
    {
      id: 'web-security',
      title: 'Web Security',
      shortTitle: 'Web Security',
      level: 'Beginner',
      duration: '55 min',
      icon: 'globe',
      accent: 'green',
      featured: true,
      summary: 'Explore how web apps work and how common vulnerabilities like SQL Injection, XSS, CSRF, and broken access control occur—and how to fix them.',
      outcomes: ['HTTP requests, headers & cookies', 'SQL Injection & parameterized queries', 'Cross-Site Scripting (XSS)', 'OWASP Top 10 defences'],
      lessons: [
        {
          id: 'web-1',
          title: 'HTTP Requests, Cookies & Security Headers',
          duration: '13 min',
          explanation: 'Web security starts with understanding HTTP—the text-based conversation between your browser and a web server, along with cookies that maintain login sessions and headers that protect the browser.',
          note: 'Always mark session cookies with HttpOnly (blocks JavaScript access), Secure (HTTPS only), and SameSite (helps block CSRF).',
          keyPoints: [
            'GET fetches data; POST submits data in the request body; status 200 = OK, 401 = Unauthorized, 403 = Forbidden.',
            'Content-Security-Policy (CSP) restricts which scripts a page is allowed to execute.',
            'Strict-Transport-Security (HSTS) forces browsers to only connect over HTTPS.'
          ],
          exampleTitle: 'Secure Set-Cookie & Headers Example',
          exampleCode: {
            lang: 'http',
            code: 'HTTP/1.1 200 OK\nSet-Cookie: session_id=9f8a7b6c; HttpOnly; Secure; SameSite=Lax; Path=/\nContent-Security-Policy: default-src \'self\'\nX-Content-Type-Options: nosniff'
          },
          commands: [
            { cmd: 'curl -I https://example.com', desc: 'Inspect HTTP response headers returned by a web server.' }
          ],
          knowledgeCheck: {
            question: 'Which cookie flag prevents client-side JavaScript (document.cookie) from reading a session cookie?',
            options: ['Secure', 'HttpOnly', 'Domain', 'Max-Age'],
            correctIndex: 1,
            explanation: 'HttpOnly blocks JavaScript access to the cookie, dramatically reducing session theft impact if an XSS bug exists.'
          }
        },
        {
          id: 'web-2',
          title: 'SQL Injection (SQLi) & Parameterized Queries',
          duration: '15 min',
          explanation: 'SQL Injection happens when user input is glued directly into a database query string, allowing an attacker to alter the SQL logic and read or modify data they should never see.',
          note: 'The golden rule of preventing SQLi: never concatenate user input into SQL strings. Always use parameterized queries (prepared statements).',
          keyPoints: [
            'Vulnerable queries treat user text as executable SQL commands.',
            'Parameterized queries separate SQL structure from user data values.',
            'Use least-privilege database accounts so the web app cannot drop tables or access other databases.'
          ],
          exampleTitle: 'Vulnerable vs Parameterized SQL',
          exampleCode: {
            lang: 'python',
            code: '# VULNERABLE: input like "\' OR \'1\'=\'1" breaks the query logic\nquery = f"SELECT * FROM users WHERE email = \'{user_email}\'"\n\n# SECURE: parameterized query treats input strictly as a literal string\ncursor.execute("SELECT * FROM users WHERE email = %s", (user_email,))'
          },
          commands: [],
          knowledgeCheck: {
            question: 'What is the most reliable defense against SQL Injection?',
            options: [
              'Hiding the SQL error message only',
              'Using parameterized queries / prepared statements',
              'Changing POST requests to GET requests',
              'Encoding the SQL query in Base64'
            ],
            correctIndex: 1,
            explanation: 'Prepared statements ensure the database treats user input strictly as data, never as executable SQL syntax.'
          }
        },
        {
          id: 'web-3',
          title: 'Cross-Site Scripting (XSS) & Output Encoding',
          duration: '14 min',
          explanation: 'XSS occurs when an application displays untrusted user input inside a web page without proper escaping, letting malicious JavaScript run inside another user’s browser.',
          note: 'Never insert untrusted strings using element.innerHTML in JavaScript. Use element.textContent so the browser treats characters like < and > as plain text!',
          keyPoints: [
            'Reflected XSS bounces off a URL parameter; Stored XSS is saved in a database (e.g., comments); DOM XSS happens in client-side JS.',
            'Context-aware output encoding converts < to &lt; and > to &gt; before rendering HTML.',
            'A strong Content-Security-Policy (CSP) acts as defense-in-depth.'
          ],
          exampleTitle: 'Safe DOM Rendering in JavaScript',
          exampleCode: {
            lang: 'javascript',
            code: '// VULNERABLE: if username contains <img src=x onerror=alert(1)>, JS executes!\nwelcomeEl.innerHTML = "Hello, " + username;\n\n// SECURE: textContent safely renders text without parsing HTML tags\nwelcomeEl.textContent = "Hello, " + username;'
          },
          commands: [],
          knowledgeCheck: {
            question: 'Which DOM property safely displays user-supplied text without executing embedded HTML or scripts?',
            options: ['innerHTML', 'outerHTML', 'textContent', 'document.write'],
            correctIndex: 2,
            explanation: 'textContent inserts raw text nodes without HTML parsing, neutralizing script tags and event handlers.'
          }
        },
        {
          id: 'web-4',
          title: 'Broken Access Control & CSRF Protection',
          duration: '13 min',
          explanation: 'Even if a user logs in properly, the server must verify they are allowed to access each specific record or action. Missing server-side checks lead to IDOR (Insecure Direct Object Reference) and privilege escalation.',
          note: 'Never rely on hiding a button in the UI or checking permissions only in frontend JavaScript—attackers can send requests directly with curl or Burp Suite.',
          keyPoints: [
            'IDOR happens when changing ?invoice_id=104 to ?invoice_id=105 lets you view someone else’s invoice.',
            'Always check ownership on the backend: verify record.owner_id == current_user.id.',
            'Protect state-changing actions against CSRF using anti-CSRF tokens and SameSite cookies.'
          ],
          exampleTitle: 'Enforcing Server-Side Ownership Checks',
          exampleCode: {
            lang: 'python',
            code: '# SECURE backend endpoint check\ninvoice = db.get_invoice(invoice_id)\nif invoice.owner_id != current_user.id:\n    return {"error": "Forbidden"}, 403\nreturn invoice.to_dict(), 200'
          },
          commands: [],
          knowledgeCheck: {
            question: 'Changing /api/orders/501 to /api/orders/502 and seeing another customer’s order is an example of:',
            options: ['DNS Spoofing', 'IDOR (Broken Access Control)', 'Buffer Overflow', 'ARP Poisoning'],
            correctIndex: 1,
            explanation: 'Insecure Direct Object Reference (IDOR) occurs when an app exposes internal IDs without verifying whether the requester owns that object.'
          }
        }
      ]
    },
    {
      id: 'ethical-hacking',
      title: 'Ethical Hacking Fundamentals',
      shortTitle: 'Ethical Hacking',
      level: 'Intermediate',
      duration: '45 min',
      icon: 'bug',
      accent: 'blue',
      featured: false,
      summary: 'Learn the legal, structured methodology of ethical hacking—reconnaissance, enumeration, vulnerability analysis, reporting, and responsible disclosure.',
      outcomes: ['Rules of engagement & ethics', '5 phases of penetration testing', 'Service enumeration concepts', 'Writing actionable security reports'],
      lessons: [
        {
          id: 'eh-1',
          title: 'Ethics, Authorization & Rules of Engagement',
          duration: '10 min',
          explanation: 'The difference between criminal hacking and ethical hacking is written permission and scope. Penetration testers simulate real attackers only against systems they are explicitly authorized to test.',
          note: 'Without written authorization (Scope + Rules of Engagement), running even basic active scans against someone else’s website can be illegal. Practice legally on labs like TryHackMe or picoCTF!',
          keyPoints: [
            'White-hat hackers work defensively with explicit authorization; black-hat actors operate without consent.',
            'Rules of Engagement define IP ranges, allowed testing hours, and off-limits systems.',
            'Bug bounty programs and Coordinated Vulnerability Disclosure (CVD) provide safe legal channels to report bugs.'
          ],
          exampleTitle: 'Sample Scope Checklist',
          exampleCode: {
            lang: 'text',
            code: 'In-Scope Targets:   staging.example.org, 198.51.100.0/24\nOut-of-Scope:       DoS / stress testing, social engineering, prod DB\nEmergency Contact:  secops@example.org'
          },
          commands: [],
          knowledgeCheck: {
            question: 'What is strictly required BEFORE conducting any active penetration test against an organization?',
            options: [
              'A paid VPN subscription',
              'Explicit written authorization and defined scope',
              'Finding a public email address',
              'Running a port scanner first to see if it is online'
            ],
            correctIndex: 1,
            explanation: 'Written authorization and Rules of Engagement legally permit testing and protect both the tester and the organization.'
          }
        },
        {
          id: 'eh-2',
          title: 'The 5 Phases of Penetration Testing',
          duration: '12 min',
          explanation: 'Professional ethical hackers do not guess randomly. They follow a repeatable 5-phase lifecycle so every weakness is discovered, verified, and documented clearly.',
          note: 'Beginners often jump straight to tools, yet 70% of real findings come from thorough Reconnaissance and Enumeration.',
          keyPoints: [
            '1. Reconnaissance (OSINT): Gather public info like domains, subdomains, and tech stacks passively.',
            '2. Scanning & Enumeration: Identify live hosts, open ports, and exact software versions.',
            '3. Gaining Access (Exploitation): Safely prove a vulnerability is real without damaging data.',
            '4. Maintaining Access & Post-Exploitation: Assess how far an attacker could pivot.',
            '5. Reporting: Deliver clear reproduction steps and remediation fixes to engineers.'
          ],
          exampleTitle: 'Passive Recon Example (Certificate Transparency)',
          exampleCode: {
            lang: 'text',
            code: '# Passive OSINT gathers public records without touching target servers:\n- WHOIS domain registration info\n- Public DNS records (MX, TXT, SPF)\n- Certificate Transparency logs (crt.sh) for subdomains\n- Public GitHub repositories for accidental secret leaks'
          },
          commands: [
            { cmd: 'whois example.com', desc: 'Look up public domain registrar and nameserver details.' }
          ],
          knowledgeCheck: {
            question: 'Which phase focuses on discovering subdomains and public information without sending packets directly to the target?',
            options: ['Passive Reconnaissance', 'Post-Exploitation', 'Password Cracking', 'Cleanup'],
            correctIndex: 0,
            explanation: 'Passive reconnaissance uses third-party public sources (DNS, WHOIS, CT logs) without directly probing the target.'
          }
        },
        {
          id: 'eh-3',
          title: 'Enumeration & Vulnerability Identification',
          duration: '12 min',
          explanation: 'Enumeration maps out open services, software versions, and misconfigurations. Once a service version is known, analysts check databases like CVE (Common Vulnerabilities and Exposures) to see if known flaws exist.',
          note: 'A CVE ID (like CVE-2024-1234) is a standardized identifier for a publicly known software vulnerability, scored from 0.0 to 10.0 using CVSS.',
          keyPoints: [
            'Banner grabbing reads version strings exposed by services like SSH, Apache, or Nginx.',
            'Vulnerability scanners flag potential issues, but manual verification removes false positives.',
            'Common misconfigurations (default passwords, exposed .git folders, open S3 buckets) are often easier to exploit than complex zero-days.'
          ],
          exampleTitle: 'Reading an Authorized Lab Scan Summary',
          exampleCode: {
            lang: 'bash',
            code: '$ nmap -sV 10.10.10.50\nPORT    STATE SERVICE VERSION\n22/tcp  open  ssh     OpenSSH 8.9p1 Ubuntu\n80/tcp  open  http    Apache httpd 2.4.52'
          },
          commands: [
            { cmd: 'nmap -sV 127.0.0.1', desc: 'Detect service versions on open ports of an authorized target.' }
          ],
          knowledgeCheck: {
            question: 'What does CVSS stand for in vulnerability management?',
            options: [
              'Common Vulnerability Scoring System',
              'Cyber Virtual Security Standard',
              'Central Verification Socket Service',
              'Critical Virus Signature Scanner'
            ],
            correctIndex: 0,
            explanation: 'CVSS (Common Vulnerability Scoring System) scores vulnerability severity from 0.0 to 10.0 to help teams prioritize fixes.'
          }
        },
        {
          id: 'eh-4',
          title: 'Security Reporting & Remediation',
          duration: '11 min',
          explanation: 'The final deliverable of an ethical hack is not a screenshot of a terminal—it is a clear report that helps developers understand the business risk and fix the root cause.',
          note: 'A great finding includes: Title, Severity, Affected Endpoint, Step-by-Step Reproduction, Impact, and Concrete Fix.',
          keyPoints: [
            'Prioritize findings by real impact + likelihood (Critical, High, Medium, Low, Informational).',
            'Never include sensitive customer data inside report screenshots—redact PII or tokens.',
            'Re-testing confirms the developer’s patch actually closed the vulnerability.'
          ],
          exampleTitle: 'Clean Vulnerability Report Template',
          exampleCode: {
            lang: 'markdown',
            code: '## [HIGH] IDOR Allows Viewing Other Users\' Invoices\n- **Endpoint:** GET /api/v1/invoices/{id}\n- **Impact:** Any authenticated user can read confidential billing PDFs.\n- **Fix:** Enforce `invoice.user_id == session.user_id` on the server.'
          },
          commands: [],
          knowledgeCheck: {
            question: 'What is the most important goal of a penetration test report?',
            options: [
              'Using complex jargon to impress executives',
              'Helping engineers reproduce the issue and apply an effective fix',
              'Listing every open port even if secure',
              'Publishing exploits publicly before notifying the vendor'
            ],
            correctIndex: 1,
            explanation: 'Actionable reproduction steps and clear remediation advice enable engineering teams to fix vulnerabilities quickly.'
          }
        }
      ]
    },
    {
      id: 'cryptography-basics',
      title: 'Cryptography Basics',
      shortTitle: 'Cryptography',
      level: 'Beginner',
      duration: '45 min',
      icon: 'lock',
      accent: 'green',
      featured: false,
      summary: 'Demystify encryption, hashing, salting, public-key cryptography, and TLS certificates in plain English.',
      outcomes: ['Encoding vs Hashing vs Encryption', 'Symmetric (AES) vs Asymmetric (RSA/ECC)', 'Password hashing with bcrypt/Argon2', 'How HTTPS certificates work'],
      lessons: [
        {
          id: 'cry-1',
          title: 'Encoding vs Hashing vs Encryption',
          duration: '11 min',
          explanation: 'Beginners often confuse Base64 encoding, SHA-256 hashing, and AES encryption. Each serves a completely different purpose in security!',
          note: 'Encoding is for formatting (anyone can reverse Base64!). Hashing is one-way verification (cannot be decrypted). Encryption is two-way secrecy requiring a secret key.',
          keyPoints: [
            'Encoding (Base64, Hex, URL-encoding) has NO key and provides ZERO confidentiality.',
            'Hashing (SHA-256) creates a fixed-length fingerprint; you cannot reverse a hash back into the original input.',
            'Encryption (AES-256) scrambles plaintext into ciphertext using a key so only authorized holders can decrypt it.'
          ],
          exampleTitle: 'Comparing All Three on "cyber"',
          exampleCode: {
            lang: 'text',
            code: 'Plaintext:       cyber\nBase64 Encoded:  Y3liZXI=            (Reversible by anyone! Not security)\nSHA-256 Hash:    4f2a...91c8         (One-way fingerprint; cannot decrypt)\nAES Ciphertext:  9xQ2mK...== + IV    (Reversible ONLY with secret key)'
          },
          commands: [
            { cmd: 'echo -n "cyber" | base64', desc: 'Encode text into Base64 in Linux.' },
            { cmd: 'echo -n "cyber" | sha256sum', desc: 'Compute the SHA-256 hash of a string.' }
          ],
          knowledgeCheck: {
            question: 'Which statement about Base64 encoding is TRUE?',
            options: [
              'Base64 is strong encryption for passwords',
              'Base64 requires a 256-bit secret key',
              'Base64 is an easily reversible data format, not security',
              'Base64 produces a one-way cryptographic hash'
            ],
            correctIndex: 2,
            explanation: 'Base64 simply converts binary data into safe ASCII text. Anyone can decode it immediately without a key.'
          }
        },
        {
          id: 'cry-2',
          title: 'Symmetric vs Asymmetric Encryption',
          duration: '12 min',
          explanation: 'Symmetric encryption uses one shared key for both locking and unlocking data. Asymmetric (public-key) encryption uses a mathematically linked pair: a Public Key to encrypt/verify and a Private Key to decrypt/sign.',
          note: 'Symmetric AES is blazingly fast for encrypting gigabytes of files, while Asymmetric RSA/ECC solves the problem of how two strangers safely share a key over the internet!',
          keyPoints: [
            'Symmetric algorithms: AES-256-GCM and ChaCha20-Poly1305.',
            'Asymmetric algorithms: RSA, Elliptic Curve (ECDSA / X25519).',
            'Hybrid encryption (used by TLS/HTTPS) uses asymmetric crypto to exchange a temporary symmetric session key, then encrypts traffic with AES/ChaCha20.'
          ],
          exampleTitle: 'Hybrid Encryption Flow in HTTPS',
          exampleCode: {
            lang: 'text',
            code: '1. Server shares its Public Key inside a signed TLS Certificate.\n2. Browser & Server use ECDHE key exchange to agree on a shared session key.\n3. All webpage HTML/JSON is encrypted rapidly using symmetric AES-GCM.'
          },
          commands: [],
          knowledgeCheck: {
            question: 'In asymmetric cryptography, which key must NEVER be shared with anyone?',
            options: ['The Public Key', 'The Private Key', 'The TLS Certificate', 'The Cipher Suite name'],
            correctIndex: 1,
            explanation: 'The Public Key is shared openly; the Private Key must stay strictly secret on the owner’s system.'
          }
        },
        {
          id: 'cry-3',
          title: 'Password Storage: Salting & Slow Hashing',
          duration: '11 min',
          explanation: 'Websites should never store your password in plaintext—or even with plain SHA-256! Modern systems add a random per-user "salt" and use deliberately slow algorithms like Argon2id or bcrypt.',
          note: 'If two users have the same password "Password123!", unique salts ensure their stored hashes look completely different, defeating precomputed rainbow tables.',
          keyPoints: [
            'A salt is unique random data added to each password before hashing.',
            'Fast hashes (MD5, SHA-256) can be brute-forced at billions of guesses per second on GPUs.',
            'Memory-hard key derivation functions (Argon2id, bcrypt, scrypt) intentionally slow down brute-force attacks.'
          ],
          exampleTitle: 'How a Salted bcrypt Hash Looks',
          exampleCode: {
            lang: 'text',
            code: '$2b$12$R9h/cIPz0gi.URNNX3kh2OPST9/PgBkqquzi.Ss7KIUgO2t0jWMUW\n│ │  │ │                     └── 31-char password hash\n│ │  │ └── 22-char unique random salt\n│ │  └── Cost factor (2^12 iterations)\n└─┴── bcrypt version identifier'
          },
          commands: [],
          knowledgeCheck: {
            question: 'Why do modern authentication systems add a unique random salt to each user’s password before hashing?',
            options: [
              'To shorten the password length',
              'To ensure identical passwords produce different hashes and block rainbow tables',
              'To allow admins to decrypt user passwords on request',
              'To bypass HTTPS requirements'
            ],
            correctIndex: 1,
            explanation: 'Unique salts guarantee every hash is distinct, preventing attackers from cracking multiple passwords at once using precomputed tables.'
          }
        },
        {
          id: 'cry-4',
          title: 'Digital Signatures & TLS Certificates',
          duration: '11 min',
          explanation: 'When you see the padlock icon in your browser, TLS certificates signed by trusted Certificate Authorities (CAs) prove you are talking to the real website—not an imposter intercepting your Wi-Fi.',
          note: 'Encryption keeps traffic private; Digital Signatures prove authenticity and integrity (who sent it and that it wasn’t altered).',
          keyPoints: [
            'To sign data, the sender hashes it and signs the hash with their Private Key; anyone can verify using the Public Key.',
            'Certificate Authorities (like Let’s Encrypt or DigiCert) verify domain ownership before issuing a TLS certificate.',
            'Self-signed certificates encrypt traffic but trigger browser warnings because no trusted CA vouches for identity.'
          ],
          exampleTitle: 'Inspecting a Live TLS Certificate',
          exampleCode: {
            lang: 'bash',
            code: '$ openssl s_client -connect example.com:443 -servername example.com < /dev/null 2>/dev/null | openssl x509 -noout -issuer -dates\nissuer=C = US, O = DigiCert Inc, CN = DigiCert Global G2 TLS RSA SHA256 2020 CA1\nnotBefore=Jan 30 00:00:00 2024 GMT\nnotAfter=Mar  1 23:59:59 2025 GMT'
          },
          commands: [
            { cmd: 'openssl rand -hex 32', desc: 'Generate a cryptographically secure 256-bit random hex key.' }
          ],
          knowledgeCheck: {
            question: 'What does a Digital Signature primarily guarantee?',
            options: [
              'Faster network speeds',
              'Authenticity and integrity (verifying sender & detecting tampering)',
              'Automatic data compression',
              'Anonymous IP routing'
            ],
            correctIndex: 1,
            explanation: 'Digital signatures prove a message came from the private-key holder and was not modified in transit.'
          }
        }
      ]
    },
    {
      id: 'os-security',
      title: 'Operating System Security',
      shortTitle: 'OS Security',
      level: 'Intermediate',
      duration: '45 min',
      icon: 'cpu',
      accent: 'blue',
      featured: false,
      summary: 'Learn how Windows and Linux protect systems through least privilege, patching, service hardening, endpoint defenses, and secure boot.',
      outcomes: ['Principle of Least Privilege', 'Patching & attack surface reduction', 'Authentication & MFA hardening', 'Logging & malware defense'],
      lessons: [
        {
          id: 'os-1',
          title: 'Principle of Least Privilege & Account Hardening',
          duration: '11 min',
          explanation: 'The Principle of Least Privilege (PoLP) means every user, application, and service should have only the minimum permissions needed to perform its job—and nothing more.',
          note: 'Do not use an Administrator account for everyday web browsing and email! If malware runs under a standard user account, it cannot easily modify system files.',
          keyPoints: [
            'Separate daily standard user accounts from privileged Admin/sudo accounts.',
            'Disable unused default accounts and enforce strong passphrases + Multi-Factor Authentication (MFA).',
            'Service accounts running web apps should never have interactive shell login or root access.'
          ],
          exampleTitle: 'Disabling Root SSH Login on Linux',
          exampleCode: {
            lang: 'text',
            code: '# /etc/ssh/sshd_config hardening snippet\nPermitRootLogin no\nPasswordAuthentication no\nPubkeyAuthentication yes'
          },
          commands: [
            { cmd: 'sudo systemctl restart sshd', desc: 'Apply hardened SSH configuration changes.' }
          ],
          knowledgeCheck: {
            question: 'Why does using a standard user account for daily work improve OS security?',
            options: [
              'It disables the internet connection',
              'It limits the damage malware or accidental mistakes can do to system-wide files',
              'It doubles CPU speed',
              'It removes the need for OS updates'
            ],
            correctIndex: 1,
            explanation: 'Under Least Privilege, software running as a standard user cannot freely alter OS binaries or read other users’ private data.'
          }
        },
        {
          id: 'os-2',
          title: 'Patch Management & Attack Surface Reduction',
          duration: '11 min',
          explanation: 'Most real-world breaches exploit known bugs that already have official security patches. Minimizing installed software and keeping systems updated closes the easiest doors for attackers.',
          note: 'Every extra open port or unused background service increases your "attack surface." If you do not need it, uninstall or disable it.',
          keyPoints: [
            'Enable automatic security updates for OS kernels, browsers, and critical packages.',
            'Remove legacy protocols like Telnet, FTP, and SMBv1 that transmit plaintext or contain known flaws.',
            'Use host firewalls and application allowlisting where possible.'
          ],
          exampleTitle: 'Updating Packages & Auditing Services',
          exampleCode: {
            lang: 'bash',
            code: '# Ubuntu/Debian security update\nsudo apt update && sudo apt upgrade -y\n\n# Check enabled startup services\nsystemctl list-unit-files --state=enabled'
          },
          commands: [
            { cmd: 'systemctl list-units --type=service --state=running', desc: 'Audit all currently active background services.' }
          ],
          knowledgeCheck: {
            question: 'What does "Attack Surface Reduction" mean?',
            options: [
              'Buying a smaller computer monitor',
              'Removing unnecessary software, ports, and features that attackers could target',
              'Turning off security logs to save disk space',
              'Using shorter passwords'
            ],
            correctIndex: 1,
            explanation: 'Reducing the attack surface means disabling or removing unneeded services, open ports, and permissions so fewer entry points exist.'
          }
        },
        {
          id: 'os-3',
          title: 'Disk Encryption, Secure Boot & Endpoint Defense',
          duration: '11 min',
          explanation: 'What happens if a laptop is stolen? Without Full Disk Encryption (FDE), someone can remove the drive or boot from a USB stick and read every file.',
          note: 'Turn on BitLocker (Windows), FileVault (macOS), or LUKS (Linux) on every portable device—it protects data even when the OS is powered off.',
          keyPoints: [
            'Full Disk Encryption protects data at rest against physical theft.',
            'UEFI Secure Boot verifies cryptographic signatures on bootloaders so rootkits cannot hijack startup.',
            'Modern Endpoint Detection & Response (EDR) monitors suspicious behaviors like malicious PowerShell or memory injection.'
          ],
          exampleTitle: 'Checking Disk Encryption Status',
          exampleCode: {
            lang: 'text',
            code: '# Linux (LUKS):   lsblk -f   (look for crypto_LUKS)\n# Windows:        manage-bde -status\n# macOS:          fdesetup status'
          },
          commands: [
            { cmd: 'lsblk -f', desc: 'Inspect Linux block devices and LUKS encrypted partitions.' }
          ],
          knowledgeCheck: {
            question: 'Which security control protects files on a lost or stolen laptop while it is powered off?',
            options: ['Incognito Browser Mode', 'Full Disk Encryption (BitLocker / FileVault / LUKS)', 'DNS Caching', 'Screen Saver Timeout'],
            correctIndex: 1,
            explanation: 'Full Disk Encryption scrambles the entire drive so data cannot be read without the decryption key or passphrase.'
          }
        },
        {
          id: 'os-4',
          title: 'Audit Logging & Incident Readiness',
          duration: '12 min',
          explanation: 'If an incident occurs, OS logs tell the story: who logged in, which commands ran, and what files changed. Without logging and backups, defenders are flying blind.',
          note: 'Follow the 3-2-1 backup rule: 3 copies of data, on 2 different media types, with 1 copy offline/immutable to survive ransomware.',
          keyPoints: [
            'Windows Event Viewer logs Security events (e.g., Event ID 4624 = successful logon, 4625 = failed logon).',
            'Linux journalctl and /var/log/auth.log track authentication and service events.',
            'Forward logs to a central SIEM server so an attacker cannot simply delete local logs.'
          ],
          exampleTitle: 'Inspecting Recent SSH Logs with journalctl',
          exampleCode: {
            lang: 'bash',
            code: 'sudo journalctl -u ssh --since "1 hour ago" --no-pager'
          },
          commands: [
            { cmd: 'journalctl -p err -b', desc: 'View error-level system messages since the current boot.' }
          ],
          knowledgeCheck: {
            question: 'Why do security teams send OS logs to a separate central server (SIEM)?',
            options: [
              'To speed up Wi-Fi downloads',
              'So attackers who compromise one host cannot erase the evidence of their actions',
              'To replace firewalls',
              'To compress user photos'
            ],
            correctIndex: 1,
            explanation: 'Centralized logging preserves tamper-resistant audit trails even if an individual endpoint is compromised.'
          }
        }
      ]
    }
  ];

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.MODULES = MODULES;
})(window);
