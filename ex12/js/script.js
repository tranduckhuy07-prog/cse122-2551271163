const form = document.getElementById("form-lich");
const inputNgay = document.getElementById("nhap-ngay");
const inputThang = document.getElementById("nhap-thang");
const inputNam = document.getElementById("nhap-nam");

function capNhatLoiChao() {
  const gio = new Date().getHours();
  let loiChao;

  if (gio < 12) {
    loiChao = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều!";
  } else {
    loiChao = "Chào buổi tối!";
  }

  document.getElementById("loi-chao").textContent = loiChao;
}

function hienThiLich(ngay, thang, nam) {
  const ngayDuocChon = new Date(0);
  ngayDuocChon.setHours(0, 0, 0, 0);
  ngayDuocChon.setFullYear(nam, thang - 1, ngay);
  const ngayHopLe =
    ngayDuocChon.getFullYear() === nam &&
    ngayDuocChon.getMonth() === thang - 1 &&
    ngayDuocChon.getDate() === ngay;

  if (!ngayHopLe) {
    document.getElementById("thong-bao").textContent =
      "Ngày, tháng, năm không hợp lệ.";
    return;
  }

  document.getElementById("thong-bao").textContent =
    "Đã cập nhật lịch thành công.";

  document.getElementById("nam").textContent = nam;
  document.getElementById("thang").textContent = "Tháng " + thang;
  document.getElementById("ngay").textContent = ngay;

  const thu = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
  }).format(ngayDuocChon);

  document.getElementById("thu").textContent =
    thu.charAt(0).toUpperCase() + thu.slice(1);
}

const homNay = new Date();
inputNgay.value = homNay.getDate();
inputThang.value = homNay.getMonth() + 1;
inputNam.value = homNay.getFullYear();

capNhatLoiChao();
hienThiLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
document.getElementById("thong-bao").textContent = "";

setInterval(capNhatLoiChao, 60000);

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = Number(inputNgay.value);
  const thang = Number(inputThang.value);
  const nam = Number(inputNam.value);

  hienThiLich(ngay, thang, nam);
});