/* =========================
   VIET HAN - GIẤY GIAO CA
   script.js
========================= */

const LOGO_SRC = "data:image/png;base64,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";

const DEFAULT_ROWS = [
  {
    may: "Máy 80A",
    noiDung: "Tiếp kế hoạch dây điện."
  },
  {
    may: "Máy 80B",
    noiDung: "Chạy bán thành phẩm báo cháy."
  },
  {
    may: "Máy bọc lõi",
    noiDung:
      "Bọc 7 sợi x 0.154 chạy loạt 4 quả (quả nào xong kiểm tra bao gói luôn). CHÚ Ý: những quả đồng nào quy đổi ra mét thiếu thì cho Hàn bồi thêm lấy những hàng trả về cho đủ mét"
  },
  {
    may: "Máy bọc hoàn",
    noiDung: "Kéo xong 0.41 chuyển về kéo đồng 0.57 đồng SEI (hàng winder)."
  },
  {
    may: "Bện đôi, bện tổng",
    noiDung: "Theo kế hoạch."
  },
  {
    may: "Máy bện mica",
    noiDung: "Dây 32S x 0.192, cài số mét ra 2 lô 25.000m."
  }
];

let rows = structuredClone(DEFAULT_ROWS);
let signatureData = "";

const $ = (id) => document.getElementById(id);

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDateVN(value) {
  if (!value) return "";
  const [y, m, d] = value.split("-");
  return `${d}/${m}/${y}`;
}

function escapeHTML(text) {
  return String(text || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 1600);
}

function renderInputs() {
  $("machineList").innerHTML = rows
    .map(
      (row, index) => `
        <div class="machine-item">
          <div class="machine-top">
            <div class="stt-badge">${index + 1}</div>

            <input
              value="${escapeHTML(row.may)}"
              oninput="updateRow(${index}, 'may', this.value)"
              placeholder="Tên máy"
            />

            <button class="delete-btn" onclick="deleteRow(${index})">×</button>
          </div>

          <div class="machine-body">
            <textarea
              oninput="updateRow(${index}, 'noiDung', this.value)"
              placeholder="Nội dung giao ca"
            >${escapeHTML(row.noiDung)}</textarea>
          </div>
        </div>
      `
    )
    .join("");

  updatePreview();
}

function updateRow(index, key, value) {
  rows[index][key] = value;
  updatePreview();
}

function addRow() {
  rows.push({ may: "Máy mới", noiDung: "" });
  renderInputs();
  showToast("Đã thêm dòng");
}

function deleteRow(index) {
  if (rows.length <= 1) {
    showToast("Cần giữ ít nhất 1 dòng");
    return;
  }

  rows.splice(index, 1);
  renderInputs();
}

function loadDefault() {
  rows = structuredClone(DEFAULT_ROWS);
  renderInputs();
  showToast("Đã nạp mẫu chuẩn");
}

function updatePreview() {
  $("pNgay").textContent = formatDateVN($("ngay").value);
  $("pCaGiao").textContent = $("caGiao").value;
  $("pCaNhan").textContent = $("caNhan").value;
  $("pNguoiGiao").textContent = $("nguoiGiao").value;

  $("pNguoiNhan").textContent = $("nguoiNhan").value;
  $("dotsNguoiNhan").style.display = $("nguoiNhan").value ? "none" : "inline";

  $("pQuanLy").textContent = $("quanLy").value;
  $("dotsQuanLy").style.display = $("quanLy").value ? "none" : "inline";

  $("paper").classList.toggle("hand-mode", $("vietTay").checked);

  $("previewRows").innerHTML = rows
    .map(
      (row, index) => `
        <tr>
          <td class="stt-col">${index + 1}</td>
          <td class="machine-col">
            <div class="machine-text">${escapeHTML(row.may)}</div>
          </td>
          <td>
            <div class="content-text">${escapeHTML(row.noiDung)}</div>
          </td>
        </tr>
      `
    )
    .join("");

  $("pTenKy").textContent = $("nguoiGiao").value;

  if (signatureData) {
    $("signatureImage").src = signatureData;
    $("signatureImage").style.display = "inline-block";
  } else {
    $("signatureImage").removeAttribute("src");
    $("signatureImage").style.display = "none";
  }

  scalePaper();
}

function saveLocal() {
  const data = {
    ngay: $("ngay").value,
    caGiao: $("caGiao").value,
    caNhan: $("caNhan").value,
    nguoiGiao: $("nguoiGiao").value,
    nguoiNhan: $("nguoiNhan").value,
    quanLy: $("quanLy").value,
    vietTay: $("vietTay").checked,
    rows,
    signatureData
  };

  localStorage.setItem("vietHanGiaoCa", JSON.stringify(data));
  showToast("Đã lưu tạm");
}

