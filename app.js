/**
 * إعدادات مطبعة تايجر برنت (Tiger Print)
 * ---------------------------------------------------------
 * لتعديل رقم الواتساب أو أسعار المتر المربع، عدّل القيم أدناه فقط.
 */
const STORE_CONFIG = {
  name: "تايجر برنت",
  address: "الإسماعيلية - شارع الدقهلية من العشرين - بجوار مسجد الرحمة",
  phone: "01206163377",
  cashNumber: "01206163377",
  email: "tigerprint.ismailia@gmail.com",
  tagline: "تايجر برنت.. نهتم بكل التفاصيل لإظهار علامتك التجارية بشكل يليق بك!",
  currency: "ج.م",
  // رقم واتساب المطبعة بصيغة دولية بدون + أو مسافات
  whatsappNumber: "201206163377",
};

// قائمة الخامات وأسعارها الافتراضية لكل متر مربع (بالجنيه المصري)
const MATERIALS = [
  {
    id: "banner",
    name: "بنر",
    pricePerSqm: 180,
    description: "خامة خارجية متينة ومقاومة للشمس والمطر — مناسبة لليافطات والإعلانات.",
  },
  {
    id: "flex",
    name: "فليكس",
    pricePerSqm: 300,
    description: "مخصص لليافطات المضيئة والواجهات — يمرر الإضاءة بألوان واضحة وجذابة.",
  },
  {
    id: "vinyl",
    name: "فينيل",
    pricePerSqm: 220,
    description: "ستيكر لاصق بدقة طباعة عالية — مناسب للزجاج والسيارات والديكورات الداخلية.",
  },
  {
    id: "seethrough",
    name: "سي ثرو",
    pricePerSqm: 250,
    description: "فينيل مثقب للواجهات الزجاجية — يعرض التصميم للخارج ويسمح بالرؤية من الداخل.",
  },
  {
    id: "canvas",
    name: "كانفاس",
    pricePerSqm: 280,
    description: "خامة قماشية فاخرة للتابلوهات والديكورات الداخلية بدقة ألوان ممتازة.",
  },
  {
    id: "coated",
    name: "كوتيد",
    pricePerSqm: 250,
  },
{
    id: "lamination",
    name: "لامينيشن شفاف",
    pricePerSqm: 220,
    description: "ستيكر لاصق بدقة طباعة عالية — مناسب للزجاج والسيارات والديكورات الداخلية.",
  },
{
    id: "vinyl+lamination",
    name: "فينيل + طبقة حماية",
    pricePerSqm: 300,
    description: "ستيكر لاصق بدقة طباعة عالية — مناسب للزجاج والسيارات والديكورات الداخلية.",
  },
{
    id: "vinyl+lamination+cutter",
    name: "فينيل + طبقة حماية + تقطيع ليزر",
    pricePerSqm: 380,
    description: "ستيكر لاصق بدقة طباعة عالية — مناسب للزجاج والسيارات والديكورات الداخلية.",
  },
];

