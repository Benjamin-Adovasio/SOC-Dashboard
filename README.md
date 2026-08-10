# Adovasio SOC Dashboard

Static cinematic SOC dashboard for `soc.adovasio.com`.

## Files

- `index.html` — main dashboard
- `assets/css/styles.css` — all styling and responsive layout
- `assets/js/app.js` — simulated service data, incidents, clock, and chart animation
- `assets/img/` — Adovasio brand assets

## Basic deployment with Apache on Debian/Ubuntu

```bash
sudo mkdir -p /var/www/soc.adovasio
sudo cp -r * /var/www/soc.adovasio/
sudo chown -R www-data:www-data /var/www/soc.adovasio
```

Example Apache vhost:

```apache
<VirtualHost *:80>
    ServerName soc.adovasio.com
    ServerAlias soc.adovasio
    DocumentRoot /var/www/soc.adovasio

    <Directory /var/www/soc.adovasio>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>

    ErrorLog ${APACHE_LOG_DIR}/soc.adovasio-error.log
    CustomLog ${APACHE_LOG_DIR}/soc.adovasio-access.log combined
</VirtualHost>
```

The shared-footer `Alias`, SSI processing, asset access, and cache behavior are
owned by the main-site repository in:

`Main-Site/apache/adovasio-shared-footer.conf`

As a one-time global Apache prerequisite, adjust the canonical file's `Define`
paths for the deployed checkouts, install or symlink that exact file into
Apache's `conf-available` directory, and enable it with `a2enconf`. Follow
`Main-Site/apache/README.md`; do not copy the shared directives into this
repository or the SOC virtual host. `index.html` consumes the canonical SSI
fragments, so pulling a footer update in Main-Site updates this site without a
SOC deployment.

After the canonical shared configuration and the SOC site are enabled, reload
Apache:

```bash
sudo a2enconf adovasio-shared-footer
sudo a2ensite soc.adovasio.conf
sudo systemctl reload apache2
```


## Environment variables and Git safety

This package now includes:

- `.env` — local-only private values. Fill this in on your server/dev machine. It is ignored by Git.
- `.env.example` — safe template that can be committed to Git.
- `.gitignore` — prevents `.env` and `.env.*` secret files from being committed while keeping `.env.example`.

Important: this dashboard is currently a static frontend. Do not put API keys directly into `assets/js/app.js` or any browser-served file. When you connect live telemetry, use `.env` from a server-side API/proxy layer, then have the dashboard call that proxy.

## Recommended production architecture

For your environment, the safest deployment path is:

Cloudflare DNS -> Sophos WAF -> Authentik forward auth/proxy -> Apache static site

Do not expose sensitive internal telemetry directly to the browser unless it is protected by Authentik and scoped firewall rules.

## Live data integration ideas

Replace the sample arrays in `assets/js/app.js` with data from:

- Uptime Kuma status API for service health
- Home Assistant REST API for entities and automations
- PaperCut server status/log exports
- Sophos syslog or API for firewall events
- Windows Event Forwarding for DNS/DHCP and server logs
- Blue Iris image snapshots or HLS streams behind authentication
- Nextcloud OCS/status endpoint
- Authentik API for outpost and flow health

## Notes

This version is intentionally static and safe. It looks live, but no internal credentials or API keys are embedded.
