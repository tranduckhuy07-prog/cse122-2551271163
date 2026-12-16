const cacChuSo = {
  gio: [
    document.getElementById("gio-hang-chuc"),
    document.getElementById("gio-hang-don-vi")
  ],
  phut: [
    document.getElementById("phut-hang-chuc"),
    document.getElementById("phut-hang-don-vi")
  ],
  giay: [
    document.getElementById("giay-hang-chuc"),
    document.getElementById("giay-hang-don-vi")
  ]
};

const thoiGianVanBan = document.getElementById("thoi-gian-van-ban");
const loiChaoElement = document.getElementById("loi-chao");

function hienThiChuSo(loai, giaTri) {
  const hangChuc = Math.floor(giaTri / 10);
  const hangDonVi = giaTri % 10;
  const [anhHangChuc, anhHangDonVi] = cacChuSo[loai];
  const duongDanHangChuc =
    "images/" + String(hangChuc).padStart(2, "0") + ".gif";
  const duongDanHangDonVi =
    "images/" + String(hangDonVi).padStart(2, "0") + ".gif";

  if (anhHangChuc.getAttribute("src") !== duongDanHangChuc) {
    anhHangChuc.src = duongDanHangChuc;
  }
  if (anhHangDonVi.getAttribute("src") !== duongDanHangDonVi) {
    anhHangDonVi.src = duongDanHangDonVi;
  }
}

function capNhatDongHo() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  hienThiChuSo("gio", gio);
  hienThiChuSo("phut", phut);
  hienThiChuSo("giay", giay);

  const phanSo = (so) => String(so).padStart(2, "0");
  const gioHienThi = phanSo(gio);
  const phutHienThi = phanSo(phut);
  const giayHienThi = phanSo(giay);
  const nam = bayGio.getFullYear();
  const thang = phanSo(bayGio.getMonth() + 1);
  const ngay = phanSo(bayGio.getDate());

  thoiGianVanBan.dateTime =
    nam + "-" + thang + "-" + ngay + "T" +
    gioHienThi + ":" + phutHienThi + ":" + giayHienThi;
  thoiGianVanBan.textContent =
    gioHienThi + " giờ " + phutHienThi + " phút " + giayHienThi + " giây";

  let loiChao;
  if (gio < 12) {
    loiChao = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều!";
  } else {
    loiChao = "Chào buổi tối!";
  }

  if (loiChaoElement.textContent !== loiChao) {
    loiChaoElement.textContent = loiChao;
  }
}

capNhatDongHo();
setInterval(capNhatDongHo, 1000);
