// ===================== Dashboard.js (COMPLET + FIX) =====================

/* =================== AUTH GUARD =================== */
if (localStorage.getItem("loggedIn") !== "1") {
  window.location.href = "index.html";
}

/* =================== HELPERS LS =================== */
function lsGet(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
}
function lsSet(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/* =================== LOGOUT (SAFE) =================== */
function doLogout(e) {
  if (e) e.preventDefault();
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

/* =================== SEED DATA (CRUD DEMO) =================== */
function seedData() {
  if (!localStorage.getItem("mm_users")) {
    lsSet("mm_users", [
      { id: 1, name: "Aya", email: "aya@mail.com", role: "Admin" },
      { id: 2, name: "Hiba", email: "hiba@mail.com", role: "User" },
      { id: 3, name: "Omar", email: "omar@mail.com", role: "Agent" },
      { id: 4, name: "Sara", email: "sara@mail.com", role: "User" },
      { id: 5, name: "Youssef", email: "youssef@mail.com", role: "User" },
    ]);
  }
  if (!localStorage.getItem("mm_products")) {
    lsSet("mm_products", [
      { id: 1, name: "Laptop", price: 9500, stock: 10 },
      { id: 2, name: "Mouse", price: 120, stock: 70 },
      { id: 3, name: "Keyboard", price: 250, stock: 40 },
      { id: 4, name: "Headset", price: 330, stock: 25 },
      { id: 5, name: "Monitor", price: 1800, stock: 12 },
    ]);
  }
  if (!localStorage.getItem("mm_clients")) {
    lsSet("mm_clients", [
      { id: 1, name: "Ahmed", phone: "0600000000", city: "Casablanca" },
      { id: 2, name: "Imane", phone: "0611111111", city: "Rabat" },
      { id: 3, name: "Nabil", phone: "0622222222", city: "Marrakech" },
      { id: 4, name: "Salma", phone: "0633333333", city: "Fès" },
      { id: 5, name: "Yassine", phone: "0644444444", city: "Tanger" },
    ]);
  }
  if (!localStorage.getItem("mm_orders")) {
    lsSet("mm_orders", [
      { id: 1, product: "Laptop", client: "Ahmed", status: "Pending" },
      { id: 2, product: "Mouse", client: "Imane", status: "Paid" },
      { id: 3, product: "Keyboard", client: "Nabil", status: "Pending" },
      { id: 4, product: "Monitor", client: "Salma", status: "Canceled" },
      { id: 5, product: "Headset", client: "Yassine", status: "Paid" },
    ]);
  }
  if (!localStorage.getItem("mm_invoices")) {
    lsSet("mm_invoices", [
      { id: 1, client: "Ahmed", total: 9500, status: "Paid" },
      { id: 2, client: "Imane", total: 120, status: "Pending" },
      { id: 3, client: "Nabil", total: 250, status: "Pending" },
      { id: 4, client: "Salma", total: 1800, status: "Paid" },
      { id: 5, client: "Yassine", total: 330, status: "Canceled" },
    ]);
  }
}
seedData();

/* =================== GLOBAL STATE =================== */
let users = [];
let products = [];
let clients = [];
let orders = [];
let invoices = [];

let usersFiltered = [];
let productsFiltered = [];
let clientsFiltered = [];
let ordersFiltered = [];
let invoicesFiltered = [];

let usersPage = 1;
let productsPage = 1;
let clientsPage = 1;
let ordersPage = 1;
let invoicesPage = 1;

const pageSize = 5;

let chartsCreated = false;
let chartInstances = [];

/* =================== I18N =================== */
const translations = {
  fr: {
    brand: "My Manager",
    "menu.dashboard": "Dashboard",
    "menu.users": "Users",
    "menu.products": "Products",
    "menu.orders": "Orders",
    "menu.clients": "Clients",
    "menu.invoices": "Invoices",
    "menu.logout": "Logout",

    "title.dashboard": "Dashboard",
    "title.users": "Users",
    "title.products": "Products",
    "title.orders": "Orders",
    "title.clients": "Clients",
    "title.invoices": "Invoices",

    "kpi.users": "Total Users",
    "kpi.products": "Total Products",
    "kpi.orders": "Total Orders",
    "kpi.updated": "Updated just now",

    charts: "Charts",
    "recent.orders": "Recent Orders",
    "table.product": "Product",
    "table.number": "Number",
    "table.payment": "Payment",
    "table.status": "Status",
    "show.all": "Show All",

    "sales.title": "Statistiques",
    "sales.totalOrders": "TOTAL COMMANDES",
    "sales.allTime": "Depuis le début",
    "sales.pendingOrders": "COMMANDES EN ATTENTE",
    "sales.needAction": "À traiter",
    "sales.totalRevenue": "CHIFFRE D’AFFAIRES",
    "sales.paidInvoices": "Factures payées",
  },
  en: {
    brand: "My Manager",
    "menu.dashboard": "Dashboard",
    "menu.users": "Users",
    "menu.products": "Products",
    "menu.orders": "Orders",
    "menu.clients": "Clients",
    "menu.invoices": "Invoices",
    "menu.logout": "Logout",

    "title.dashboard": "Dashboard",
    "title.users": "Users",
    "title.products": "Products",
    "title.orders": "Orders",
    "title.clients": "Clients",
    "title.invoices": "Invoices",

    "kpi.users": "Total Users",
    "kpi.products": "Total Products",
    "kpi.orders": "Total Orders",
    "kpi.updated": "Updated just now",

    charts: "Charts",
    "recent.orders": "Recent Orders",
    "table.product": "Product",
    "table.number": "Number",
    "table.payment": "Payment",
    "table.status": "Status",
    "show.all": "Show All",

    "sales.title": "Sales Analytics",
    "sales.totalOrders": "TOTAL ORDERS",
    "sales.allTime": "All time",
    "sales.pendingOrders": "PENDING ORDERS",
    "sales.needAction": "Need action",
    "sales.totalRevenue": "TOTAL REVENUE",
    "sales.paidInvoices": "Paid invoices",
  },
  ar: {
    brand: "ماي ماناجر",
    "menu.dashboard": "لوحة التحكم",
    "menu.users": "المستخدمون",
    "menu.products": "المنتجات",
    "menu.orders": "الطلبات",
    "menu.clients": "الزبناء",
    "menu.invoices": "الفواتير",
    "menu.logout": "خروج",

    "title.dashboard": "لوحة التحكم",
    "title.users": "المستخدمون",
    "title.products": "المنتجات",
    "title.orders": "الطلبات",
    "title.clients": "الزبناء",
    "title.invoices": "الفواتير",

    "kpi.users": "إجمالي المستخدمين",
    "kpi.products": "إجمالي المنتجات",
    "kpi.orders": "إجمالي الطلبات",
    "kpi.updated": "تم التحديث الآن",

    charts: "الرسوم البيانية",
    "recent.orders": "آخر الطلبات",
    "table.product": "المنتج",
    "table.number": "الرقم",
    "table.payment": "الدفع",
    "table.status": "الحالة",
    "show.all": "عرض الكل",

    "sales.title": "إحصائيات",
    "sales.totalOrders": "إجمالي الطلبات",
    "sales.allTime": "منذ البداية",
    "sales.pendingOrders": "طلبات قيد الانتظار",
    "sales.needAction": "تحتاج معالجة",
    "sales.totalRevenue": "إجمالي المداخيل",
    "sales.paidInvoices": "فواتير مدفوعة",
  },
};

function setLang(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lang;
  localStorage.setItem("lang", lang);
}

/* =================== NAVIGATION =================== */
let sideMenu, menuBtn, closeBtn, themeToggler;

const pages = {};
function showPage(name) {
  Object.values(pages).forEach((p) => p && (p.style.display = "none"));
  if (pages[name]) pages[name].style.display = "block";

  document.querySelectorAll("aside .sidebar a[data-page]").forEach((a) => a.classList.remove("active"));
  document.querySelector(`aside .sidebar a[data-page="${name}"]`)?.classList.add("active");

  if (name === "dashboard") {
    updateKPIs();
    renderRecentOrders();
    refreshSalesAnalytics();
    rebuildCharts();
  }
}

/* =================== MODAL CRUD =================== */
let modal, modalTitle, modalClose, modalForm, modalFields;

function openModal(title, fields, data, onSave) {
  modalTitle.textContent = title;
  modalFields.innerHTML = "";

  fields.forEach((f) => {
    const label = document.createElement("label");
    label.textContent = f.label;

    let input;
    if (f.type === "select") {
      input = document.createElement("select");
      (f.options || []).forEach((opt) => {
        const o = document.createElement("option");
        o.value = opt;
        o.textContent = opt;
        input.appendChild(o);
      });
    } else {
      input = document.createElement("input");
      input.type = f.type || "text";
    }

    input.id = "field_" + f.key;
    input.value = data && data[f.key] !== undefined ? data[f.key] : "";

    modalFields.appendChild(label);
    modalFields.appendChild(input);
  });

  modalForm.onsubmit = (e) => {
    e.preventDefault();
    const out = {};
    fields.forEach((f) => {
      const v = document.getElementById("field_" + f.key).value;
      out[f.key] = f.cast === "number" ? Number(v) : v;
    });
    onSave(out);
    modal.style.display = "none";
    updateKPIs();
    refreshSalesAnalytics();
    rebuildCharts();
  };

  modal.style.display = "flex";
}

function exportCsv(filename, rows, headers) {
  const csv = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? "").replaceAll('"', '""')}"`).join(",")),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function goDetails(entity, item) {
  localStorage.setItem("details_entity", entity);
  localStorage.setItem("details_item", JSON.stringify(item));
  window.location.href = "details.html";
}

