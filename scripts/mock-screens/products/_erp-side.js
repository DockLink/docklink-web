// Fills <aside class="side" data-on="Item name"> with the DocLink ERP sidebar, marking the active item.
(function () {
  const side = document.querySelector("aside.side");
  if (!side) return;
  const on = side.dataset.on;
  const groups = [
    [null, ["Dashboard"]],
    ["Sales & money", ["CRM", "Estimates", "Invoices", "Accounting"]],
    ["Operations", ["Inventory", "Stock counts", "Rentals"]],
    ["People", ["HR", "Payroll"]],
    [null, ["Reports"]],
  ];
  let html = '<div class="brand"><div class="logo">D</div>DocLink ERP</div>';
  for (const [label, items] of groups) {
    if (label) html += `<div class="group">${label}</div>`;
    for (const item of items) html += `<div class="nav${item === on ? " on" : ""}"><i></i>${item}</div>`;
  }
  const user = side.dataset.user || "Shehan Perera|Operations manager|SP";
  const [name, role, initials] = user.split("|");
  html += `<div class="foot"><div class="avatar">${initials}</div><div><div style="color:#fff;font-weight:500">${name}</div><div style="font-size:11px">${role}</div></div></div>`;
  side.innerHTML = html;
})();
