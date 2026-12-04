#!/usr/bin/env bash
# Serve the site on port 8055 (set PORT to change it).
# Prints a QR code of the network address, to open the site on a phone.
# The server listens on all network interfaces, so other devices in the
# same network can open the site.
set -euo pipefail
cd "$(dirname "$0")"
PORT="${PORT:-8055}"

# Address a phone in the same network can reach.
lan_ip() {
  if grep -qi microsoft /proc/sys/kernel/osrelease 2>/dev/null; then
    # WSL: the Windows address (WSL's own address is internal in NAT mode).
    timeout 20 powershell.exe -NoProfile -Command \
      "Get-NetIPConfiguration | Where-Object { \$_.IPv4DefaultGateway -and \$_.NetAdapter.Status -eq 'Up' } | ForEach-Object { \$_.IPv4Address.IPAddress }" \
      2>/dev/null | tr -d '\r' | head -n 1
  elif command -v ip >/dev/null; then
    ip route get 1.1.1.1 2>/dev/null | awk '{ for (i = 1; i < NF; i++) if ($i == "src") print $(i + 1) }'
  else
    ipconfig getifaddr en0 2>/dev/null || true  # macOS
  fi
}

# QR code in the terminal: two modules per character, fixed black/white
# colours so it scans on light and dark terminals.
print_qr() {
  local url="$1"
  node - "$url" <<'EOF'
const fs = require('node:fs'), vm = require('node:vm');
const ctx = { TextEncoder };
vm.runInNewContext(fs.readFileSync('src/qr.js', 'utf8') + ';this.QR = QR;', ctx);
const g = ctx.QR.matrix(process.argv[2]);
const n = g.length, Q = 2;  // quiet zone in modules
const dark = (x, y) => x >= 0 && y >= 0 && x < n && y < n && g[y][x];
const col = (d) => (d ? 0 : 15);  // 256-colour black / white
let out = '';
for (let y = -Q; y < n + Q; y += 2) {
  for (let x = -Q; x < n + Q; x++) out += `\x1b[38;5;${col(dark(x, y))};48;5;${col(dark(x, y + 1))}m▀`;
  out += '\x1b[0m\n';
}
process.stdout.write(out);
EOF
}

IP="$(lan_ip || true)"
echo "Logic Puzzles: http://localhost:$PORT/"
if [[ -n "$IP" ]]; then
  # Plain HTTP on purpose: a local test server, http.server has no TLS.
  URL="http://$IP:$PORT/"
  echo "On your phone (same network): $URL"  # NOSONAR
  print_qr "$URL"  # NOSONAR
  # WSL in NAT mode: Windows must forward the port to WSL (once, as admin).
  WSL_IP="$(hostname -I | awk '{ print $1 }')"
  if grep -qi microsoft /proc/sys/kernel/osrelease 2>/dev/null && [[ "$WSL_IP" != "$IP" ]] \
    && ! netsh.exe interface portproxy show v4tov4 2>/dev/null | tr -d '\r' | grep -Eq "^\S+\s+$PORT\s+$WSL_IP\s+$PORT\b"; then
    echo
    echo "WSL: the phone can not reach this server yet. Run once in an admin PowerShell"
    echo "(again after the WSL address changes, e.g. after a reboot):"
    echo "  netsh interface portproxy add v4tov4 listenaddress=0.0.0.0 listenport=$PORT connectaddress=$WSL_IP connectport=$PORT"
    echo "  New-NetFirewallRule -DisplayName 'Logic Puzzles $PORT' -Direction Inbound -Protocol TCP -LocalPort $PORT -Action Allow"
  fi
fi
echo
# No caching: phones always load the current files.
exec python3 - "$PORT" <<'PY'
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

class NoCache(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

ThreadingHTTPServer(('0.0.0.0', int(sys.argv[1])), NoCache).serve_forever()
PY