/* =================== USERS CRUD =================== */
function usersApply() {
  const q = document.getElementById("usersSearch")?.value.trim().toLowerCase() || "";
  const sort = document.getElementById("usersSort")?.value || "id_asc";

  usersFiltered = users.filter(
    (u) =>
      String(u.id).includes(q) ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q)
  );

  const cmp = (key, dir) => (a, b) => (a[key] > b[key] ? 1 : -1) * (dir === "asc" ? 1 : -1);
  if (sort === "id_asc") usersFiltered.sort(cmp("id", "asc"));
  if (sort === "id_desc") usersFiltered.sort(cmp("id", "desc"));
  if (sort === "name_asc") usersFiltered.sort(cmp("name", "asc"));
  if (sort === "name_desc") usersFiltered.sort(cmp("name", "desc"));
}

function usersRender() {
  usersApply();
  const totalPages = Math.max(1, Math.ceil(usersFiltered.length / pageSize));
  usersPage = Math.min(usersPage, totalPages);

  const start = (usersPage - 1) * pageSize;
  const slice = usersFiltered.slice(start, start + pageSize);

  const tbody = document.querySelector("#usersTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";
  slice.forEach((u) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u.id}</td>
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td>${u.role}</td>
      <td>
        <button class="tool-btn u-details" data-id="${u.id}">Details</button>
        <button class="tool-btn u-edit" data-id="${u.id}">Edit</button>
        <button class="tool-btn u-del" data-id="${u.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("usersPageInfo").textContent = `Page ${usersPage} / ${totalPages}`;
  document.getElementById("usersPrev").disabled = usersPage === 1;
  document.getElementById("usersNext").disabled = usersPage === totalPages;

  lsSet("mm_users", users);
  updateKPIs();
}

/* =================== PRODUCTS CRUD =================== */
function productsApply() {
  const q = document.getElementById("productsSearch")?.value.trim().toLowerCase() || "";
  const sort = document.getElementById("productsSort")?.value || "id_asc";

  productsFiltered = products.filter(
    (p) =>
      String(p.id).includes(q) ||
      p.name.toLowerCase().includes(q) ||
      String(p.price).includes(q) ||
      String(p.stock).includes(q)
  );

  const cmp = (key, dir) => (a, b) => (a[key] > b[key] ? 1 : -1) * (dir === "asc" ? 1 : -1);
  if (sort === "id_asc") productsFiltered.sort(cmp("id", "asc"));
  if (sort === "id_desc") productsFiltered.sort(cmp("id", "desc"));
  if (sort === "name_asc") productsFiltered.sort(cmp("name", "asc"));
  if (sort === "name_desc") productsFiltered.sort(cmp("name", "desc"));
}

function productsRender() {
  productsApply();
  const totalPages = Math.max(1, Math.ceil(productsFiltered.length / pageSize));
  productsPage = Math.min(productsPage, totalPages);

  const start = (productsPage - 1) * pageSize;
  const slice = productsFiltered.slice(start, start + pageSize);

  const tbody = document.querySelector("#productsTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";
  slice.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.price}</td>
      <td>${p.stock}</td>
      <td>
        <button class="tool-btn p-details" data-id="${p.id}">Details</button>
        <button class="tool-btn p-edit" data-id="${p.id}">Edit</button>
        <button class="tool-btn p-del" data-id="${p.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("productsPageInfo").textContent = `Page ${productsPage} / ${totalPages}`;
  document.getElementById("productsPrev").disabled = productsPage === 1;
  document.getElementById("productsNext").disabled = productsPage === totalPages;

  lsSet("mm_products", products);
  updateKPIs();
}

/* =================== ORDERS CRUD =================== */
function ordersApply() {
  const q = document.getElementById("ordersSearch")?.value.trim().toLowerCase() || "";
  const sort = document.getElementById("ordersSort")?.value || "id_asc";

  ordersFiltered = orders.filter(
    (o) =>
      String(o.id).includes(q) ||
      o.product.toLowerCase().includes(q) ||
      o.client.toLowerCase().includes(q) ||
      o.status.toLowerCase().includes(q)
  );

  const cmp = (key, dir) => (a, b) => (a[key] > b[key] ? 1 : -1) * (dir === "asc" ? 1 : -1);
  if (sort === "id_asc") ordersFiltered.sort(cmp("id", "asc"));
  if (sort === "id_desc") ordersFiltered.sort(cmp("id", "desc"));
  if (sort === "status_asc") ordersFiltered.sort(cmp("status", "asc"));
  if (sort === "status_desc") ordersFiltered.sort(cmp("status", "desc"));
}

function ordersRender() {
  ordersApply();
  const totalPages = Math.max(1, Math.ceil(ordersFiltered.length / pageSize));
  ordersPage = Math.min(ordersPage, totalPages);

  const start = (ordersPage - 1) * pageSize;
  const slice = ordersFiltered.slice(start, start + pageSize);

  const tbody = document.querySelector("#ordersTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";
  slice.forEach((o) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${o.id}</td>
      <td>${o.product}</td>
      <td>${o.client}</td>
      <td>${o.status}</td>
      <td>
        <button class="tool-btn o-details" data-id="${o.id}">Details</button>
        <button class="tool-btn o-edit" data-id="${o.id}">Edit</button>
        <button class="tool-btn o-del" data-id="${o.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("ordersPageInfo").textContent = `Page ${ordersPage} / ${totalPages}`;
  document.getElementById("ordersPrev").disabled = ordersPage === 1;
  document.getElementById("ordersNext").disabled = ordersPage === totalPages;

  lsSet("mm_orders", orders);
  updateKPIs();
  renderRecentOrders();
  refreshSalesAnalytics();
}

/* =================== CLIENTS CRUD =================== */
function clientsApply() {
  const q = document.getElementById("clientsSearch")?.value.trim().toLowerCase() || "";
  const sort = document.getElementById("clientsSort")?.value || "id_asc";

  clientsFiltered = clients.filter(
    (c) =>
      String(c.id).includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q)
  );

  const cmp = (key, dir) => (a, b) => (a[key] > b[key] ? 1 : -1) * (dir === "asc" ? 1 : -1);
  if (sort === "id_asc") clientsFiltered.sort(cmp("id", "asc"));
  if (sort === "id_desc") clientsFiltered.sort(cmp("id", "desc"));
  if (sort === "name_asc") clientsFiltered.sort(cmp("name", "asc"));
  if (sort === "name_desc") clientsFiltered.sort(cmp("name", "desc"));
}

function clientsRender() {
  clientsApply();
  const totalPages = Math.max(1, Math.ceil(clientsFiltered.length / pageSize));
  clientsPage = Math.min(clientsPage, totalPages);

  const start = (clientsPage - 1) * pageSize;
  const slice = clientsFiltered.slice(start, start + pageSize);

  const tbody = document.querySelector("#clientsTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";
  slice.forEach((c) => {
    const tr = document.createElement("tr");
    const nbCmd = orders.filter((o) => o.client === c.name).length;

    tr.innerHTML = `
      <td>${c.id}</td>
      <td>${c.name}</td>
      <td>${c.phone}</td>
      <td>${c.city}</td>
      <td>${nbCmd}</td>
      <td><button class="tool-btn c-orders" data-name="${c.name}">Commandes</button></td>
      <td>
        <button class="tool-btn c-details" data-id="${c.id}">Details</button>
        <button class="tool-btn c-edit" data-id="${c.id}">Edit</button>
        <button class="tool-btn c-del" data-id="${c.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("clientsPageInfo").textContent = `Page ${clientsPage} / ${totalPages}`;
  document.getElementById("clientsPrev").disabled = clientsPage === 1;
  document.getElementById("clientsNext").disabled = clientsPage === totalPages;

  lsSet("mm_clients", clients);
  updateKPIs();
}

/* =================== INVOICES CRUD =================== */
function invoicesApply() {
  const q = document.getElementById("invoicesSearch")?.value.trim().toLowerCase() || "";
  const sort = document.getElementById("invoicesSort")?.value || "id_asc";

  invoicesFiltered = invoices.filter(
    (i) =>
      String(i.id).includes(q) ||
      i.client.toLowerCase().includes(q) ||
      String(i.total).includes(q) ||
      i.status.toLowerCase().includes(q)
  );

  const cmp = (key, dir) => (a, b) => (a[key] > b[key] ? 1 : -1) * (dir === "asc" ? 1 : -1);
  if (sort === "id_asc") invoicesFiltered.sort(cmp("id", "asc"));
  if (sort === "id_desc") invoicesFiltered.sort(cmp("id", "desc"));
  if (sort === "status_asc") invoicesFiltered.sort(cmp("status", "asc"));
  if (sort === "status_desc") invoicesFiltered.sort(cmp("status", "desc"));
}

function invoicesRender() {
  invoicesApply();
  const totalPages = Math.max(1, Math.ceil(invoicesFiltered.length / pageSize));
  invoicesPage = Math.min(invoicesPage, totalPages);

  const start = (invoicesPage - 1) * pageSize;
  const slice = invoicesFiltered.slice(start, start + pageSize);

  const tbody = document.querySelector("#invoicesTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";
  slice.forEach((i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i.id}</td>
      <td>${i.client}</td>
      <td>${i.total}</td>
      <td>${i.status}</td>
      <td>
        <button class="tool-btn i-details" data-id="${i.id}">Details</button>
        <button class="tool-btn i-edit" data-id="${i.id}">Edit</button>
        <button class="tool-btn i-del" data-id="${i.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("invoicesPageInfo").textContent = `Page ${invoicesPage} / ${totalPages}`;
  document.getElementById("invoicesPrev").disabled = invoicesPage === 1;
  document.getElementById("invoicesNext").disabled = invoicesPage === totalPages;

  lsSet("mm_invoices", invoices);
  refreshSalesAnalytics();
}

/* =================== KPI + RECENT ORDERS + SALES ANALYTICS =================== */
function updateKPIs() {
  users = lsGet("mm_users", []);
  products = lsGet("mm_products", []);
  orders = lsGet("mm_orders", []);
  clients = lsGet("mm_clients", []);
  invoices = lsGet("mm_invoices", []);

  document.getElementById("kpiUsers") && (document.getElementById("kpiUsers").textContent = users.length);
  document.getElementById("kpiProducts") && (document.getElementById("kpiProducts").textContent = products.length);
  document.getElementById("kpiOrders") && (document.getElementById("kpiOrders").textContent = orders.length);
  document.getElementById("kpiClients") && (document.getElementById("kpiClients").textContent = clients.length);
}

function renderRecentOrders() {
  const body = document.getElementById("recentOrdersBody");
  if (!body) return;

  body.innerHTML = "";
  const last = [...orders].slice(-5).reverse();

  last.forEach((o) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${o.product}</td>
      <td>1</td>
      <td>Due</td>
      <td class="${o.status === "Paid" ? "success" : o.status === "Canceled" ? "danger" : "warning"}">${o.status}</td>
      <td><button class="tool-btn ro-details" data-id="${o.id}">Details</button></td>
    `;
    body.appendChild(tr);
  });
}

function refreshSalesAnalytics() {
  orders = lsGet("mm_orders", []);
  invoices = lsGet("mm_invoices", []);

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => String(o.status).toLowerCase() === "pending").length;
  const totalRevenue = invoices
    .filter(i => String(i.status).toLowerCase() === "paid")
    .reduce((sum, i) => sum + (Number(i.total) || 0), 0);

  document.getElementById("totalOrders") && (document.getElementById("totalOrders").textContent = totalOrders);
  document.getElementById("pendingOrders") && (document.getElementById("pendingOrders").textContent = pendingOrders);
  document.getElementById("totalRevenue") && (document.getElementById("totalRevenue").textContent = totalRevenue + " MAD");
}

/* =================== CHARTS =================== */
function destroyCharts() {
  chartInstances.forEach(ch => {
    try { ch.destroy(); } catch {}
  });
  chartInstances = [];
  chartsCreated = false;
}

function rebuildCharts() {
  const dash = pages.dashboard;
  if (!dash || dash.style.display === "none") return;

  destroyCharts();
  buildCharts();
}

function buildCharts() {
  if (chartsCreated) return;
  chartsCreated = true;

  users = lsGet("mm_users", []);
  products = lsGet("mm_products", []);
  orders = lsGet("mm_orders", []);
  clients = lsGet("mm_clients", []);
  invoices = lsGet("mm_invoices", []);

  if (typeof Chart === "undefined") return;

  const statusCount = (arr, key) => {
    const out = {};
    arr.forEach((x) => (out[x[key]] = (out[x[key]] || 0) + 1));
    return out;
  };

  const oStatus = statusCount(orders, "status");
  const iStatus = statusCount(invoices, "status");

  const c1 = document.getElementById("chart1");
  const c2 = document.getElementById("chart2");
  const c3 = document.getElementById("chart3");
  const c4 = document.getElementById("chart4");
  const c5 = document.getElementById("chart5");
  if (!c1 || !c2 || !c3 || !c4 || !c5) return;

  chartInstances.push(new Chart(c1, {
    type: "bar",
    data: {
      labels: ["Users", "Products", "Orders", "Clients", "Invoices"],
      datasets: [{ label: "Counts", data: [users.length, products.length, orders.length, clients.length, invoices.length] }],
    },
  }));

  chartInstances.push(new Chart(c2, {
    type: "pie",
    data: { labels: Object.keys(oStatus), datasets: [{ label: "Orders", data: Object.values(oStatus) }] },
  }));

  chartInstances.push(new Chart(c3, {
    type: "doughnut",
    data: { labels: Object.keys(iStatus), datasets: [{ label: "Invoices", data: Object.values(iStatus) }] },
  }));

  chartInstances.push(new Chart(c4, {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [{ label: "Revenue (demo)", data: [120, 220, 180, 260, 300, 210, 190] }],
    },
  }));

  chartInstances.push(new Chart(c5, {
    type: "scatter",
    data: { datasets: [{ label: "Sales (demo)", data: [{ x: 1, y: 2 }, { x: 2, y: 4 }, { x: 3, y: 1 }, { x: 4, y: 3 }] }] },
  }));
}

/* =================== CLIENT ORDERS MODAL =================== */
function setupClientOrdersModal() {
  const clientOrdersModal = document.getElementById("clientOrdersModal");
  const clientOrdersTitle = document.getElementById("clientOrdersTitle");
  const clientOrdersBody = document.getElementById("clientOrdersBody");
  const clientOrdersClose = document.getElementById("clientOrdersClose");

  if (!clientOrdersModal || !clientOrdersTitle || !clientOrdersBody) return;

  clientOrdersClose?.addEventListener("click", () => {
    clientOrdersModal.style.display = "none";
  });

  clientOrdersModal.addEventListener("click", (e) => {
    if (e.target === clientOrdersModal) clientOrdersModal.style.display = "none";
  });

  document.addEventListener("click", (e) => {
    if (!e.target.classList.contains("c-orders")) return;

    const name = e.target.dataset.name;
    const list = orders.filter((o) => o.client === name);

    clientOrdersTitle.textContent = `Commandes de ${name}`;

    if (list.length === 0) {
      clientOrdersBody.innerHTML = `<p>Aucune commande pour ce client.</p>`;
    } else {
      clientOrdersBody.innerHTML = `
        <table class="crud-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Produit</th>
              <th>Statut</th>
              <th>Détails</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((o) => `
              <tr>
                <td>${o.id}</td>
                <td>${o.product}</td>
                <td class="${o.status === "Paid" ? "success" : o.status === "Canceled" ? "danger" : "warning"}">${o.status}</td>
                <td><button class="tool-btn o-details" data-id="${o.id}">Details</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    }

    clientOrdersModal.style.display = "flex";
  });
}

/* =================== EVENT BINDINGS + INIT =================== */
document.addEventListener("DOMContentLoaded", () => {
  // Logout
  document.getElementById("logoutBtn")?.addEventListener("click", doLogout);
  document.getElementById("logoutSide")?.addEventListener("click", doLogout);

  // Menu / theme
  sideMenu = document.querySelector("aside");
  menuBtn = document.querySelector("#menu-btn");
  closeBtn = document.querySelector("#close-btn");
  themeToggler = document.querySelector(".theme-toggler");

  menuBtn?.addEventListener("click", () => (sideMenu.style.display = "block"));
  closeBtn?.addEventListener("click", () => (sideMenu.style.display = "none"));

  themeToggler?.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme-variables");
    themeToggler.querySelector("span:nth-child(1)")?.classList.toggle("active");
    themeToggler.querySelector("span:nth-child(2)")?.classList.toggle("active");
  });

  // Pages map
  pages.dashboard = document.getElementById("page-dashboard");
  pages.users = document.getElementById("page-users");
  pages.products = document.getElementById("page-products");
  pages.orders = document.getElementById("page-orders");
  pages.clients = document.getElementById("page-clients");
  pages.invoices = document.getElementById("page-invoices");

  // Sidebar navigation
  document.querySelectorAll("aside .sidebar a[data-page]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      showPage(a.dataset.page);
      if (window.innerWidth <= 768) sideMenu.style.display = "none";
    });
  });

  // Link go
  document.querySelectorAll(".link-go").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const p = link.getAttribute("data-page");
      if (p) showPage(p);
    });
  });

  // Lang
  const langSelect = document.getElementById("langSelect");
  if (langSelect) {
    langSelect.addEventListener("change", (e) => setLang(e.target.value));
    const savedLang = localStorage.getItem("lang") || "fr";
    langSelect.value = savedLang;
    setLang(savedLang);
  }

  // Modal setup
  modal = document.getElementById("modal");
  modalTitle = document.getElementById("modalTitle");
  modalClose = document.getElementById("modalClose");
  modalForm = document.getElementById("modalForm");
  modalFields = document.getElementById("modalFields");

  modalClose?.addEventListener("click", () => (modal.style.display = "none"));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // Load state
  users = lsGet("mm_users", []);
  products = lsGet("mm_products", []);
  clients = lsGet("mm_clients", []);
  orders = lsGet("mm_orders", []);
  invoices = lsGet("mm_invoices", []);

  // Bind Users
  document.getElementById("usersSearch")?.addEventListener("input", () => { usersPage = 1; usersRender(); });
  document.getElementById("usersSort")?.addEventListener("change", () => { usersPage = 1; usersRender(); });
  document.getElementById("usersPrev")?.addEventListener("click", () => { usersPage--; usersRender(); });
  document.getElementById("usersNext")?.addEventListener("click", () => { usersPage++; usersRender(); });
  document.getElementById("usersExportCsv")?.addEventListener("click", () => exportCsv("users.csv", usersFiltered, ["id","name","email","role"]));
  document.getElementById("usersAdd")?.addEventListener("click", () => {
    openModal("Add User", [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "role", label: "Role" },
    ], null, (data) => {
      const nextId = users.length ? Math.max(...users.map((x) => x.id)) + 1 : 1;
      users.push({ id: nextId, ...data });
      lsSet("mm_users", users);
      usersRender();
    });
  });

  // Products
  document.getElementById("productsSearch")?.addEventListener("input", () => { productsPage = 1; productsRender(); });
  document.getElementById("productsSort")?.addEventListener("change", () => { productsPage = 1; productsRender(); });
  document.getElementById("productsPrev")?.addEventListener("click", () => { productsPage--; productsRender(); });
  document.getElementById("productsNext")?.addEventListener("click", () => { productsPage++; productsRender(); });
  document.getElementById("productsExportCsv")?.addEventListener("click", () => exportCsv("products.csv", productsFiltered, ["id","name","price","stock"]));
  document.getElementById("productsAdd")?.addEventListener("click", () => {
    openModal("Add Product", [
      { key: "name", label: "Name" },
      { key: "price", label: "Price", cast: "number", type: "number" },
      { key: "stock", label: "Stock", cast: "number", type: "number" },
    ], null, (data) => {
      const nextId = products.length ? Math.max(...products.map((x) => x.id)) + 1 : 1;
      products.push({ id: nextId, ...data });
      lsSet("mm_products", products);
      productsRender();
    });
  });

  // Orders
  document.getElementById("ordersSearch")?.addEventListener("input", () => { ordersPage = 1; ordersRender(); });
  document.getElementById("ordersSort")?.addEventListener("change", () => { ordersPage = 1; ordersRender(); });
  document.getElementById("ordersPrev")?.addEventListener("click", () => { ordersPage--; ordersRender(); });
  document.getElementById("ordersNext")?.addEventListener("click", () => { ordersPage++; ordersRender(); });
  document.getElementById("ordersExportCsv")?.addEventListener("click", () => exportCsv("orders.csv", ordersFiltered, ["id","product","client","status"]));
  document.getElementById("ordersAdd")?.addEventListener("click", () => {
    openModal("Add Order", [
      { key: "product", label: "Product" },
      { key: "client", label: "Client" },
      { key: "status", label: "Status", type: "select", options: ["Pending","Paid","Canceled"] },
    ], null, (data) => {
      const nextId = orders.length ? Math.max(...orders.map((x) => x.id)) + 1 : 1;
      orders.push({ id: nextId, ...data });
      lsSet("mm_orders", orders);
      ordersRender();
      clientsRender();
    });
  });

  // Clients
  document.getElementById("clientsSearch")?.addEventListener("input", () => { clientsPage = 1; clientsRender(); });
  document.getElementById("clientsSort")?.addEventListener("change", () => { clientsPage = 1; clientsRender(); });
  document.getElementById("clientsPrev")?.addEventListener("click", () => { clientsPage--; clientsRender(); });
  document.getElementById("clientsNext")?.addEventListener("click", () => { clientsPage++; clientsRender(); });
  document.getElementById("clientsExportCsv")?.addEventListener("click", () => exportCsv("clients.csv", clientsFiltered, ["id","name","phone","city"]));
  document.getElementById("clientsAdd")?.addEventListener("click", () => {
    openModal("Add Client", [
      { key: "name", label: "Name" },
      { key: "phone", label: "Phone" },
      { key: "city", label: "City" },
    ], null, (data) => {
      const nextId = clients.length ? Math.max(...clients.map((x) => x.id)) + 1 : 1;
      clients.push({ id: nextId, ...data });
      lsSet("mm_clients", clients);
      clientsRender();
    });
  });

  // Invoices
  document.getElementById("invoicesSearch")?.addEventListener("input", () => { invoicesPage = 1; invoicesRender(); });
  document.getElementById("invoicesSort")?.addEventListener("change", () => { invoicesPage = 1; invoicesRender(); });
  document.getElementById("invoicesPrev")?.addEventListener("click", () => { invoicesPage--; invoicesRender(); });
  document.getElementById("invoicesNext")?.addEventListener("click", () => { invoicesPage++; invoicesRender(); });
  document.getElementById("invoicesExportCsv")?.addEventListener("click", () => exportCsv("invoices.csv", invoicesFiltered, ["id","client","total","status"]));
  document.getElementById("invoicesAdd")?.addEventListener("click", () => {
    openModal("Add Invoice", [
      { key: "client", label: "Client" },
      { key: "total", label: "Total", cast: "number", type: "number" },
      { key: "status", label: "Status", type: "select", options: ["Pending","Paid","Canceled"] },
    ], null, (data) => {
      const nextId = invoices.length ? Math.max(...invoices.map((x) => x.id)) + 1 : 1;
      invoices.push({ id: nextId, ...data });
      lsSet("mm_invoices", invoices);
      invoicesRender();
    });
  });

  // Setup client orders modal
  setupClientOrdersModal();

  // Clicks global
  document.addEventListener("click", (e) => {
    // ✅ FIX: KPI cards click (data-go)
    const goCard = e.target.closest?.("[data-go]");
    if (goCard) {
      showPage(goCard.getAttribute("data-go"));
      return;
    }

    const id = Number(e.target.dataset.id);

    // USERS
    if (e.target.classList.contains("u-del")) {
      if (confirm("Delete this user?")) {
        users = users.filter((u) => u.id !== id);
        lsSet("mm_users", users);
        usersPage = 1;
        usersRender();
      }
    }
    if (e.target.classList.contains("u-edit")) {
      const item = users.find((u) => u.id === id);
      openModal("Edit User", [
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "role", label: "Role" },
      ], item, (data) => {
        users = users.map((u) => (u.id === id ? { ...u, ...data } : u));
        lsSet("mm_users", users);
        usersRender();
      });
    }
    if (e.target.classList.contains("u-details")) {
      const item = users.find((u) => u.id === id);
      goDetails("Users", item);
    }

    // PRODUCTS
    if (e.target.classList.contains("p-del")) {
      if (confirm("Delete this product?")) {
        products = products.filter((p) => p.id !== id);
        lsSet("mm_products", products);
        productsPage = 1;
        productsRender();
      }
    }
    if (e.target.classList.contains("p-edit")) {
      const item = products.find((p) => p.id === id);
      openModal("Edit Product", [
        { key: "name", label: "Name" },
        { key: "price", label: "Price", cast: "number", type: "number" },
        { key: "stock", label: "Stock", cast: "number", type: "number" },
      ], item, (data) => {
        products = products.map((p) => (p.id === id ? { ...p, ...data } : p));
        lsSet("mm_products", products);
        productsRender();
      });
    }
    if (e.target.classList.contains("p-details")) {
      const item = products.find((p) => p.id === id);
      goDetails("Products", item);
    }

    // CLIENTS
    if (e.target.classList.contains("c-del")) {
      if (confirm("Delete this client?")) {
        clients = clients.filter((c) => c.id !== id);
        lsSet("mm_clients", clients);
        clientsPage = 1;
        clientsRender();
      }
    }
    if (e.target.classList.contains("c-edit")) {
      const item = clients.find((c) => c.id === id);
      openModal("Edit Client", [
        { key: "name", label: "Name" },
        { key: "phone", label: "Phone" },
        { key: "city", label: "City" },
      ], item, (data) => {
        clients = clients.map((c) => (c.id === id ? { ...c, ...data } : c));
        lsSet("mm_clients", clients);
        clientsRender();
      });
    }
    if (e.target.classList.contains("c-details")) {
      const item = clients.find((c) => c.id === id);
      goDetails("Clients", item);
    }

    // ORDERS
    if (e.target.classList.contains("o-del")) {
      if (confirm("Delete this order?")) {
        orders = orders.filter((o) => o.id !== id);
        lsSet("mm_orders", orders);
        ordersPage = 1;
        ordersRender();
        clientsRender();
      }
    }
    if (e.target.classList.contains("o-edit")) {
      const item = orders.find((o) => o.id === id);
      openModal("Edit Order", [
        { key: "product", label: "Product" },
        { key: "client", label: "Client" },
        { key: "status", label: "Status", type: "select", options: ["Pending","Paid","Canceled"] },
      ], item, (data) => {
        orders = orders.map((o) => (o.id === id ? { ...o, ...data } : o));
        lsSet("mm_orders", orders);
        ordersRender();
        clientsRender();
      });
    }
    if (e.target.classList.contains("o-details")) {
      const item = orders.find((o) => o.id === id);
      goDetails("Orders", item);
    }

    // INVOICES
    if (e.target.classList.contains("i-del")) {
      if (confirm("Delete this invoice?")) {
        invoices = invoices.filter((i) => i.id !== id);
        lsSet("mm_invoices", invoices);
        invoicesPage = 1;
        invoicesRender();
      }
    }
    if (e.target.classList.contains("i-edit")) {
      const item = invoices.find((i) => i.id === id);
      openModal("Edit Invoice", [
        { key: "client", label: "Client" },
        { key: "total", label: "Total", cast: "number", type: "number" },
        { key: "status", label: "Status", type: "select", options: ["Pending","Paid","Canceled"] },
      ], item, (data) => {
        invoices = invoices.map((i) => (i.id === id ? { ...i, ...data } : i));
        lsSet("mm_invoices", invoices);
        invoicesRender();
      });
    }
    if (e.target.classList.contains("i-details")) {
      const item = invoices.find((i) => i.id === id);
      goDetails("Invoices", item);
    }

    // Recent Orders -> Details
    if (e.target.classList.contains("ro-details")) {
      const oid = Number(e.target.dataset.id);
      const order = orders.find((o) => o.id === oid);
      if (!order) return;
      localStorage.setItem("details_entity", "Orders");
      localStorage.setItem("details_item", JSON.stringify(order));
      window.location.href = "details.html";
    }

    // ✅ Statistiques cliquables (data-stat)
    const statItem = e.target.closest?.(".sales-analytics .item[data-stat]");
    if (statItem) {
      const type = statItem.getAttribute("data-stat");
      if (type === "totalOrders") {
        showPage("orders");
      }
      if (type === "pendingOrders") {
        showPage("orders");
        const input = document.getElementById("ordersSearch");
        if (input) {
          input.value = "pending";
          ordersPage = 1;
          ordersRender();
        }
      }
      if (type === "totalRevenue") {
        showPage("invoices");
        const input = document.getElementById("invoicesSearch");
        if (input) {
          input.value = "paid";
          invoicesPage = 1;
          invoicesRender();
        }
      }
    }
  });

  // First render
  usersRender();
  productsRender();
  clientsRender();
  ordersRender();
  invoicesRender();

  updateKPIs();
  renderRecentOrders();
  refreshSalesAnalytics();

  // Charts
  showPage("dashboard");
  buildCharts();
});






