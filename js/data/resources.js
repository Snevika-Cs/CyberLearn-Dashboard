(function (global) {
  'use strict';

  const RESOURCES = [
    {
      id: 'tryhackme',
      name: 'TryHackMe',
      url: 'https://tryhackme.com',
      category: 'Hands-On Labs',
      cost: 'Free Tier + Optional Pro',
      level: 'Beginner Friendly',
      tagline: 'Browser-based virtual machines and guided cybersecurity learning paths.',
      description: 'TryHackMe lets you launch real Linux and Windows target boxes directly inside your browser—no complex local VM setup required. Great for practicing Linux commands, Nmap enumeration, and beginner blue/red team scenarios.',
      bestFor: ['Guided Pre-Security & Jr Penetration Tester paths', 'Browser-based AttackBox terminal', 'Step-by-step interactive rooms'],
      pairWith: 'Linux Fundamentals & Ethical Hacking Fundamentals'
    },
    {
      id: 'portswigger',
      name: 'PortSwigger Web Security Academy',
      url: 'https://portswigger.net/web-security',
      category: 'Web Security',
      cost: '100% Free',
      level: 'Beginner to Advanced',
      tagline: 'The gold-standard free interactive lab academy for web application security.',
      description: 'Created by the makers of Burp Suite, PortSwigger Web Security Academy provides crystal-clear explanations and hundreds of live vulnerable labs covering SQL Injection, XSS, CSRF, SSRF, and Broken Access Control.',
      bestFor: ['Real interactive SQLi, XSS, and IDOR labs', 'Deep HTTP request/response mastery', 'Industry-recognized Web Security certification prep'],
      pairWith: 'Web Security'
    },
    {
      id: 'cisco-netacad',
      name: 'Cisco Networking Academy',
      url: 'https://www.netacad.com',
      category: 'Networking & Foundations',
      cost: 'Free Self-Paced Courses',
      level: 'Beginner to Intermediate',
      tagline: 'Structured networking, packet tracer labs, and introductory cybersecurity tracks.',
      description: 'Cisco Networking Academy offers widely respected, beginner-accessible courses in Networking Basics, Introduction to Cybersecurity, Endpoint Security, and Packet Tracer network simulation.',
      bestFor: ['Deepening TCP/IP, subnetting & routing skills', 'Free digital badges & structured coursework', 'Packet Tracer network topology simulation'],
      pairWith: 'Networking Fundamentals & Networking Hub'
    },
    {
      id: 'microsoft-learn',
      name: 'Microsoft Learn',
      url: 'https://learn.microsoft.com/en-us/training/',
      category: 'Cloud & OS Security',
      cost: '100% Free',
      level: 'Beginner to Pro',
      tagline: 'Official interactive modules for Windows security, identity, Defender, and Azure.',
      description: 'Microsoft Learn provides structured, zero-cost learning paths covering Windows OS hardening, Active Directory & Entra ID identity security, Zero Trust architecture, and Microsoft Sentinel SIEM operations.',
      bestFor: ['Windows & Active Directory defense', 'Cloud IAM & Zero Trust concepts', 'SC-900 Security Fundamentals exam prep'],
      pairWith: 'Operating System Security'
    },
    {
      id: 'picoctf',
      name: 'picoCTF',
      url: 'https://picoctf.org',
      category: 'CTF Challenges',
      cost: '100% Free',
      level: 'Beginner Friendly',
      tagline: 'Carnegie Mellon’s year-round Capture The Flag practice gym for students.',
      description: 'picoCTF turns cybersecurity concepts into fun puzzle challenges across cryptography, web exploitation, forensics, reverse engineering, and Linux—designed specifically for high school and university engineering students.',
      bestFor: ['Practicing cryptography & forensics puzzles', 'Using built-in Webshell without local tools', 'Building problem-solving confidence for CTFs'],
      pairWith: 'Cryptography Basics & Python for Cybersecurity'
    }
  ];

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.RESOURCES = RESOURCES;
})(window);
