(function (global) {
  'use strict';

  const COMMANDS = [
    {
      name: 'ls',
      category: 'Files & Navigation',
      description: 'List directory contents, permissions, file sizes, and hidden dotfiles.',
      syntax: 'ls [options] [path]',
      example: 'ls -la /var/log',
      notes: '-l shows permissions & owners; -a reveals hidden files starting with a dot.'
    },
    {
      name: 'cd',
      category: 'Files & Navigation',
      description: 'Change your current working directory in the terminal.',
      syntax: 'cd [directory]',
      example: 'cd /etc/ssh',
      notes: 'Use "cd ~" to jump home and "cd -" to toggle back to the previous folder.'
    },
    {
      name: 'pwd',
      category: 'Files & Navigation',
      description: 'Print the absolute path of the directory you are currently in.',
      syntax: 'pwd',
      example: 'pwd',
      notes: 'Helpful to verify your exact location before running file changes.'
    },
    {
      name: 'find',
      category: 'Files & Navigation',
      description: 'Search directories recursively for files by name, permissions, owner, or modification time.',
      syntax: 'find [path] [criteria]',
      example: 'find / -perm -4000 -type f 2>/dev/null',
      notes: 'Security analysts use find to hunt SUID binaries or recently modified web shells.'
    },
    {
      name: 'cat',
      category: 'Files & Navigation',
      description: 'Read and print the contents of one or more text files to standard output.',
      syntax: 'cat [options] <file>',
      example: 'cat /etc/os-release',
      notes: 'Great for small config files; prefer "less" for huge log files.'
    },
    {
      name: 'less',
      category: 'Files & Navigation',
      description: 'View large files page-by-page without loading the entire file into memory at once.',
      syntax: 'less <file>',
      example: 'less /var/log/syslog',
      notes: 'Press "/" inside less to search text, and "q" to quit.'
    },
    {
      name: 'chmod',
      category: 'Permissions & Users',
      description: 'Change read (4), write (2), and execute (1) permissions on files and directories.',
      syntax: 'chmod <mode> <file>',
      example: 'chmod 600 ~/.ssh/id_ed25519',
      notes: 'Use 600 for private keys and 750/755 for executable scripts.'
    },
    {
      name: 'chown',
      category: 'Permissions & Users',
      description: 'Change the user owner and group ownership of a file or directory.',
      syntax: 'chown [user][:group] <file>',
      example: 'sudo chown www-data:www-data /var/www/html/app.py',
      notes: 'Ensure web app files belong to the dedicated service user, not root.'
    },
    {
      name: 'sudo',
      category: 'Permissions & Users',
      description: 'Execute a single command with superuser (root) or another user’s privileges.',
      syntax: 'sudo [command]',
      example: 'sudo ufw status verbose',
      notes: 'Run "sudo -l" to inspect which commands your user is authorized to elevate.'
    },
    {
      name: 'id',
      category: 'Permissions & Users',
      description: 'Display your current User ID (UID), Group ID (GID), and supplementary groups.',
      syntax: 'id [username]',
      example: 'id',
      notes: 'Check if a user belongs to privileged groups such as sudo, wheel, or docker.'
    },
    {
      name: 'useradd',
      category: 'Permissions & Users',
      description: 'Create a new Linux user account with a home directory and login shell.',
      syntax: 'sudo useradd -m -s /bin/bash <username>',
      example: 'sudo useradd -m -s /bin/bash analyst',
      notes: 'Follow with "sudo passwd analyst" to set the user password.'
    },
    {
      name: 'grep',
      category: 'Text & Log Analysis',
      description: 'Search text files or piped output for lines matching a keyword or regex pattern.',
      syntax: 'grep [options] "<pattern>" [file]',
      example: 'grep -i "Failed password" /var/log/auth.log',
      notes: 'Combine -i (case-insensitive), -r (recursive), and -n (line numbers).'
    },
    {
      name: 'tail',
      category: 'Text & Log Analysis',
      description: 'Display the last lines of a file or stream live updates as logs are written.',
      syntax: 'tail [options] <file>',
      example: 'tail -f /var/log/nginx/access.log',
      notes: 'Use -f during active troubleshooting or incident monitoring.'
    },
    {
      name: 'awk',
      category: 'Text & Log Analysis',
      description: 'Extract and format specific columns or fields from structured logs and command output.',
      syntax: "awk '{print $column}' <file>",
      example: "awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c",
      notes: 'Ideal for pulling IP addresses or status codes out of space-separated logs.'
    },
    {
      name: 'sort',
      category: 'Text & Log Analysis',
      description: 'Sort lines of text alphabetically or numerically.',
      syntax: 'sort [options] [file]',
      example: 'sort -nr counts.txt',
      notes: '-n sorts numerically and -r reverses to show highest numbers first.'
    },
    {
      name: 'uniq',
      category: 'Text & Log Analysis',
      description: 'Filter or count adjacent duplicate lines (usually piped right after sort).',
      syntax: 'sort <file> | uniq -c',
      example: 'cat ips.txt | sort | uniq -c | sort -nr',
      notes: 'Always sort before uniq so identical entries sit next to each other.'
    },
    {
      name: 'ss',
      category: 'Networking & Recon',
      description: 'Inspect open network sockets, listening ports, and active TCP/UDP connections.',
      syntax: 'ss [options]',
      example: 'ss -tuln',
      notes: '-t = TCP, -u = UDP, -l = listening sockets, -n = numeric ports (fast!).'
    },
    {
      name: 'ip',
      category: 'Networking & Recon',
      description: 'View and manage network interfaces, IPv4/IPv6 addresses, and routing tables.',
      syntax: 'ip <object> [command]',
      example: 'ip addr show',
      notes: 'Modern replacement for the legacy ifconfig utility.'
    },
    {
      name: 'ping',
      category: 'Networking & Recon',
      description: 'Send ICMP Echo packets to verify host reachability and measure round-trip latency.',
      syntax: 'ping -c <count> <host>',
      example: 'ping -c 4 1.1.1.1',
      notes: 'Some firewalls block ICMP, so no reply does not always mean a host is offline.'
    },
    {
      name: 'dig',
      category: 'Networking & Recon',
      description: 'Query DNS servers directly for A, AAAA, MX, TXT, and NS records.',
      syntax: 'dig [options] <domain> [record-type]',
      example: 'dig +short example.com A',
      notes: 'Use TXT queries to check SPF and DMARC email security records.'
    },
    {
      name: 'curl',
      category: 'Networking & Recon',
      description: 'Send HTTP/HTTPS requests from the terminal to test APIs, headers, and endpoints.',
      syntax: 'curl [options] <url>',
      example: 'curl -I https://example.com',
      notes: '-I fetches response headers only; -v prints full TLS and header handshake details.'
    },
    {
      name: 'ufw',
      category: 'Networking & Recon',
      description: 'Uncomplicated Firewall CLI to manage inbound and outbound host firewall rules.',
      syntax: 'sudo ufw <action> [rule]',
      example: 'sudo ufw allow 443/tcp',
      notes: 'Run "sudo ufw status numbered" to review or delete specific rules safely.'
    },
    {
      name: 'ps',
      category: 'Processes & System',
      description: 'Display a snapshot of currently running processes, PIDs, and owning users.',
      syntax: 'ps [options]',
      example: 'ps aux',
      notes: 'Pipe into grep (ps aux | grep python) to spot unexpected background scripts.'
    },
    {
      name: 'systemctl',
      category: 'Processes & System',
      description: 'Inspect, start, stop, enable, or audit systemd background services.',
      syntax: 'systemctl <action> <service>',
      example: 'systemctl status ssh',
      notes: 'Use "systemctl list-units --type=service --state=running" for surface audits.'
    },
    {
      name: 'journalctl',
      category: 'Processes & System',
      description: 'Query structured system and service logs managed by systemd.',
      syntax: 'journalctl [options]',
      example: 'sudo journalctl -u ssh --since "2 hours ago"',
      notes: 'Add -p err to focus immediately on error-severity events.'
    },
    {
      name: 'sha256sum',
      category: 'Crypto & Integrity',
      description: 'Compute or verify SHA-256 cryptographic checksums for files.',
      syntax: 'sha256sum <file>',
      example: 'sha256sum ubuntu-24.04.iso',
      notes: 'Always verify checksums after downloading OS images or security tools.'
    },
    {
      name: 'ssh',
      category: 'Crypto & Integrity',
      description: 'Connect securely to a remote Linux machine over an encrypted terminal session.',
      syntax: 'ssh [options] user@host',
      example: 'ssh -i ~/.ssh/id_ed25519 analyst@192.168.1.50',
      notes: 'Prefer Ed25519 SSH keys over passwords for remote server authentication.'
    },
    {
      name: 'tar',
      category: 'Crypto & Integrity',
      description: 'Create or extract compressed .tar.gz archives for backups or incident artifact collection.',
      syntax: 'tar [options] <archive.tar.gz> [files]',
      example: 'tar -czvf logs-backup.tar.gz /var/log/nginx',
      notes: '-c = create, -x = extract, -z = gzip, -v = verbose, -f = filename.'
    }
  ];

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.COMMANDS = COMMANDS;
})(window);