function loadLocal() {
  try {
    const raw = localStorage.getItem("vietHanGiaoCa");
    if (!raw) return false;

    const data = JSON.parse(raw);

    $("ngay").value = data.ngay || todayISO();
    $("caGiao").value = data.caGiao || "Ca ngày";
    $("caNhan").value = data.caNhan || "Ca đêm";
    $("nguoiGiao").value = data.nguoiGiao || "Nguyễn Bá Sáng";
    $("nguoiNhan").value = data.nguoiNhan || "";
    $("quanLy").value = data.quanLy || "";
    $("vietTay").checked = data.vietTay !== false;

    rows = Array.isArray(data.rows) && data.rows.length
      ? data.rows
      : structuredClone(DEFAULT_ROWS);

    signatureData = data.signatureData || "";
    return true;
  } catch (error) {
    return false;
  }
}

function scalePaper() {
  const scroll = $("previewScroll");
  const scaleBox = $("paperScale");
  const paper = $("paper");

  if (!scroll || !scaleBox || !paper) return;

  const scale = Math.min(1, (scroll.clientWidth - 2) / 794);
  scaleBox.style.transform = `scale(${scale})`;
  scaleBox.style.height = `${paper.offsetHeight * scale}px`;
}

function scrollToForm() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function exportPNG() {
  updatePreview();

  if (typeof html2canvas === "undefined") {
    showToast("Chưa tải được thư viện xuất ảnh");
    return;
  }

  const canvas = await html2canvas($("paper"), {
    backgroundColor: "#ffffff",
    scale: 3,
    useCORS: true,
    allowTaint: true,
    logging: false
  });

  canvas.toBlob(
    async (blob) => {
      const fileName = "giay-giao-ca-viet-han.png";
      const file = new File([blob], fileName, { type: "image/png" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: "Giấy giao ca sản xuất",
            text: "Giấy giao ca sản xuất Việt Hàn"
          });

          showToast("Đã mở chia sẻ");
          return;
        } catch (error) {
          // Người dùng hủy chia sẻ thì tải ảnh xuống.
        }
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();

      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast("Đã xuất ảnh");
    },
    "image/png",
    1
  );
}

/* ===== Chữ ký trên canvas ===== */
const canvas = $("signatureCanvas");
const ctx = canvas.getContext("2d");

let isDrawing = false;
let lastPoint = null;

function resizeSignatureCanvas() {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;

  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#1642d8";

  if (signatureData) {
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.drawImage(img, 0, 0, rect.width, rect.height);
    };
    img.src = signatureData;
  }
}

function getPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const touch = event.touches ? event.touches[0] : event;

  return {
    x: touch.clientX - rect.left,
    y: touch.clientY - rect.top
  };
}

function startDraw(event) {
  event.preventDefault();
  isDrawing = true;
  lastPoint = getPoint(event);
}

function moveDraw(event) {
  if (!isDrawing) return;

  event.preventDefault();

  const point = getPoint(event);

  ctx.beginPath();
  ctx.moveTo(lastPoint.x, lastPoint.y);
  ctx.lineTo(point.x, point.y);
  ctx.stroke();

  lastPoint = point;
  signatureData = canvas.toDataURL("image/png");
  updatePreview();
}

function endDraw() {
  if (!isDrawing) return;

  isDrawing = false;
  lastPoint = null;
  signatureData = canvas.toDataURL("image/png");
  updatePreview();
}

function clearSignature() {
  const rect = canvas.getBoundingClientRect();
  ctx.clearRect(0, 0, rect.width, rect.height);

  signatureData = "";
  updatePreview();
  showToast("Đã xóa chữ ký");
}

function initEvents() {
  ["mousedown", "touchstart"].forEach((eventName) => {
    canvas.addEventListener(eventName, startDraw, { passive: false });
  });

  ["mousemove", "touchmove"].forEach((eventName) => {
    canvas.addEventListener(eventName, moveDraw, { passive: false });
  });

  ["mouseup", "mouseleave", "touchend", "touchcancel"].forEach((eventName) => {
    canvas.addEventListener(eventName, endDraw);
  });

  ["ngay", "nguoiGiao", "caGiao", "caNhan", "nguoiNhan", "quanLy", "vietTay"].forEach(
    (id) => {
      $(id).addEventListener("input", updatePreview);
      $(id).addEventListener("change", updatePreview);
    }
  );

  window.addEventListener("resize", () => {
    resizeSignatureCanvas();
    scalePaper();
  });
}

function initApp() {
  $("appLogo").src = LOGO_SRC;
  $("paperLogo").src = LOGO_SRC;

  if (!loadLocal()) {
    $("ngay").value = todayISO();
  }

  renderInputs();
  initEvents();

  setTimeout(() => {
    resizeSignatureCanvas();
    updatePreview();
    scalePaper();
  }, 100);
}

initApp();
