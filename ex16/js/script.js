var cacViec = [];
var formThemViec = document.getElementById("form-them-viec");
var oNhapViec = document.getElementById("o-nhap-viec");
var danhSachViec = document.getElementById("danh-sach-viec");
var thongKe = document.getElementById("thong-ke");

function capNhatThongKe() {
  var soViecChuaHoanThanh = cacViec.filter(function (viec) {
    return !viec.hoanThanh;
  }).length;

  thongKe.textContent =
    "Còn " + soViecChuaHoanThanh + " việc chưa hoàn thành";
}

function ketXuatDanhSach() {
  danhSachViec.innerHTML = "";

  cacViec.forEach(function (viec, viTri) {
    var mucViec = document.createElement("li");
    mucViec.className = "muc-viec" + (viec.hoanThanh ? " done" : "");
    mucViec.dataset.viTri = viTri;

    var oKiem = document.createElement("input");
    oKiem.type = "checkbox";
    oKiem.className = "o-kiem";
    oKiem.checked = viec.hoanThanh;
    oKiem.setAttribute("aria-label", "Đánh dấu hoàn thành: " + viec.ten);

    var tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    var nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.setAttribute("aria-label", "Xóa công việc: " + viec.ten);

    mucViec.append(oKiem, tenViec, nutXoa);
    danhSachViec.appendChild(mucViec);
  });

  capNhatThongKe();
}

formThemViec.addEventListener("submit", function (suKien) {
  suKien.preventDefault();
  var tenViec = oNhapViec.value.trim();

  if (tenViec === "") {
    oNhapViec.focus();
    return;
  }

  cacViec.push({
    ten: tenViec,
    hoanThanh: false
  });

  oNhapViec.value = "";
  oNhapViec.focus();
  ketXuatDanhSach();
});

danhSachViec.addEventListener("change", function (suKien) {
  if (!suKien.target.classList.contains("o-kiem")) {
    return;
  }

  var mucViec = suKien.target.closest(".muc-viec");
  var viTri = Number(mucViec.dataset.viTri);
  cacViec[viTri].hoanThanh = !cacViec[viTri].hoanThanh;
  ketXuatDanhSach();
});

danhSachViec.addEventListener("click", function (suKien) {
  var mucViec = suKien.target.closest(".muc-viec");
  if (!mucViec) {
    return;
  }

  var viTri = Number(mucViec.dataset.viTri);

  if (suKien.target.classList.contains("nut-xoa")) {
    cacViec.splice(viTri, 1);
  } else if (
    suKien.target.classList.contains("muc-viec") ||
    suKien.target.classList.contains("ten-viec")
  ) {
    cacViec[viTri].hoanThanh = !cacViec[viTri].hoanThanh;
  } else {
    return;
  }

  ketXuatDanhSach();
});

ketXuatDanhSach();