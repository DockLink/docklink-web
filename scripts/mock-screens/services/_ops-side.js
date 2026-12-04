// Fills <aside class="side" data-on="Item"> with the sidebar of the fictional client system.
(function () {
  const side = document.querySelector("aside.side");
  if (!side) return;
  const on = side.dataset.on;
  const groups = [
    [null, ["Overview"]],
    ["Orders", ["Purchase orders", "Sales orders", "Deliveries"]],
    ["Warehouse", ["Stock", "Routes"]],
    ["Admin", ["Workflows", "Users and roles", "Integrations", "Audit log", "Release notes"]],
  ];
  let html = '<div class="brand"><div class="logo">CF</div>CFS Operations</div>';
  for (const [label, items] of groups) {
    if (label) html += `<div class="group">${label}</div>`;
    for (const item of items) html += `<div class="nav${item === on ? " on" : ""}"><i></i>${item}</div>`;
  }
  const [name, role, initials] = (side.dataset.user || "Ruwan Fernando|Operations head|RF").split("|");
  html += `<div class="foot"><div class="avatar">${initials}</div><div><div style="color:#fff;font-weight:500">${name}</div><div style="font-size:11px">${role}</div></div></div>`;
  side.innerHTML = html;
})();
