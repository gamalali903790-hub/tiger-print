/** إعدادات مطبعة تايجر برنت: عدّل الأرقام والأسعار والخدمات من هنا */
const STORE_CONFIG = {
  name: "تايجر برنت",
  address: "الإسماعيلية - شارع الدقهلية من العشريني - بجوار مسجد الرحمة",
  phone: "01206163377",
  cashNumber: "01206163377",
  email: "tigerprint.ismailia@gmail.com",
  currency: "ج.م",
  whatsappNumber: "201206163377",
};

// أسعار المتر المربع
const MATERIALS = [
  { id: "banner", name: "بنر", pricePerSqm: 180, description: "خامة خارجية متينة ومقاومة للشمس والمطر — مناسبة لليافطات والإعلانات." },
  { id: "flex", name: "فليكس", pricePerSqm: 300, description: "مخصص لليافطات المضيئة والواجهات — يمرر الإضاءة بألوان واضحة وجذابة." },
  { id: "vinyl", name: "فينيل", pricePerSqm: 220, description: "ستيكر لاصق بدقة طباعة عالية — مناسب للزجاج والسيارات والديكورات الداخلية." },
  { id: "seethrough", name: "سي ثرو", pricePerSqm: 250, description: "فينيل مثقب للواجهات الزجاجية — يعرض التصميم للخارج ويسمح بالرؤية من الداخل." },
  { id: "canvas", name: "كانفاس", pricePerSqm: 280, description: "خامة قماشية فاخرة للتابلوهات والديكورات الداخلية بدقة ألوان ممتازة." },
  { id: "coated", name: "كوتيد", pricePerSqm: 250, description: "ورق مطبوع بسطح ناعم وألوان واضحة — مناسب للبوسترات." },
  { id: "lamination", name: "لامينيشن شفاف", pricePerSqm: 220, description: "طبقة شفافة لحماية المطبوعات من الخدش والرطوبة." },
  { id: "vinyl+lamination", name: "فينيل + طبقة حماية", pricePerSqm: 300, description: "ستيكر فينيل بطبقة حماية تطوّل عمر الطباعة." },
  { id: "vinyl+lamination+cutter", name: "فينيل + طبقة حماية + تقطيع ليزر", pricePerSqm: 380, description: "ستيكر فينيل بطبقة حماية ومقصوص على شكل التصميم." },
];

// الخدمات: material = رقم الخامة في الحاسبة (لو ليها سعر بالمتر)
const SERVICES = [
  { title: "الدروع والهدايا التكريمية", items: [
    { name: "دروع كريستال", desc: "دروع أنيقة للتكريم والمناسبات الرسمية بالاسم واللوجو." },
    { name: "دروع خشب", desc: "دروع خشبية بطابع كلاسيكي للجهات والمدارس." },
    { name: "أوسكارات", desc: "مجسمات أوسكار لتكريم المتفوقين والمتميزين." },
  ] },
  { title: "ستاندات العرض", items: [
    { name: "رول أب", desc: "ستاند سهل الفرد والنقل للمعارض والمؤتمرات والمحلات." },
  ] },
  { title: "الأعلام", items: [
    { name: "أعلام مكتب", desc: "أعلام صغيرة للمكاتب وقاعات الاجتماعات." },
    { name: "أعلام 3 متر", desc: "أعلام بمقاس 3 متر للواجهات والمناسبات." },
    { name: "أعلام 4 متر", desc: "أعلام بمقاس 4 متر للمساحات الكبيرة." },
    { name: "أعلام ساري", desc: "أعلام للتركيب على الساري أمام المقرات." },
  ] },
  { title: "الطباعة الورقية والتجارية", items: [
    { name: "طباعة شهادات", desc: "شهادات تقدير وتخرج بتصميم وطباعة واضحة." },
    { name: "طباعة ديجتال", desc: "طباعة سريعة للكميات الصغيرة والمتوسطة." },
  ] },
  { title: "الدعاية والإعلان", items: [
    { name: "بنر", desc: "لليافطات والإعلانات الخارجية.", material: "banner" },
    { name: "فليكس", desc: "لليافطات المضيئة والواجهات.", material: "flex" },
    { name: "فينيل", desc: "ستيكر للزجاج والسيارات والديكور.", material: "vinyl" },
    { name: "سلفنة", desc: "طبقة حماية ولمعة للمطبوعات." },
    { name: "كاتر بلوتر", desc: "قص الاستيكر والحروف على الشكل المطلوب." },
    { name: "مشغولات إعلانية أخرى", desc: "عندك فكرة تانية؟ ابعتلنا تفاصيلها." },
  ] },
];