// ============================================================
// عناصر الصفحة
// ============================================================
const elements = {
  form: document.getElementById("quoteForm"),
  materialSelect: document.getElementById("materialSelect"),
  unitPriceBadge: document.getElementById("unitPriceBadge"),
  materialDescription: document.getElementById("materialDescription"),
  unitRadios: document.querySelectorAll('input[name="unit"]'),
  widthInput: document.getElementById("widthInput"),
  heightInput: document.getElementById("heightInput"),
  quantityInput: document.getElementById("quantityInput"),
  qtyMinus: document.getElementById("qtyMinus"),
  qtyPlus: document.getElementById("qtyPlus"),
  customerName: document.getElementById("customerName"),
  orderNotes: document.getElementById("orderNotes"),
  formError: document.getElementById("formError"),
  calculateBtn: document.getElementById("calculateBtn"),
  resetBtn: document.getElementById("resetBtn"),

  resultPanel: document.getElementById("resultPanel"),
  emptyState: document.getElementById("emptyState"),
  quoteOutput: document.getElementById("quoteOutput"),
  quoteRef: document.getElementById("quoteRef"),
  printQuoteRef: document.getElementById("printQuoteRef"),
  resMaterialName: document.getElementById("resMaterialName"),
  resTotalArea: document.getElementById("resTotalArea"),
  resTotalPrice: document.getElementById("resTotalPrice"),
  resUnitPrice: document.getElementById("resUnitPrice"),
  resDimensions: document.getElementById("resDimensions"),
  resSingleArea: document.getElementById("resSingleArea"),
  resQuantity: document.getElementById("resQuantity"),
  resDate: document.getElementById("resDate"),
  resCustomerRow: document.getElementById("resCustomerRow"),
  resCustomerName: document.getElementById("resCustomerName"),
  resNotesRow: document.getElementById("resNotesRow"),
  resOrderNotes: document.getElementById("resOrderNotes"),

  previewBox: document.getElementById("previewBox"),
  previewCenterText: document.getElementById("previewCenterText"),
  previewWidthLabel: document.getElementById("previewWidthLabel"),
  previewHeightLabel: document.getElementById("previewHeightLabel"),

  pdfBtn: document.getElementById("pdfBtn"),
  whatsappBtn: document.getElementById("whatsappBtn"),
  copyBtn: document.getElementById("copyBtn"),
  copyBtnText: document.getElementById("copyBtnText"),

  ratesGrid: document.getElementById("ratesGrid"),
  currentYear: document.getElementById("currentYear"),
  toast: document.getElementById("toast"),
};

let currentUnit = "m";
let latestQuote = null;
let toastTimer = null;

// ============================================================
// أدوات مساعدة للتنسيق
// ============================================================
function formatNumber(value, maxDecimals = 2) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

function formatArea(value) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatPrice(value) {
  const hasDecimals = Math.abs(value - Math.round(value)) > 0.001;
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatArabicDate(date) {
  return new Intl.DateTimeFormat("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function generateQuoteRef() {
  const now = new Date();
  const suffix = String(now.getHours()).padStart(2, "0") +
    String(now.getMinutes()).padStart(2, "0") +
    String(now.getSeconds()).padStart(2, "0");
  const rand = Math.floor(10 + Math.random() * 89);
  return `#TP-${now.getFullYear().toString().slice(-2)}${suffix.slice(-3)}${rand}`;
}

function getSelectedMaterial() {
  return MATERIALS.find((m) => m.id === elements.materialSelect.value) || MATERIALS[0];
}

function showError(message) {
  elements.formError.textContent = message;
  elements.formError.hidden = false;
}

function clearError() {
  elements.formError.textContent = "";
  elements.formError.hidden = true;
}

function showToast(message) {
  if (toastTimer) clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.hidden = false;
  toastTimer = setTimeout(() => {
    elements.toast.hidden = true;
  }, 2600);
}

// ============================================================
// تهيئة القائمة المنسدلة وبطاقات الأسعار
// ============================================================
function populateMaterials() {
  elements.materialSelect.innerHTML = "";
  elements.ratesGrid.innerHTML = "";

  MATERIALS.forEach((mat) => {
    const opt = document.createElement("option");
    opt.value = mat.id;
    opt.textContent = `${mat.name} — ${mat.pricePerSqm} ${STORE_CONFIG.currency}/م²`;
    elements.materialSelect.appendChild(opt);

    const card = document.createElement("button");
    card.type = "button";
    card.className = "rate-card";
    card.dataset.materialId = mat.id;
    card.innerHTML = `
      <span class="rate-card-name">${mat.name}</span>
      <span class="rate-card-price">${formatPrice(mat.pricePerSqm)} <span>${STORE_CONFIG.currency} / م²</span></span>
    `;
    card.addEventListener("click", () => {
      elements.materialSelect.value = mat.id;
      updateMaterialMeta();
      if (latestQuote) calculateQuote({ silentScroll: true });
      elements.materialSelect.focus({ preventScroll: true });
    });
    elements.ratesGrid.appendChild(card);
  });

  updateMaterialMeta();
}

function updateMaterialMeta() {
  const mat = getSelectedMaterial();
  elements.unitPriceBadge.textContent = `${formatPrice(mat.pricePerSqm)} ${STORE_CONFIG.currency} / م²`;
  elements.materialDescription.textContent = mat.description;

  document.querySelectorAll(".rate-card").forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.materialId === mat.id);
  });
}

