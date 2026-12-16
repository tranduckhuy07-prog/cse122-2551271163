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
  const ngayDuocChon = new Date(2000, thang - 1, ngay);
  ngayDuocChon.setFullYear(nam);
  const ngayHopLe =
    ngayDuocChon.getFullYear() === nam &&
    ngayDuocChon.getMonth() === thang - 1 &&
    ngayDuocChon.getDate() === ngay;

  if (!ngayHopLe) {
    alert("Ngày, tháng, năm không hợp lệ.");
    return;
  }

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

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = Number(inputNgay.value);
  const thang = Number(inputThang.value);
  const nam = Number(inputNam.value);

  hienThiLich(ngay, thang, nam);
});