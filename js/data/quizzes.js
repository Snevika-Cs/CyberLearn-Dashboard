(function (global) {
  'use strict';

  const QUIZZES = [
    {
      id: 'quiz-networking',
      moduleId: 'networking-fundamentals',
      title: 'Networking Fundamentals Quiz',
      description: 'Test your grasp of TCP/IP, DNS, IP/MAC addressing, ports, and firewalls.',
      difficulty: 'Beginner',
      questions: [
        {
          q: 'Which protocol translates human-friendly domain names like example.com into IP addresses?',
          options: ['DHCP', 'DNS', 'ARP', 'ICMP'],
          answer: 1,
          explanation: 'DNS (Domain Name System) resolves hostnames into IPv4 (A) or IPv6 (AAAA) addresses.'
        },
        {
          q: 'Which transport protocol establishes a reliable connection using a 3-way handshake (SYN, SYN-ACK, ACK)?',
          options: ['UDP', 'TCP', 'ICMP', 'DNS'],
          answer: 1,
          explanation: 'TCP uses the 3-way handshake to synchronize sequence numbers and guarantee reliable delivery.'
        },
        {
          q: 'Which port is the default for secure HTTPS web traffic?',
          options: ['21', '22', '80', '443'],
          answer: 3,
          explanation: 'HTTPS runs over TLS on TCP port 443, whereas plain HTTP uses port 80.'
        },
        {
          q: 'What is the main purpose of a MAC address?',
          options: [
            'Routing packets across the global internet',
            'Identifying a network interface on a local LAN segment',
            'Encrypting web browser cookies',
            'Translating domain names into URLs'
          ],
          answer: 1,
          explanation: 'MAC addresses operate at Layer 2 (Data Link) to deliver frames between devices on the same local network.'
        },
        {
          q: 'Which of the following IPv4 addresses is a Private (RFC 1918) address?',
          options: ['8.8.4.4', '10.24.5.12', '172.35.0.1', '1.1.1.1'],
          answer: 1,
          explanation: '10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16 are reserved private IPv4 ranges.'
        },
        {
          q: 'What does a CIDR suffix of /24 tell you about an IPv4 subnet?',
          options: [
            'The first 24 bits identify the network portion',
            'There are exactly 24 hosts allowed',
            'The packet expires after 24 hops',
            'Only port 24 is open'
          ],
          answer: 0,
          explanation: 'In IPv4 (32 bits total), /24 means 24 network bits and 8 host bits (254 usable host addresses).'
        },
        {
          q: 'Which protocol does the ping command use to test whether a host is reachable?',
          options: ['SMTP', 'ICMP', 'FTP', 'SSH'],
          answer: 1,
          explanation: 'Ping sends ICMP Echo Request packets and listens for ICMP Echo Reply packets.'
        },
        {
          q: 'Which port is used by SSH (Secure Shell) for encrypted remote terminal access?',
          options: ['22', '23', '25', '3389'],
          answer: 0,
          explanation: 'SSH uses TCP port 22 by default. Port 23 is unencrypted Telnet, 25 is SMTP, and 3389 is RDP.'
        },
        {
          q: 'What is the recommended default inbound firewall policy for a production server?',
          options: [
            'Allow all ports and log traffic',
            'Default deny incoming, allow only required services',
            'Allow UDP everywhere, block TCP',
            'Disable firewalls behind a router'
          ],
          answer: 1,
          explanation: 'Default deny ensures unexpected services are never accidentally exposed to attackers.'
        },
        {
          q: 'How does HTTPS improve security compared to plain HTTP?',
          options: [
            'It compresses images faster',
            'It encrypts data in transit and verifies server identity via TLS',
            'It hides your domain name from DNS',
            'It prevents all SQL injection bugs automatically'
          ],
          answer: 1,
          explanation: 'HTTPS wraps HTTP inside TLS, protecting confidentiality, integrity, and server authenticity in transit.'
        }
      ]
    },
    {
      id: 'quiz-linux',
      moduleId: 'linux-fundamentals',
      title: 'Linux Fundamentals Quiz',
      description: 'Verify your Linux CLI skills: directories, chmod permissions, grep, and process checks.',
      difficulty: 'Beginner',
      questions: [
        {
          q: 'Which command prints the full path of your current working directory?',
          options: ['ls', 'pwd', 'cd', 'whoami'],
          answer: 1,
          explanation: 'pwd stands for Print Working Directory.'
        },
        {
          q: 'Which Linux directory typically stores authentication and system logs?',
          options: ['/etc', '/var/log', '/usr/bin', '/root'],
          answer: 1,
          explanation: '/var/log stores files like auth.log, syslog, and web server access logs.'
        },
        {
          q: 'What permission string corresponds to numeric mode chmod 640?',
          options: ['-rwxr-x---', '-rw-r-----', '-rw-rw-r--', '-r--r-----'],
          answer: 1,
          explanation: '6 = rw- (4+2), 4 = r--, and 0 = ---.'
        },
        {
          q: 'Why should you add the -a flag to ls (ls -la)?',
          options: [
            'To delete old files automatically',
            'To include hidden files starting with a dot (.)',
            'To archive files into a zip',
            'To sort files by file size only'
          ],
          answer: 1,
          explanation: 'ls -a shows hidden dotfiles (like .bashrc and .ssh), and -l adds long permission/ownership details.'
        },
        {
          q: 'Which operator sends the standard output of one command directly into the input of another?',
          options: ['>', '|', '&', ';'],
          answer: 1,
          explanation: 'The pipe operator (|) chains commands together in Unix/Linux pipelines.'
        },
        {
          q: 'Which command searches for a text pattern inside files?',
          options: ['chmod', 'grep', 'touch', 'mkdir'],
          answer: 1,
          explanation: 'grep searches lines matching a string or regular expression.'
        },
        {
          q: 'What is the purpose of sudo in Linux?',
          options: [
            'Switch to Windows Subsystem',
            'Execute a permitted command with elevated (root) privileges',
            'Encrypt the home folder',
            'Restart the network card'
          ],
          answer: 1,
          explanation: 'sudo runs specific commands as root or another user while logging the action for auditing.'
        },
        {
          q: 'Which command monitors a log file in real time as new lines are appended?',
          options: ['cat -n', 'tail -f', 'head -1', 'rm -f'],
          answer: 1,
          explanation: 'tail -f (follow) streams new lines appended to a file in real time.'
        },
        {
          q: 'What permissions are recommended for an SSH private key file (~/.ssh/id_ed25519)?',
          options: ['777', '644', '600', '755'],
          answer: 2,
          explanation: 'chmod 600 ensures only the owner can read or write the private key; OpenSSH rejects overly open keys.'
        },
        {
          q: 'Which command displays all currently running processes across the system?',
          options: ['ps aux', 'df -h', 'uname -a', 'ip link'],
          answer: 0,
          explanation: 'ps aux lists running processes from all users, including PID, CPU/memory, and command.'
        }
      ]
    },
    {
      id: 'quiz-python',
      moduleId: 'python-cybersecurity',
      title: 'Python for Cybersecurity Quiz',
      description: 'Check your knowledge of secure Python scripting, hashlib, sockets, and injection prevention.',
      difficulty: 'Beginner',
      questions: [
        {
          q: 'Which Python built-in module is used to compute SHA-256 cryptographic hashes?',
          options: ['random', 'hashlib', 'math', 'socket'],
          answer: 1,
          explanation: 'hashlib provides SHA-256, SHA-512, and BLAKE2 algorithms.'
        },
        {
          q: 'Why is "with open(path, \'r\') as f:" preferred when reading log files?',
          options: [
            'It automatically closes the file handle when the block finishes',
            'It parses JSON automatically',
            'It encrypts file contents',
            'It runs faster than C'
          ],
          answer: 0,
          explanation: 'Context managers guarantee deterministic resource cleanup even if exceptions occur.'
        },
        {
          q: 'Why should security scripts avoid shell=True in subprocess.run() with user input?',
          options: [
            'It disables colored terminal output',
            'It exposes the script to OS command injection attacks',
            'It only works on macOS',
            'It prevents importing json'
          ],
          answer: 1,
          explanation: 'shell=True passes the command through a shell interpreter, letting special characters like ; or && run arbitrary commands.'
        },
        {
          q: 'In Python’s socket module, what does AF_INET represent?',
          options: ['Bluetooth sockets', 'IPv4 addressing', 'File encryption', 'UDP compression'],
          answer: 1,
          explanation: 'socket.AF_INET specifies the IPv4 address family (AF_INET6 is IPv6).'
        },
        {
          q: 'Why should you call sock.settimeout(2.0) in a Python network checker?',
          options: [
            'To double network bandwidth',
            'To stop the script from hanging indefinitely on unresponsive ports',
            'To bypass firewalls',
            'To enable TLS 1.3'
          ],
          answer: 1,
          explanation: 'Without a timeout, dropped packets can stall a blocking socket connection for a long time.'
        },
        {
          q: 'Which Python function should NEVER be called on untrusted network data because it can execute arbitrary code?',
          options: ['json.loads()', 'eval()', 'len()', 'str.strip()'],
          answer: 1,
          explanation: 'eval() executes arbitrary Python expressions—use json.loads() or ast.literal_eval() only for safe data.'
        },
        {
          q: 'How should secrets like API tokens be supplied to Python automation scripts?',
          options: [
            'Hardcoded in plain text inside main.py',
            'Loaded from environment variables or a secure secret manager',
            'Committed to a public GitHub README',
            'Placed in URL query strings'
          ],
          answer: 1,
          explanation: 'Environment variables (os.environ) keep credentials out of source code and Git commit history.'
        },
        {
          q: 'Which standard library function safely compares two secret HMAC tokens in constant time?',
          options: ['== operator', 'hmac.compare_digest()', 'hashlib.md5()', 're.match()'],
          answer: 1,
          explanation: 'hmac.compare_digest() prevents timing side-channel attacks during secret verification.'
        },
        {
          q: 'When hashing large binary files in Python, why do we read in 4096-byte chunks?',
          options: [
            'SHA-256 cannot hash files larger than 4 KB',
            'To avoid loading gigabytes of file data into RAM at once',
            'Python strings cannot exceed 4096 characters',
            'To make the hash shorter'
          ],
          answer: 1,
          explanation: 'Streaming chunks updates the hash state incrementally with constant memory usage.'
        },
        {
          q: 'What is the purpose of creating a Python virtual environment (python -m venv venv)?',
          options: [
            'To run Windows apps on Linux',
            'To isolate project package dependencies cleanly per project',
            'To compile Python into assembly',
            'To disable network sockets'
          ],
          answer: 1,
          explanation: 'Virtual environments keep tool dependencies isolated and prevent version conflicts.'
        }
      ]
    },
    {
      id: 'quiz-web',
      moduleId: 'web-security',
      title: 'Web Security Quiz',
      description: 'Challenge yourself on HTTP security headers, SQLi, XSS, IDOR, and CSRF.',
      difficulty: 'Beginner',
      questions: [
        {
          q: 'Which cookie attribute prevents JavaScript from reading a session cookie via document.cookie?',
          options: ['SameSite', 'HttpOnly', 'Path=/', 'Expires'],
          answer: 1,
          explanation: 'HttpOnly hides cookies from client-side scripts, reducing session hijacking risk from XSS.'
        },
        {
          q: 'What is the primary root cause of SQL Injection (SQLi)?',
          options: [
            'Using HTTPS instead of HTTP',
            'Concatenating untrusted user input directly into SQL query strings',
            'Storing CSS files on a CDN',
            'Using long database table names'
          ],
          answer: 1,
          explanation: 'When user data is concatenated into SQL, input syntax can alter the database query’s meaning.'
        },
        {
          q: 'Which technique reliably prevents SQL Injection?',
          options: [
            'Parameterized queries / prepared statements',
            'Changing input fields to type="password"',
            'Client-side JavaScript validation alone',
            'Base64-encoding the SQL query'
          ],
          answer: 0,
          explanation: 'Parameterized queries bind user values separately from the SQL command structure.'
        },
        {
          q: 'Which type of XSS happens when a malicious script is saved in a database (such as a forum post) and runs for every visitor?',
          options: ['Reflected XSS', 'Stored XSS', 'Blind SQLi', 'Clickjacking'],
          answer: 1,
          explanation: 'Stored (Persistent) XSS saves the payload on the server and executes it whenever other users load that content.'
        },
        {
          q: 'In browser JavaScript, which property safely inserts plain text without parsing HTML tags?',
          options: ['innerHTML', 'textContent', 'insertAdjacentHTML', 'eval'],
          answer: 1,
          explanation: 'textContent escapes special characters automatically and treats everything as literal text.'
        },
        {
          q: 'What does an HTTP 403 Forbidden response indicate?',
          options: [
            'The page moved permanently',
            'The server understood the request but refuses authorization',
            'The database crashed',
            'The DNS lookup failed'
          ],
          answer: 1,
          explanation: '403 means the client does not have permission to access the requested resource.'
        },
        {
          q: 'If a user modifies /api/profile/104 to /api/profile/105 and views another person’s private account, what vulnerability is this?',
          options: ['IDOR (Broken Access Control)', 'TLS Downgrade', 'Cache Poisoning', 'ARP Spoofing'],
          answer: 0,
          explanation: 'Insecure Direct Object Reference (IDOR) occurs when the server fails to verify object ownership.'
        },
        {
          q: 'Which HTTP response header restricts which script sources a browser is permitted to execute?',
          options: ['Content-Security-Policy', 'Server', 'Accept-Language', 'Cache-Control'],
          answer: 0,
          explanation: 'Content-Security-Policy (CSP) helps mitigate XSS by whitelisting trusted script origins.'
        },
        {
          q: 'What does CSRF (Cross-Site Request Forgery) trick a logged-in user’s browser into doing?',
          options: [
            'Downloading a Linux kernel update',
            'Submitting an unintended authenticated request to a trusted site',
            'Leaking their BIOS password',
            'Scanning local LAN printers'
          ],
          answer: 1,
          explanation: 'CSRF abuses automatic cookie sending to trigger unwanted state changes unless mitigated by anti-CSRF tokens and SameSite cookies.'
        },
        {
          q: 'Where must authorization and permission checks ALWAYS be enforced?',
          options: [
            'Only in React/HTML frontend components',
            'In browser localStorage',
            'On the backend server for every request',
            'Inside CSS media queries'
          ],
          answer: 2,
          explanation: 'Frontend controls can be bypassed trivially; the server must always enforce access control.'
        }
      ]
    },
    {
      id: 'quiz-ethical-hacking',
      moduleId: 'ethical-hacking',
      title: 'Ethical Hacking Fundamentals Quiz',
      description: 'Assess your understanding of rules of engagement, recon, enumeration, CVEs, and reporting.',
      difficulty: 'Intermediate',
      questions: [
        {
          q: 'What separates legal ethical hacking from illegal unauthorized intrusion?',
          options: [
            'Using Kali Linux',
            'Explicit written authorization and agreed scope',
            'Testing only at night',
            'Using a proxy server'
          ],
          answer: 1,
          explanation: 'Authorization and signed Rules of Engagement are mandatory before testing any system.'
        },
        {
          q: 'Which penetration testing phase collects public information (WHOIS, DNS, CT logs) without directly probing the target?',
          options: ['Passive Reconnaissance', 'Exploitation', 'Post-Exploitation', 'Privilege Escalation'],
          answer: 0,
          explanation: 'Passive recon uses publicly available third-party datasets without sending traffic to target infrastructure.'
        },
        {
          q: 'What does a CVE identifier (e.g., CVE-2024-3094) represent?',
          options: [
            'A brand of hardware firewall',
            'A standardized ID for a publicly disclosed vulnerability',
            'A type of Wi-Fi password',
            'An encrypted cookie format'
          ],
          answer: 1,
          explanation: 'Common Vulnerabilities and Exposures (CVE) assigns unique IDs so security teams can track known flaws.'
        },
        {
          q: 'What scale does CVSS use to rate vulnerability severity?',
          options: ['1 to 5', '0.0 to 10.0', '0 to 1000', 'A to F'],
          answer: 1,
          explanation: 'CVSS scores range from 0.0 (None) to 10.0 (Critical).'
        },
        {
          q: 'What is "banner grabbing" during service enumeration?',
          options: [
            'Stealing website logos',
            'Reading initial version/service strings returned by open network ports',
            'Sending spam emails',
            'Blocking advertisements'
          ],
          answer: 1,
          explanation: 'Banners often reveal software names and version numbers (like OpenSSH 8.9 or Apache 2.4).'
        },
        {
          q: 'In a bug bounty or pentest, why should testers avoid destructive payloads or DoS attacks unless authorized?',
          options: [
            'They take too long to type',
            'They can take down production services and violate Rules of Engagement',
            'They never work on Linux',
            'They delete browser history'
          ],
          answer: 1,
          explanation: 'Ethical testers minimize operational disruption and stay strictly within permitted test methods.'
        },
        {
          q: 'What is a "false positive" in a vulnerability scanner report?',
          options: [
            'A critical zero-day bug',
            'A reported finding that does not actually exist or is not exploitable',
            'A valid admin password',
            'An encrypted payload'
          ],
          answer: 1,
          explanation: 'Manual verification eliminates false positives so engineers focus on real risks.'
        },
        {
          q: 'What should a high-quality penetration test finding always include?',
          options: [
            'Only the tool’s raw output',
            'Clear reproduction steps, risk impact, and actionable remediation guidance',
            'The tester’s personal bank info',
            'Unredacted customer credit card records'
          ],
          answer: 1,
          explanation: 'Developers rely on clear reproduction steps and fix recommendations to patch issues reliably.'
        },
        {
          q: 'What is "OSINT" in cybersecurity?',
          options: [
            'Operating System Internal Network Tool',
            'Open-Source Intelligence gathered from publicly accessible sources',
            'Offline Server Integrity Test',
            'Open Socket Interface Transfer'
          ],
          answer: 1,
          explanation: 'OSINT uses public domains, search engines, public code repos, and registries to map an organization’s footprint.'
        },
        {
          q: 'After developers patch a reported bug, what is the final verification step called?',
          options: ['Social Engineering', 'Retesting / Remediation Verification', 'Port Knocking', 'Packet Sniffing'],
          answer: 1,
          explanation: 'Retesting confirms the fix works and didn’t leave an alternate bypass open.'
        }
      ]
    },
    {
      id: 'quiz-crypto',
      moduleId: 'cryptography-basics',
      title: 'Cryptography Basics Quiz',
      description: 'Test your knowledge of hashing, symmetric vs asymmetric encryption, salting, and TLS.',
      difficulty: 'Beginner',
      questions: [
        {
          q: 'Which operation is designed to be ONE-WAY and cannot be decrypted back to the original input?',
          options: ['AES Encryption', 'Base64 Encoding', 'SHA-256 Hashing', 'ROT13'],
          answer: 2,
          explanation: 'Cryptographic hashes produce fixed-length digests and are computationally infeasible to reverse.'
        },
        {
          q: 'Does Base64 encoding protect sensitive secrets from attackers?',
          options: [
            'Yes, it is military-grade encryption',
            'No, anyone can decode Base64 without a key',
            'Only if combined with HTML',
            'Yes, when used in URLs'
          ],
          answer: 1,
          explanation: 'Base64 is purely an encoding scheme for safe text transport, offering zero secrecy.'
        },
        {
          q: 'Which type of encryption uses the SAME secret key for both encryption and decryption?',
          options: ['Asymmetric encryption', 'Symmetric encryption', 'Digital signing', 'Certificate pinning'],
          answer: 1,
          explanation: 'Symmetric ciphers like AES-256 and ChaCha20 share one secret key between sender and receiver.'
        },
        {
          q: 'Why does TLS/HTTPS combine asymmetric and symmetric encryption?',
          options: [
            'Asymmetric crypto exchanges a session key safely; symmetric crypto encrypts bulk data fast',
            'Because browsers cannot run AES',
            'To disable DNS',
            'To make URLs shorter'
          ],
          answer: 0,
          explanation: 'Hybrid encryption combines the key-exchange power of asymmetric crypto with the speed of symmetric AES.'
        },
        {
          q: 'Which algorithm is specifically designed for secure password storage?',
          options: ['MD5', 'SHA-1', 'Argon2id or bcrypt', 'Base64'],
          answer: 2,
          explanation: 'Argon2id and bcrypt are intentionally slow, salted, and resistant to GPU brute-forcing.'
        },
        {
          q: 'What role does a "salt" play when hashing user passwords?',
          options: [
            'It compresses the database',
            'It adds unique random bytes per user to defeat rainbow tables and identical-hash detection',
            'It replaces TLS certificates',
            'It converts passwords to uppercase'
          ],
          answer: 1,
          explanation: 'Salting guarantees that two users with the same password get completely different stored hashes.'
        },
        {
          q: 'How does a sender create a digital signature for a document?',
          options: [
            'Encrypt the document with the receiver’s password',
            'Sign the document’s hash using the sender’s Private Key',
            'Encode the document in Hex',
            'Send it over port 80'
          ],
          answer: 1,
          explanation: 'Signing with the Private Key allows anyone with the corresponding Public Key to verify authenticity and integrity.'
        },
        {
          q: 'Who verifies a website’s identity before issuing a trusted public TLS certificate?',
          options: [
            'A Certificate Authority (CA)',
            'The user’s ISP router',
            'A Python virtual environment',
            'The local ARP table'
          ],
          answer: 0,
          explanation: 'Certificate Authorities validate domain control and sign certificates trusted by browsers and operating systems.'
        },
        {
          q: 'Which hash algorithm is considered broken for collision resistance and should NOT be used for security integrity?',
          options: ['SHA-256', 'SHA-512', 'MD5', 'BLAKE2b'],
          answer: 2,
          explanation: 'MD5 has practical collision attacks and must not be relied upon for digital signatures or security integrity.'
        },
        {
          q: 'What is the "avalanche effect" in cryptographic hash functions?',
          options: [
            'Changing 1 bit of input dramatically changes roughly half the bits of the output hash',
            'Hashes get larger every time you run them',
            'Servers crash under heavy traffic',
            'Keys expire after 24 hours'
          ],
          answer: 0,
          explanation: 'The avalanche effect ensures tiny input modifications produce completely unpredictable hash digests.'
        }
      ]
    },
    {
      id: 'quiz-os',
      moduleId: 'os-security',
      title: 'Operating System Security Quiz',
      description: 'Evaluate your mastery of least privilege, patching, disk encryption, and logging.',
      difficulty: 'Intermediate',
      questions: [
        {
          q: 'What does the Principle of Least Privilege (PoLP) state?',
          options: [
            'Every user should have administrator access for convenience',
            'Users and processes should only get the minimum permissions needed for their task',
            'Passwords should never expire',
            'All ports should be open inside a LAN'
          ],
          answer: 1,
          explanation: 'Limiting privileges reduces blast radius if an account or process is compromised.'
        },
        {
          q: 'Which SSH server setting prevents attackers from directly brute-forcing the root account over SSH?',
          options: ['PermitRootLogin no', 'AllowTcpForwarding yes', 'Port 22', 'Banner /etc/issue'],
          answer: 0,
          explanation: 'Setting PermitRootLogin no forces admins to log in with named accounts and escalate with sudo.'
        },
        {
          q: 'What is the goal of Attack Surface Reduction?',
          options: [
            'Disabling logging tools',
            'Removing unused software, services, and open ports that attackers could exploit',
            'Installing more browser extensions',
            'Increasing Wi-Fi transmit power'
          ],
          answer: 1,
          explanation: 'Fewer running services and open ports directly mean fewer opportunities for compromise.'
        },
        {
          q: 'Which security control protects laptop data if the device is physically stolen while powered off?',
          options: ['Full Disk Encryption (BitLocker / FileVault / LUKS)', 'Browser Autofill', 'DNS-over-HTTPS', 'Screen Lock only'],
          answer: 0,
          explanation: 'Full Disk Encryption encrypts data at rest so booting from another OS cannot read the drive.'
        },
        {
          q: 'What does UEFI Secure Boot verify during system startup?',
          options: [
            'Your internet download speed',
            'Cryptographic signatures of bootloaders and OS kernels to block boot-level malware',
            'Whether your monitor is calibrated',
            'Your SSH known_hosts file'
          ],
          answer: 1,
          explanation: 'Secure Boot prevents unsigned bootkits and rootkits from loading before the OS starts.'
        },
        {
          q: 'Why is Patch Management one of the highest-impact security practices?',
          options: [
            'Patches always add new UI themes',
            'Most attacks exploit known vulnerabilities that already have published fixes',
            'Patches replace encryption keys',
            'Patches turn off firewalls'
          ],
          answer: 1,
          explanation: 'Promptly patching OS and app vulnerabilities closes widely exploited security holes.'
        },
        {
          q: 'In the 3-2-1 backup rule for ransomware resilience, what does the "1" stand for?',
          options: [
            '1-hour password expiry',
            'At least 1 copy stored offsite / offline (immutable)',
            '1 administrator per company',
            '1 backup per year'
          ],
          answer: 1,
          explanation: 'An offline or immutable copy prevents ransomware from encrypting your backups alongside live systems.'
        },
        {
          q: 'Why should OS security logs be forwarded to a central SIEM server?',
          options: [
            'To make local keyboards faster',
            'To preserve forensic evidence even if an attacker compromises a single host and deletes local logs',
            'To automatically format USB drives',
            'To reduce screen brightness'
          ],
          answer: 1,
          explanation: 'Centralized logging protects audit trails from local tampering and aids correlation across hosts.'
        },
        {
          q: 'On Linux, which command queries the systemd journal for service and system logs?',
          options: ['journalctl', 'fdisk', 'mkdir', 'tar'],
          answer: 0,
          explanation: 'journalctl inspects structured logs collected by systemd-journald.'
        },
        {
          q: 'Why should you replace Telnet and FTP with SSH and SFTP?',
          options: [
            'Telnet and FTP send credentials and data in unencrypted plaintext',
            'SSH does not use TCP',
            'FTP cannot transfer files over 1 MB',
            'Telnet requires Python'
          ],
          answer: 0,
          explanation: 'SSH and SFTP encrypt authentication and data streams, protecting against network sniffing.'
        }
      ]
    }
  ];

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.QUIZZES = QUIZZES;
})(window);