// ============================================================
// تبديل وحدة القياس (متر / سنتيمتر) مع تحويل القيم المدخلة
// ============================================================
function applyUnit(newUnit) {
  if (newUnit === currentUnit) return;

  const widthVal = parseFloat(elements.widthInput.value);
  const heightVal = parseFloat(elements.heightInput.value);

  if (newUnit === "cm") {
    if (!Number.isNaN(widthVal) && widthVal > 0) {
      elements.widthInput.value = Number((widthVal * 100).toFixed(1));
    }
    if (!Number.isNaN(heightVal) && heightVal > 0) {
      elements.heightInput.value = Number((heightVal * 100).toFixed(1));
    }
    elements.widthInput.placeholder = "مثال: 200";
    elements.heightInput.placeholder = "مثال: 300";
    elements.widthInput.step = "1";
    elements.heightInput.step = "1";
  } else {
    if (!Number.isNaN(widthVal) && widthVal > 0) {
      elements.widthInput.value = Number((widthVal / 100).toFixed(2));
    }
    if (!Number.isNaN(heightVal) && heightVal > 0) {
      elements.heightInput.value = Number((heightVal / 100).toFixed(2));
    }
    elements.widthInput.placeholder = "مثال: 2";
    elements.heightInput.placeholder = "مثال: 3";
    elements.widthInput.step = "0.1";
    elements.heightInput.step = "0.1";
  }

  currentUnit = newUnit;
  const labelText = newUnit === "cm" ? "(سم)" : "(م)";
  const shortText = newUnit === "cm" ? "سم" : "م";

  document.querySelectorAll("[data-unit-label]").forEach((el) => {
    el.textContent = labelText;
  });
  document.querySelectorAll("[data-unit-short]").forEach((el) => {
    el.textContent = shortText;
  });

  if (latestQuote) {
    calculateQuote({ silentScroll: true, keepRef: true });
  }
}

// ============================================================
// رسم معاينة تناسب العرض × الارتفاع
// ============================================================
function updateDimensionPreview(widthMeters, heightMeters, displayW, displayH, unitLabel, singleArea) {
  const maxWidth = 190;
  const maxHeight = 112;
  const ratio = widthMeters / heightMeters;

  let boxW;
  let boxH;
  if (ratio >= maxWidth / maxHeight) {
    boxW = maxWidth;
    boxH = Math.max(44, maxWidth / ratio);
  } else {
    boxH = maxHeight;
    boxW = Math.max(66, maxHeight * ratio);
  }

  elements.previewBox.style.width = `${Math.round(boxW)}px`;
  elements.previewBox.style.height = `${Math.round(boxH)}px`;
  elements.previewCenterText.textContent = `${formatArea(singleArea)} م²`;
  elements.previewWidthLabel.textContent = `${formatNumber(displayW)} ${unitLabel}`;
  elements.previewHeightLabel.textContent = `${formatNumber(displayH)} ${unitLabel}`;
}

