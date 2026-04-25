const services = [
  ['Nextcloud','cloud.adovasio.com','OK'],['Home Assistant','home automation core','OK'],['PaperCut','print.adovasio.com','OK'],['Authentik','sso.adovasio.com','OK'],['Sophos XG','edge firewall / WAF','WARN'],['Blue Iris','camera NVR','OK'],['Immich','photo archive','OK'],['Joplin','notes server','OK'],['Gitea','code hosting','OK'],['Crafty','Minecraft panel','WARN'],['Windows DNS/DHCP','dynamic LAN services','OK'],['Postfix Relay','SMTP outbound','OK'],['Chrony/NTP','time service','OK'],['Uptime Kuma','service monitor','OK'],['Cloudflare','DNS / proxy','OK'],['VPN','Sophos SSL VPN','OK'],['Veeam','server backups','OK'],['Unbound','recursive resolver','OK']
];
const incidents = [
  ['high','Camera VLAN exception','Two cameras are currently on Wi-Fi and should be restricted to Blue Iris only.'],
  ['med','Crafty audit review','Minecraft logs may need correlation after recent damage event.'],
  ['med','PaperCut host dependency','Email/Web Print depends on printer host reachability and queue design.'],
  ['low','DNS split horizon','Validate internal records for adovasio services and DHCP dynamic updates.']
];
const automations = [
  ['Garage / Utility','Normal telemetry from Home Assistant entities.'],
  ['UPS / Power','Watch server energy and graceful shutdown thresholds.'],
  ['Printers','Mobility hosts online; check USB printer spool status.'],
  ['Travel Routers','Site-to-site GL.iNet profiles monitored.']
];
function setClock(){document.getElementById('clock').textContent=new Intl.DateTimeFormat([], {hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date());}
setInterval(setClock,1000);setClock();
function renderServices(){const root=document.getElementById('service-grid');root.innerHTML=services.map(([name,desc,state])=>`<div class="service-card"><b>${name}<em class="state ${state==='WARN'?'warn':''}">${state}</em></b><span>${desc}</span></div>`).join('');}
function renderIncidents(){const root=document.getElementById('incident-list');root.innerHTML=incidents.map(([sev,title,desc])=>`<div class="incident ${sev==='high'?'high':sev==='med'?'med':''}"><b>${title}</b><span>${desc}</span></div>`).join('');}
function renderAutomation(){const root=document.getElementById('automation-feed');root.innerHTML=automations.map(([title,desc])=>`<div class="event"><b>${title}</b><span>${desc}</span></div>`).join('');}
function drawTraffic(){const canvas=document.getElementById('trafficChart');const dpr=window.devicePixelRatio||1;const rect=canvas.getBoundingClientRect();canvas.width=rect.width*dpr;canvas.height=220*dpr;const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);ctx.clearRect(0,0,rect.width,220);ctx.lineWidth=2;ctx.strokeStyle='rgba(46,243,255,.9)';ctx.shadowColor='rgba(46,243,255,.65)';ctx.shadowBlur=12;ctx.beginPath();for(let x=0;x<rect.width;x+=12){const y=105+Math.sin(x/38)*28+Math.sin(x/13)*9+(Math.random()*10-5);if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='rgba(159,97,255,.8)';ctx.beginPath();for(let x=0;x<rect.width;x+=12){const y=122+Math.cos(x/46)*22+Math.sin(x/19)*8+(Math.random()*8-4);if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();ctx.fillStyle='rgba(255,255,255,.55)';ctx.font='12px system-ui';ctx.fillText('WAN / Inter-VLAN throughput simulation',14,24);}
renderServices();renderIncidents();renderAutomation();drawTraffic();window.addEventListener('resize',drawTraffic);setInterval(drawTraffic,2800);