const $ = (id) => document.getElementById(id);
const fmt = (v) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(v);
let currentUnit = "m";
let latestQuote = null;
let toastTimer = null;

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function showToast(message) {
  clearTimeout(toastTimer);
  $("toast").textContent = message;
  $("toast").hidden = false;
  toastTimer = setTimeout(() => { $("toast").hidden = true; }, 2600);
}

function openWhatsApp(message) {
  window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

function printSheet(title, rows) {
  $("printSheet").replaceChildren(
    el("h1", { textContent: STORE_CONFIG.name }),
    el("p", { textContent: `${STORE_CONFIG.address} | ${STORE_CONFIG.phone}` }),
    el("h2", { textContent: title }),
    detailList(rows),
    el("p", { textContent: "عرض مبدئي، والسعر النهائي يتأكد مع المطبعة." })
  );
  if (!rows.some(([k]) => k === "التاريخ")) $("printSheet").append(el("p", { textContent: new Date().toLocaleDateString("ar-EG") }));
  document.body.classList.add("printing");
  window.print();
}
window.addEventListener("afterprint", () => document.body.classList.remove("printing"));

function detailList(rows) {
  return el("dl", {}, ...rows.map(([k, v]) => el("div", {}, el("dt", { textContent: k }), el("dd", { textContent: v }))));
}

/* ---------- الخدمات ---------- */
function scrollToSection(id) {
  $(id).scrollIntoView({ behavior: "smooth" });
}

function renderServices() {
  SERVICES.forEach((group) => {
    const grid = el("div", { className: "grid" });
    const options = el("optgroup", { label: group.title });

    group.items.forEach((item) => {
      options.append(el("option", { value: item.name, textContent: item.name }));

      const actions = el("div", { className: "row" });
      const add = el("button", { type: "button", className: "btn add-btn", textContent: "أضف للطلب" });
      add.addEventListener("click", () => {
        $("orderService").value = item.name;
        scrollToSection("order");
        showToast(`تم اختيار: ${item.name}`);
      });
      const ask = el("button", { type: "button", className: "btn ghost ask-btn", textContent: "استفسار" });
      ask.addEventListener("click", () => openWhatsApp(`السلام عليكم، عايز أستفسر عن: ${item.name}`));
      actions.append(add, ask);

      if (item.material) {
        const calc = el("button", { type: "button", className: "btn ghost calc-btn", textContent: "احسب السعر" });
        calc.addEventListener("click", () => { selectMaterial(item.material); scrollToSection("calculator"); });
        actions.append(calc);
      }
      grid.append(el("article", { className: "card" }, el("h4", { textContent: item.name }), el("p", { textContent: item.desc }), actions));
    });

    $("servicesList").append(el("h3", { textContent: group.title }), grid);
    $("orderService").append(options);
  });
  $("orderService").prepend(el("option", { value: "", textContent: "اختر الخدمة", selected: true }));
}

/* ---------- الحاسبة ---------- */
const selectedMaterial = () => MATERIALS.find((m) => m.id === $("materialSelect").value) || MATERIALS[0];

function updateMaterialMeta() {
  const mat = selectedMaterial();
  $("unitPriceBadge").textContent = `${fmt(mat.pricePerSqm)} ${STORE_CONFIG.currency} / م²`;
  $("materialDescription").textContent = mat.description;
  document.querySelectorAll(".rate-card").forEach((c) => c.classList.toggle("is-selected", c.dataset.id === mat.id));
}

function selectMaterial(id) {
  $("materialSelect").value = id;
  updateMaterialMeta();
  if (latestQuote) calculateQuote();
}

function renderMaterials() {
  MATERIALS.forEach((mat) => {
    $("materialSelect").append(el("option", { value: mat.id, textContent: `${mat.name} — ${mat.pricePerSqm} ${STORE_CONFIG.currency}/م²` }));
    const card = el("button", { type: "button", className: "rate-card" },
      el("strong", { textContent: mat.name }), el("span", { textContent: `${fmt(mat.pricePerSqm)} ${STORE_CONFIG.currency} / م²` }));
    card.dataset.id = mat.id;
    card.addEventListener("click", () => selectMaterial(mat.id));
    $("ratesGrid").append(card);
  });
  updateMaterialMeta();
}

function clearQuote() {
  latestQuote = null;
  $("quoteOutput").hidden = true;
  $("emptyState").hidden = false;
}

function calculateQuote() {
  $("formError").hidden = true;
  const width = Number($("widthInput").value);
  const height = Number($("heightInput").value);
  const qty = Number($("quantityInput").value);

  let error = "";
  if (!(width > 0)) error = "من فضلك أدخل عرضاً صحيحاً أكبر من صفر.";
  else if (!(height > 0)) error = "من فضلك أدخل ارتفاعاً صحيحاً أكبر من صفر.";
  else if (!Number.isInteger(qty) || qty < 1) error = "الكمية لازم تكون عدد صحيح (1 على الأقل).";
  if (error) {
    clearQuote();
    $("formError").textContent = error;
    $("formError").hidden = false;
    return null;
  }

  const factor = currentUnit === "cm" ? 100 : 1;
  const material = selectedMaterial();
  const area = (width / factor) * (height / factor) * qty;
  const ref = latestQuote ? latestQuote.ref : `#TP-${String(Date.now()).slice(-7)}`;
  const unit = currentUnit === "cm" ? "سم" : "م";
  const rows = [
    ["التاريخ", new Intl.DateTimeFormat("ar-EG", { dateStyle: "long" }).format(new Date())],
    ["الخامة", material.name],
    ["سعر المتر", `${fmt(material.pricePerSqm)} ${STORE_CONFIG.currency}`],
    ["المقاس", `${width} × ${height} ${unit}`],
    ["الكمية", String(qty)],
    ["المساحة الإجمالية", `${fmt(area)} م²`],
  ];
  const customer = $("customerName").value.trim();
  const notes = $("orderNotes").value.trim();
  if (customer) rows.push(["العميل", customer]);
  if (notes) rows.push(["ملاحظات", notes]);

  latestQuote = { ref, rows, total: area * material.pricePerSqm };
  $("quoteRef").textContent = ref;
  $("resTotalPrice").textContent = fmt(latestQuote.total);
  $("quoteDetails").replaceChildren(...detailList(rows).children);
  $("emptyState").hidden = true;
  $("quoteOutput").hidden = false;
  return latestQuote;
}

function quoteMessage(q) {
  return [
    `السلام عليكم، أرغب في طلب طباعة من ${STORE_CONFIG.name}`,
    `رقم العرض: ${q.ref}`,
    ...q.rows.map(([k, v]) => `• ${k}: ${v}`),
    `• السعر المبدئي: ${fmt(q.total)} ${STORE_CONFIG.currency}`,
  ].join("\n");
}

function applyUnit(unit) {
  if (unit === currentUnit) return;
  ["widthInput", "heightInput"].forEach((id) => {
    const v = Number($(id).value);
    if (v > 0) $(id).value = Number((unit === "cm" ? v * 100 : v / 100).toFixed(4));
  });
  currentUnit = unit;
  document.querySelectorAll("[data-unit-label]").forEach((n) => { n.textContent = unit === "cm" ? "(سم)" : "(م)"; });
  if (latestQuote) calculateQuote();
}

/* ---------- الطلب السريع ---------- */
function orderRows() {
  if (!$("orderForm").reportValidity()) return null;
  const rows = [
    ["اسم العميل", $("orderName").value.trim()],
    ["الخدمة", $("orderService").value],
    ["المقاس أو الكمية", $("orderSize").value.trim()],
  ];
  const notes = $("orderDetails").value.trim();
  if (notes) rows.push(["ملاحظات", notes]);
  return rows;
}

/* ---------- ربط الأحداث ---------- */
renderServices();
renderMaterials();
$("currentYear").textContent = new Date().getFullYear();

$("navToggle").addEventListener("click", () => {
  const open = $("navLinks").classList.toggle("open");
  $("navToggle").setAttribute("aria-expanded", open);
});
$("navLinks").addEventListener("click", (e) => {
  if (e.target.tagName !== "A") return;
  $("navLinks").classList.remove("open");
  $("navToggle").setAttribute("aria-expanded", "false");
});

$("quoteForm").addEventListener("submit", (e) => { e.preventDefault(); latestQuote = null; calculateQuote(); });
// أي تعديل في البيانات يحدّث العرض فوراً، عشان ما يتبعتش سعر قديم
$("quoteForm").addEventListener("input", (e) => {
  if (e.target.name !== "unit" && latestQuote) calculateQuote();
});
$("materialSelect").addEventListener("change", () => selectMaterial($("materialSelect").value));
document.querySelectorAll('input[name="unit"]').forEach((r) => r.addEventListener("change", () => applyUnit(r.value)));
[["qtyMinus", -1], ["qtyPlus", 1]].forEach(([id, step]) => $(id).addEventListener("click", () => {
  $("quantityInput").value = Math.max(1, (parseInt($("quantityInput").value, 10) || 1) + step);
  if (latestQuote) calculateQuote();
}));
$("resetBtn").addEventListener("click", () => {
  ["widthInput", "heightInput", "customerName", "orderNotes"].forEach((id) => { $(id).value = ""; });
  $("quantityInput").value = "1";
  $("formError").hidden = true;
  clearQuote();
});

$("whatsappBtn").addEventListener("click", () => { const q = calculateQuote(); if (q) openWhatsApp(quoteMessage(q)); });
$("pdfBtn").addEventListener("click", () => {
  const q = calculateQuote();
  if (q) printSheet(`عرض سعر ${q.ref}`, [...q.rows, ["السعر المبدئي", `${fmt(q.total)} ${STORE_CONFIG.currency}`]]);
});
$("copyBtn").addEventListener("click", async () => {
  const q = calculateQuote();
  if (!q) return;
  try { await navigator.clipboard.writeText(quoteMessage(q)); showToast("تم نسخ التفاصيل"); }
  catch { showToast("تعذّر النسخ من المتصفح"); }
});
$("copyCashBtn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(STORE_CONFIG.cashNumber); showToast("تم نسخ رقم الكاش"); }
  catch { showToast(`رقم الكاش: ${STORE_CONFIG.cashNumber}`); }
});

$("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const rows = orderRows();
  if (rows) openWhatsApp([`السلام عليكم، طلب جديد من موقع ${STORE_CONFIG.name}`, ...rows.map(([k, v]) => `• ${k}: ${v}`)].join("\n"));
});
$("orderPdfBtn").addEventListener("click", () => {
  const rows = orderRows();
  if (rows) printSheet("طلب عرض سعر مبدئي", [...rows, ["السعر", "يتحدد مع المطبعة"]]);
});