// ============================================================
// حساب السعر وعرض النتيجة
// ============================================================
function calculateQuote(options = {}) {
  const { silentScroll = false, keepRef = false } = options;
  clearError();

  const material = getSelectedMaterial();
  const rawWidth = parseFloat(elements.widthInput.value);
  const rawHeight = parseFloat(elements.heightInput.value);
  const rawQty = parseInt(elements.quantityInput.value, 10);

  if (Number.isNaN(rawWidth) || rawWidth <= 0) {
    showError("من فضلك أدخل عرضاً صحيحاً أكبر من صفر.");
    elements.widthInput.focus();
    return null;
  }

  if (Number.isNaN(rawHeight) || rawHeight <= 0) {
    showError("من فضلك أدخل ارتفاعاً صحيحاً أكبر من صفر.");
    elements.heightInput.focus();
    return null;
  }

  if (Number.isNaN(rawQty) || rawQty < 1) {
    showError("من فضلك أدخل كمية صحيحة (قطعة واحدة على الأقل).");
    elements.quantityInput.focus();
    return null;
  }

  const widthMeters = currentUnit === "cm" ? rawWidth / 100 : rawWidth;
  const heightMeters = currentUnit === "cm" ? rawHeight / 100 : rawHeight;
  const singleArea = widthMeters * heightMeters;
  const totalArea = singleArea * rawQty;
  const totalPrice = totalArea * material.pricePerSqm;
  const unitLabel = currentUnit === "cm" ? "سم" : "م";
  const quoteRef = keepRef && latestQuote ? latestQuote.ref : generateQuoteRef();
  const dateText = formatArabicDate(new Date());
  const customer = elements.customerName.value.trim();
  const notes = elements.orderNotes.value.trim();

  latestQuote = {
    ref: quoteRef,
    dateText,
    material,
    unit: currentUnit,
    unitLabel,
    rawWidth,
    rawHeight,
    widthMeters,
    heightMeters,
    singleArea,
    quantity: rawQty,
    totalArea,
    totalPrice,
    customer,
    notes,
  };

  renderQuote(latestQuote);

  // تمرير ناعم لنتيجة العرض على شاشات الموبايل
  if (!silentScroll && window.innerWidth < 900) {
    elements.resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return latestQuote;
}

function renderQuote(q) {
  elements.emptyState.hidden = true;
  elements.quoteOutput.hidden = false;

  // إعادة تشغيل أنيميشن الظهور بسلاسة
  elements.quoteOutput.classList.remove("is-fresh");
  void elements.quoteOutput.offsetWidth;
  elements.quoteOutput.classList.add("is-fresh");

  elements.quoteRef.textContent = q.ref;
  elements.printQuoteRef.textContent = `${q.ref} • ${q.dateText}`;
  elements.resMaterialName.textContent = q.material.name;
  elements.resTotalArea.textContent = formatArea(q.totalArea);
  elements.resTotalPrice.textContent = formatPrice(q.totalPrice);
  elements.resUnitPrice.textContent = `${formatPrice(q.material.pricePerSqm)} ${STORE_CONFIG.currency} / م²`;

  const dimText =
    q.unit === "cm"
      ? `${formatNumber(q.rawWidth)} × ${formatNumber(q.rawHeight)} سم (${formatNumber(q.widthMeters)} × ${formatNumber(q.heightMeters)} م)`
      : `${formatNumber(q.widthMeters)} × ${formatNumber(q.heightMeters)} م`;
  elements.resDimensions.textContent = dimText;

  elements.resSingleArea.textContent = `${formatArea(q.singleArea)} م²`;
  elements.resQuantity.textContent =
    q.quantity === 1 ? "قطعة واحدة" : q.quantity === 2 ? "قطعتان" : `${q.quantity} قطع`;
  elements.resDate.textContent = q.dateText;

  if (q.customer) {
    elements.resCustomerRow.hidden = false;
    elements.resCustomerName.textContent = q.customer;
  } else {
    elements.resCustomerRow.hidden = true;
  }

  if (q.notes) {
    elements.resNotesRow.hidden = false;
    elements.resOrderNotes.textContent = q.notes;
  } else {
    elements.resNotesRow.hidden = true;
  }

  updateDimensionPreview(
    q.widthMeters,
    q.heightMeters,
    q.rawWidth,
    q.rawHeight,
    q.unitLabel,
    q.singleArea
  );
}

// ============================================================
// نص الرسالة لواتساب والنسخ
// ============================================================
function buildOrderMessage(q) {
  const lines = [
    `السلام عليكم، أرغب في طلب طباعة من *${STORE_CONFIG.name}*`,
    `رقم العرض: ${q.ref}`,
    `التاريخ: ${q.dateText}`,
    "------------------------",
    `• الخامة: ${q.material.name}`,
    `• سعر المتر: ${formatPrice(q.material.pricePerSqm)} ${STORE_CONFIG.currency}`,
    `• المقاس: ${formatNumber(q.rawWidth)} ${q.unitLabel} × ${formatNumber(q.rawHeight)} ${q.unitLabel}`,
    `• مساحة القطعة: ${formatArea(q.singleArea)} م²`,
    `• الكمية: ${q.quantity}`,
    `• الإجمالي بالمتر المربع: ${formatArea(q.totalArea)} م²`,
    `*• السعر النهائي المبدئي: ${formatPrice(q.totalPrice)} ${STORE_CONFIG.currency}*`,
  ];

  if (q.customer) {
    lines.push(`• اسم العميل: ${q.customer}`);
  }
  if (q.notes) {
    lines.push(`• ملاحظات: ${q.notes}`);
  }

  lines.push("------------------------");
  lines.push(`العنوان: ${STORE_CONFIG.address}`);
  lines.push(`موبايل وواتساب: ${STORE_CONFIG.phone}`);
  lines.push(`لتحويل الكاش: ${STORE_CONFIG.cashNumber}`);
  lines.push(`البريد الإلكتروني: ${STORE_CONFIG.email}`);

  return lines.join("\n");
}

// ============================================================
// ربط الأحداث
// ============================================================
elements.form.addEventListener("submit", (e) => {
  e.preventDefault();
  calculateQuote();
});

elements.materialSelect.addEventListener("change", () => {
  updateMaterialMeta();
  if (latestQuote) {
    calculateQuote({ silentScroll: true, keepRef: true });
  }
});

elements.unitRadios.forEach((radio) => {
  radio.addEventListener("change", (e) => {
    if (e.target.checked) applyUnit(e.target.value);
  });
});

elements.qtyMinus.addEventListener("click", () => {
  const current = parseInt(elements.quantityInput.value, 10) || 1;
  elements.quantityInput.value = Math.max(1, current - 1);
  if (latestQuote) calculateQuote({ silentScroll: true, keepRef: true });
});

elements.qtyPlus.addEventListener("click", () => {
  const current = parseInt(elements.quantityInput.value, 10) || 0;
  elements.quantityInput.value = Math.max(1, current + 1);
  if (latestQuote) calculateQuote({ silentScroll: true, keepRef: true });
});

elements.resetBtn.addEventListener("click", () => {
  elements.widthInput.value = "";
  elements.heightInput.value = "";
  elements.quantityInput.value = "1";
  elements.customerName.value = "";
  elements.orderNotes.value = "";
  clearError();
  latestQuote = null;
  elements.quoteOutput.hidden = true;
  elements.emptyState.hidden = false;
  elements.widthInput.focus();
});

elements.pdfBtn.addEventListener("click", () => {
  const q = latestQuote || calculateQuote({ silentScroll: true });
  if (!q) return;
  window.print();
});

elements.whatsappBtn.addEventListener("click", () => {
  const q = latestQuote || calculateQuote({ silentScroll: true });
  if (!q) return;
  const message = buildOrderMessage(q);
  const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
});

elements.copyBtn.addEventListener("click", async () => {
  const q = latestQuote || calculateQuote({ silentScroll: true });
  if (!q) return;
  const plainMessage = buildOrderMessage(q).replace(/\*/g, "");

  try {
    await navigator.clipboard.writeText(plainMessage);
    elements.copyBtnText.textContent = "تم نسخ التفاصيل ✓";
    showToast("تم نسخ تفاصيل عرض السعر بنجاح");
    setTimeout(() => {
      elements.copyBtnText.textContent = "نسخ تفاصيل العرض";
    }, 2200);
  } catch {
    showToast("تعذّر النسخ التلقائي من المتصفح");
  }
});

const copyCashBtn = document.getElementById("copyCashBtn");
if (copyCashBtn) {
  copyCashBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(STORE_CONFIG.cashNumber);
      showToast(`تم نسخ رقم تحويل الكاش: ${STORE_CONFIG.cashNumber}`);
    } catch {
      showToast(`رقم تحويل الكاش: ${STORE_CONFIG.cashNumber}`);
    }
  });
}

// تهيئة أولية عند فتح الصفحة
elements.currentYear.textContent = String(new Date().getFullYear());
populateMaterials();
