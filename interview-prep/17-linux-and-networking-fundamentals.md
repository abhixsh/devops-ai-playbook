# Linux and Networking Fundamentals (Part 4)

[Interview prep index](README.md) · Roadmap: [Layer 1](../roadmap/01-systems-and-hardware/), [Layer 3](../roadmap/03-networking/) · Source: *DevOps Interview Q&A: Tool by Tool* (Part 4: Linux and Networking Fundamentals)

## Linux

1. **What is the difference between a process and a thread?** A process has its own memory space. Threads share memory inside a process.
2. **What do file permissions like rwxr-xr-- mean?** Owner can read, write and execute. Group can read and execute. Others can only read. Numerically that is 754.
3. **Hard link vs soft link?** A hard link points to the same inode. A soft link is a path pointer that can break.
4. **What is a zombie process?** A finished process whose parent has not yet read its exit status.
5. **How do you find what is using a port?** ss -tulpn | grep:80 or lsof -i:80.
6. **How do you check why a service failed?** systemctl status, journalctl -u \<service\>, and the service's own logs.
7. **What is /etc/fstab?** Defines filesystems mounted at boot.
8. **How do you check disk I/O or find large files?** iostat, iotop, du -sh \*, and df -h.
9. **What are sed, awk and grep used for?** grep searches, sed edits streams, awk processes columns and fields.
10. **What does kill -9 vs kill -15 do?** -15 (SIGTERM) asks the process to exit gracefully. -9 (SIGKILL) forces it.
11. **Server is out of disk space but df shows free inodes. What now?** Look for large or deleted-but-open files with lsof +L1, and check logs and Docker data.
12. **What is load average?** The average number of runnable or waiting processes over 1, 5 and 15 minutes. Compare it to CPU core count.

## Networking

1. **TCP vs UDP?** TCP is reliable and connection-oriented. UDP is faster with no delivery guarantee.
2. **What is the TCP three-way handshake?** SYN, SYN-ACK, ACK.
3. **What is a subnet mask and what does /24 mean?** It splits network and host bits. A /24 gives 256 addresses, 254 usable.
4. **What is NAT?** Translating private addresses to a public address for outbound traffic.
5. **What is DNS and what record types matter?** A, AAAA, CNAME, MX, TXT, NS.
6. **How does HTTPS/TLS work at a high level?** The client and server agree on a cipher, the server proves identity with a certificate, and they exchange keys to encrypt traffic.
7. **How do you troubleshoot connectivity?** ping, traceroute, dig, curl -v, telnet or nc to test ports, and check firewalls.
8. **Forward proxy vs reverse proxy?** A forward proxy acts for clients. A reverse proxy acts for servers.
9. **What are common HTTP status codes?** 200 OK, 301 and 302 redirects, 400, 401, 403, 404, 500, 502, 503, 504.
