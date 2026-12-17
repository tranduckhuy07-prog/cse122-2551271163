const formDk = document.getElementById("form-dk");
const hoTenInput = document.getElementById("ho-ten");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("mat-khau");
const xacNhanInput = document.getElementById("xac-nhan");
const tbChung = document.getElementById("tb-chung");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");

const bieuThucEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(input, tbEl, hopLe, thongBao) {
  input.classList.remove("ok", "loi");
  tbEl.classList.remove("ok", "loi");

  if (hopLe) {
    input.classList.add("ok");
    input.setAttribute("aria-invalid", "false");
    tbEl.classList.add("ok");
    tbEl.textContent = "✓ Hợp lệ";
    return true;
  }

  input.classList.add("loi");
  input.setAttribute("aria-invalid", "true");
  tbEl.classList.add("loi");
  tbEl.textContent = "✗ " + thongBao;
  return false;
}

function kiemTraHoTen() {
  const giaTri = hoTenInput.value.trim();

  if (giaTri === "") {
    return datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên không được để trống");
  }
  if (giaTri.length < 2) {
    return datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
  }

  return datTrangThai(hoTenInput, tbHoTen, true);
}

function kiemTraEmail() {
  const giaTri = emailInput.value.trim();

  if (giaTri === "") {
    return datTrangThai(emailInput, tbEmail, false, "Email không được để trống");
  }
  if (giaTri.includes("@") && giaTri.split("@")[1].trim() === "") {
    return datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
  }
  if (!bieuThucEmail.test(giaTri)) {
    return datTrangThai(
      emailInput,
      tbEmail,
      false,
      "Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)"
    );
  }

  return datTrangThai(emailInput, tbEmail, true);
}

function kiemTraMatKhau() {
  const giaTri = matKhauInput.value;

  if (giaTri === "") {
    return datTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu không được để trống");
  }
  if (giaTri.length < 6) {
    return datTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
  }

  return datTrangThai(matKhauInput, tbMatKhau, true);
}

function kiemTraXacNhan() {
  const giaTri = xacNhanInput.value;

  if (giaTri === "") {
    return datTrangThai(xacNhanInput, tbXacNhan, false, "Xác nhận mật khẩu không được để trống");
  }
  if (giaTri !== matKhauInput.value) {
    return datTrangThai(xacNhanInput, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
  }

  return datTrangThai(xacNhanInput, tbXacNhan, true);
}

hoTenInput.addEventListener("input", function () {
  tbChung.textContent = "";
  kiemTraHoTen();
});

emailInput.addEventListener("input", function () {
  tbChung.textContent = "";
  kiemTraEmail();
});

matKhauInput.addEventListener("input", function () {
  tbChung.textContent = "";
  kiemTraMatKhau();
  if (xacNhanInput.value !== "" || xacNhanInput.classList.contains("loi") || xacNhanInput.classList.contains("ok")) {
    kiemTraXacNhan();
  }
});

xacNhanInput.addEventListener("input", function () {
  tbChung.textContent = "";
  kiemTraXacNhan();
});

formDk.addEventListener("submit", function (event) {
  event.preventDefault();

  const hopLeHoTen = kiemTraHoTen();
  const hopLeEmail = kiemTraEmail();
  const hopLeMatKhau = kiemTraMatKhau();
  const hopLeXacNhan = kiemTraXacNhan();

  if (hopLeHoTen && hopLeEmail && hopLeMatKhau && hopLeXacNhan) {
    tbChung.textContent = "✓ Đăng ký tài khoản thành công!";
  } else {
    tbChung.textContent = "";
    const oLoiDauTien = formDk.querySelector("input.loi");
    if (oLoiDauTien) {
      oLoiDauTien.focus();
    }
  }
});
