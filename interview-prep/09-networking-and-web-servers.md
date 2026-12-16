# Networking and Web Servers

[Interview prep index](README.md) · Roadmap: [Layer 3](../roadmap/03-networking/) · Source: *DevOps Interview Q&A: Tool by Tool* (9. Networking and Web Servers)

## NGINX

1. **Reverse proxy vs load balancer?** A reverse proxy forwards requests to backends. A load balancer distributes across several backends (round-robin, least_conn, ip_hash).
2. **How do you configure SSL?** listen 443 ssl, with certificate and key, plus redirect HTTP to HTTPS.
3. **How do you debug a 502 Bad Gateway?** The upstream is down, wrong port, crashing or timing out. Check the upstream service, NGINX error log, and timeouts.
4. **What does proxy_pass do?** It forwards requests to an upstream server.
5. **How do you reload without downtime?** nginx -t to test, then nginx -s reload.
6. **How do you enable caching and gzip?** proxy_cache directives and gzip on.
7. **How do you rate limit?** limit_req_zone and limit_req.

## Apache HTTP Server

1. **What are MPMs?** Multi-processing modules: prefork, worker and event, which define the concurrency model.
2. **Virtual hosts?** Multiple sites on one server based on name or IP.
3. **What is .htaccess?** Per-directory config overrides. Convenient, but slower than main config.
4. **Apache vs NGINX?** Apache is flexible and module-rich. NGINX is event-driven and lighter under high concurrency.
5. **How do you enable a module?** a2enmod on Debian-based systems, then reload.

## Cloudflare

1. **What does it do in front of a site?** DNS, CDN caching, DDoS protection, WAF, TLS and rate limiting.
2. **Proxied (orange cloud) vs DNS-only?** Proxied traffic goes through Cloudflare and hides the origin IP. DNS-only just resolves the name.
3. **SSL modes?** Flexible, Full, and Full (strict). Use Full (strict) with a valid origin certificate.
4. **How do you protect the origin?** Allow only Cloudflare IP ranges, or use Cloudflare Tunnel.
5. **How do you purge cache?** Dashboard or API, per URL or everything.

## Amazon Route 53

1. **What is it?** AWS's DNS and domain service with health checks.
2. **Routing policies?** Simple, weighted, latency, failover, geolocation, multi-value.
3. **Alias vs CNAME?** Alias works at the zone apex and for AWS resources with no extra query cost. CNAME cannot be used at the apex.
4. **Public vs private hosted zone?** Public resolves on the internet. Private resolves only inside associated VPCs.
5. **How does failover work?** Health checks detect the primary failing and Route 53 answers with the secondary.
