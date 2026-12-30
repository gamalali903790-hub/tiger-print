<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>تايجر برنت | مطبعة ودعاية وإعلان بالإسماعيلية</title>
  <meta name="description" content="دروع وهدايا تكريمية، رول أب، أعلام، طباعة شهادات وديجتال، ودعاية وإعلان بالإسماعيلية.">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&display=swap" rel="stylesheet">
  <style>
/* الألوان: غيّر القيم دي بألوان موقعك الحالي */
:root {
  --primary: #f57c00;
  --dark: #171717;
  --bg: #faf8f5;
  --card: #fff;
  --text: #222;
  --muted: #666;
  --border: #e6e0d8;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
[hidden] { display: none !important; }
html { scroll-behavior: smooth; scroll-padding-top: 72px; }
body { font-family: Cairo, Tahoma, sans-serif; background: var(--bg); color: var(--text); line-height: 1.7; }
.container { width: min(1080px, 100% - 32px); margin-inline: auto; }
.narrow { max-width: 620px; }
a { color: inherit; }

.navbar { position: sticky; top: 0; z-index: 10; background: var(--dark); color: #fff; }
.nav-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; min-height: 64px; }
.logo { font-size: 1.35rem; font-weight: 800; text-decoration: none; }
.logo span { color: var(--primary); }
.nav-links { display: flex; gap: 20px; }
.nav-links a { text-decoration: none; padding: 8px 0; }
.nav-links a:hover { color: var(--primary); }
.nav-toggle { display: none; background: none; border: 0; color: #fff; font-size: 1.6rem; min-width: 44px; min-height: 44px; }

.hero { background: var(--dark); color: #fff; text-align: center; padding: 56px 0; border-bottom: 5px solid var(--primary); }
.hero h1 { font-size: clamp(1.8rem, 6vw, 2.8rem); }
.hero p { margin: 8px 0 20px; }
.section { padding: 48px 0; }
.alt { background: #f1ede6; }
h2 { margin-bottom: 16px; font-size: 1.6rem; }
h3 { margin: 28px 0 12px; }

.grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); }
.card, .panel { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 18px; }
.card { display: flex; flex-direction: column; gap: 8px; border-top: 4px solid var(--primary); }
.card h4 { font-size: 1.1rem; }
.card p { color: var(--muted); flex: 1; }
.columns { display: grid; gap: 16px; grid-template-columns: 1fr 1fr; align-items: start; }

label { display: block; font-weight: 600; margin-bottom: 10px; }
input, select, textarea { display: block; width: 100%; font: inherit; padding: 10px; border: 1px solid var(--border); border-radius: 8px; background: #fff; color: var(--text); }
.inline { display: flex; align-items: center; gap: 6px; }
.inline input { width: auto; }
fieldset { border: 0; margin-bottom: 8px; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: end; }
.two > label { min-width: 0; }
.qty { display: flex; gap: 8px; margin-bottom: 10px; }
.qty button { width: 48px; flex: none; font-size: 1.3rem; border: 1px solid var(--border); border-radius: 8px; background: #fff; color: var(--text); }
.qty input { text-align: center; min-width: 0; }

.row { display: flex; flex-wrap: wrap; gap: 8px; }
.center { justify-content: center; }
.btn { display: inline-block; font: inherit; font-weight: 600; cursor: pointer; text-decoration: none; padding: 9px 16px; border-radius: 8px; border: 2px solid var(--primary); background: var(--primary); color: var(--dark); }
.btn.ghost { background: transparent; color: inherit; }
.btn.wa { background: #25d366; border-color: #25d366; }
.hint { color: var(--muted); }
.hero .hint, .footer .hint { color: #bbb; }
.error { color: #b00020; margin-bottom: 8px; }
.total { font-size: 2.2rem; font-weight: 800; }
dl > div { display: flex; justify-content: space-between; gap: 12px; border-bottom: 1px dashed var(--border); padding: 4px 0; }
dd { text-align: end; overflow-wrap: anywhere; }
dl { margin-bottom: 14px; }
.rates { display: grid; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
.rate-card { font: inherit; color: var(--text); cursor: pointer; background: #fff; border: 2px solid var(--border); border-radius: 10px; padding: 10px; }
.rate-card strong { display: block; }
.rate-card.is-selected { border-color: var(--primary); }

.footer { background: var(--dark); color: #fff; text-align: center; padding: 32px 0; }
.toast { position: fixed; bottom: 20px; inset-inline: 16px; margin: auto; width: fit-content; max-width: 90%; background: var(--dark); color: #fff; padding: 10px 18px; border-radius: 8px; z-index: 20; }
#printSheet { display: none; }

@media (max-width: 760px) {
  .nav-toggle { display: block; }
  .nav-links { display: none; width: 100%; flex-direction: column; gap: 0; padding-bottom: 10px; }
  .nav-links.open { display: flex; }
  .columns { grid-template-columns: 1fr; }
}
@media print {
  body.printing > *:not(#printSheet) { display: none !important; }
  body.printing { background: #fff; }
  body.printing #printSheet { display: block; padding: 24px; }
}
</style>
</head>
<body>
  <header class="navbar">
    <div class="container nav-inner">
      <a class="logo" href="#home">تايجر <span>برنت</span></a>
      <button type="button" class="nav-toggle" id="navToggle" aria-label="القائمة" aria-expanded="false" aria-controls="navLinks">☰</button>
      <nav id="navLinks" class="nav-links">
        <a href="#home">الرئيسية</a>
        <a href="#services">الخدمات</a>
        <a href="#calculator">حاسبة الأسعار</a>
        <a href="#order">طلب سريع</a>
        <a href="#contact">تواصل معنا</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="container">
        <h1>مطبعة تايجر برنت</h1>
        <p>تايجر برنت.. نهتم بكل التفاصيل لإظهار علامتك التجارية بشكل يليق بك!</p>
        <div class="row center">
          <a class="btn" href="#services">شوف خدماتنا</a>
          <a class="btn ghost" href="#calculator">احسب السعر</a>
        </div>
      </div>
    </section>

    <section class="section" id="services">
      <div class="container">
        <h2>خدماتنا</h2>
        <div id="servicesList"></div>
      </div>
    </section>

    <section class="section alt" id="calculator">
      <div class="container">
        <h2>حاسبة الأسعار وعرض السعر</h2>
        <p class="hint">للخامات اللي بتتحسب بالمتر المربع. السعر مبدئي.</p>
        <div class="columns">
          <form id="quoteForm" class="panel" novalidate>
            <label>الخامة <select id="materialSelect"></select></label>
            <p><strong id="unitPriceBadge"></strong></p>
            <p class="hint" id="materialDescription"></p>
            <fieldset class="row">
              <legend>وحدة القياس</legend>
              <label class="inline"><input type="radio" name="unit" value="m" checked> متر</label>
              <label class="inline"><input type="radio" name="unit" value="cm"> سنتيمتر</label>
            </fieldset>
            <div class="two">
              <label>العرض <span data-unit-label>(م)</span><input id="widthInput" type="number" min="0" step="any" inputmode="decimal"></label>
              <label>الارتفاع <span data-unit-label>(م)</span><input id="heightInput" type="number" min="0" step="any" inputmode="decimal"></label>
            </div>
            <label for="quantityInput">الكمية</label>
            <div class="qty">
              <button type="button" id="qtyMinus" aria-label="تقليل">−</button>
              <input id="quantityInput" type="number" min="1" step="1" value="1" inputmode="numeric">
              <button type="button" id="qtyPlus" aria-label="زيادة">+</button>
            </div>
            <label>اسم العميل (اختياري)<input id="customerName" autocomplete="name"></label>
            <label>ملاحظات<textarea id="orderNotes" rows="2"></textarea></label>
            <p class="error" id="formError" role="alert" hidden></p>
            <div class="row">
              <button type="submit" class="btn">احسب السعر</button>
              <button type="button" class="btn ghost" id="resetBtn">مسح</button>
            </div>
          </form>

          <div class="panel" id="resultPanel">
            <p class="hint" id="emptyState">اكتب المقاس واضغط «احسب السعر».</p>
            <div id="quoteOutput" hidden>
              <p class="hint">عرض سعر <span id="quoteRef" dir="ltr"></span></p>
              <p class="total"><span id="resTotalPrice"></span> ج.م</p>
              <dl id="quoteDetails"></dl>
              <div class="row">
                <button type="button" class="btn wa" id="whatsappBtn">إرسال واتساب</button>
                <button type="button" class="btn" id="pdfBtn">طباعة / PDF</button>
                <button type="button" class="btn ghost" id="copyBtn">نسخ التفاصيل</button>
              </div>
            </div>
          </div>
        </div>
        <h3>أسعار المتر المربع</h3>
        <div class="rates" id="ratesGrid"></div>
      </div>
    </section>

    <section class="section" id="order">
      <div class="container narrow">
        <h2>طلب سريع</h2>
        <form id="orderForm" class="panel">
          <label>اسم العميل<input id="orderName" required autocomplete="name"></label>
          <label>الخدمة<select id="orderService" required></select></label>
          <label>المقاس أو الكمية<input id="orderSize" required placeholder="مثال: 10 دروع، أو 2×3 متر"></label>
          <label>ملاحظات<textarea id="orderDetails" rows="3"></textarea></label>
          <div class="row">
            <button type="submit" class="btn wa">إرسال على واتساب</button>
            <button type="button" class="btn" id="orderPdfBtn">طباعة / PDF</button>
          </div>
        </form>
      </div>
    </section>
  </main>

  <footer class="footer" id="contact">
    <div class="container">
      <p class="logo">تايجر <span>برنت</span></p>
      <p>تايجر برنت - شارع الدقهلية من العشرين، الإسماعيلية (بجوار مسجد الرحمة)</p>
      <p>موبايل وواتساب: <a href="tel:01206163377" dir="ltr">01206163377</a></p>
      <p>البريد: <a href="mailto:tigerprint.ismailia@gmail.com">tigerprint.ismailia@gmail.com</a></p>
      <button type="button" class="btn ghost" id="copyCashBtn">نسخ رقم تحويل الكاش</button>
      <p class="hint">© <span id="currentYear"></span> تايجر برنت</p>
    </div>
  </footer>

  <div id="printSheet"></div>
  <div class="toast" id="toast" role="status" hidden></div>
  <script>
/** إعدادات مطبعة تايجر برنت: عدّل الأرقام والأسعار والخدمات من هنا */
const STORE_CONFIG = {
  name: "تايجر برنت",
  address: "الإسماعيلية - شارع الدقهلية من العشرين - بجوار مسجد الرحمة",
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
</script>
</body>
</html>