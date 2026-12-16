const phepTinhElement = document.getElementById("phep-tinh");
const ketQuaElement = document.getElementById("ket-qua");
const thongBaoElement = document.getElementById("thong-bao");
const banPhim = document.getElementById("ban-phim");
const nutXoa = document.querySelector('[data-action="clear"]');

let bieuThuc = "";
let ketQuaGanNhat = "0";
let vuaTinhXong = false;

function hienThiBieuThuc() {
  const bieuThucDeDoc = bieuThuc
    .replace(/\*/g, "×")
    .replace(/\//g, "÷")
    .replace(/-/g, "−");

  phepTinhElement.textContent = bieuThucDeDoc || "Nhập biểu thức";
}

function hienThiThongBao(thongBao) {
  thongBaoElement.textContent = thongBao;
}

function xoaMayTinh() {
  bieuThuc = "";
  ketQuaGanNhat = "0";
  vuaTinhXong = false;
  ketQuaElement.textContent = "0";
  hienThiBieuThuc();
  hienThiThongBao("");
}

function themKyTu(kyTu) {
  const laToanTu = /^[+\-*/%]$/.test(kyTu);

  if (vuaTinhXong) {
    if (/^[0-9.]$/.test(kyTu) || kyTu === "(") {
      bieuThuc = "";
    } else if (laToanTu) {
      bieuThuc = ketQuaGanNhat;
    }

    vuaTinhXong = false;
  }

  if (bieuThuc.length >= 120) {
    hienThiThongBao("Biểu thức quá dài.");
    return;
  }

  bieuThuc += kyTu;
  hienThiBieuThuc();
  hienThiThongBao("");
}

function tinhBieuThuc(nguon) {
  if (nguon.length > 120) {
    throw new Error("Biểu thức quá dài.");
  }

  let viTri = 0;

  function boQuaKhoangTrang() {
    while (/\s/.test(nguon[viTri] || "")) {
      viTri += 1;
    }
  }

  function docGiaTri() {
    boQuaKhoangTrang();

    if (nguon[viTri] === "(") {
      viTri += 1;
      const giaTriTrongNgoac = docTong();
      boQuaKhoangTrang();

      if (nguon[viTri] !== ")") {
        throw new Error("Thiếu dấu đóng ngoặc.");
      }

      viTri += 1;
      return giaTriTrongNgoac;
    }

    const phanConLai = nguon.slice(viTri);
    const soKhop = phanConLai.match(
      /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/
    );

    if (!soKhop) {
      throw new Error("Biểu thức chưa hoàn chỉnh.");
    }

    viTri += soKhop[0].length;
    return Number(soKhop[0]);
  }

  function docSoCoDau() {
    boQuaKhoangTrang();

    if (nguon[viTri] === "+") {
      viTri += 1;
      return docSoCoDau();
    }

    if (nguon[viTri] === "-") {
      viTri += 1;
      return -docSoCoDau();
    }

    return docGiaTri();
  }

  function docNhanChia() {
    let giaTri = docSoCoDau();

    while (true) {
      boQuaKhoangTrang();
      const toanTu = nguon[viTri];

      if (toanTu !== "*" && toanTu !== "/" && toanTu !== "%") {
        return giaTri;
      }

      viTri += 1;
      const soHangPhai = docSoCoDau();

      if ((toanTu === "/" || toanTu === "%") && soHangPhai === 0) {
        throw new Error("Không thể chia cho 0.");
      }

      if (toanTu === "*") {
        giaTri *= soHangPhai;
      } else if (toanTu === "/") {
        giaTri /= soHangPhai;
      } else {
        giaTri %= soHangPhai;
      }

      if (!Number.isFinite(giaTri)) {
        throw new Error("Kết quả vượt quá giới hạn.");
      }
    }
  }

  function docTong() {
    let giaTri = docNhanChia();

    while (true) {
      boQuaKhoangTrang();
      const toanTu = nguon[viTri];

      if (toanTu !== "+" && toanTu !== "-") {
        return giaTri;
      }

      viTri += 1;
      const soHangPhai = docNhanChia();
      giaTri = toanTu === "+" ? giaTri + soHangPhai : giaTri - soHangPhai;

      if (!Number.isFinite(giaTri)) {
        throw new Error("Kết quả vượt quá giới hạn.");
      }
    }
  }

  const ketQua = docTong();
  boQuaKhoangTrang();

  if (viTri !== nguon.length) {
    throw new Error("Biểu thức không hợp lệ.");
  }

  return ketQua;
}

function dinhDangKetQua(giaTri) {
  if (Object.is(giaTri, -0)) {
    return "0";
  }

  return Number(giaTri.toPrecision(12)).toString();
}

function tinhVaHienThi() {
  if (!bieuThuc.trim()) {
    hienThiThongBao("Hãy nhập biểu thức cần tính.");
    return;
  }

  try {
    const giaTri = tinhBieuThuc(bieuThuc);
    ketQuaGanNhat = dinhDangKetQua(giaTri);
    ketQuaElement.textContent = ketQuaGanNhat;
    vuaTinhXong = true;
    hienThiThongBao("");
  } catch (loi) {
    ketQuaElement.textContent = "Lỗi";
    vuaTinhXong = false;
    hienThiThongBao(loi.message);
  }
}

function xuLyNut(phanTu) {
  const hanhDong = phanTu.dataset.action;

  if (hanhDong === "clear") {
    xoaMayTinh();
  } else if (hanhDong === "calculate") {
    tinhVaHienThi();
  } else if (phanTu.dataset.value) {
    themKyTu(phanTu.dataset.value);
  }
}

banPhim.addEventListener("click", function (event) {
  const nut = event.target.closest("button");

  if (nut && banPhim.contains(nut)) {
    xuLyNut(nut);
  }
});

nutXoa.addEventListener("click", xoaMayTinh);

document.addEventListener("keydown", function (event) {
  if (/^[0-9.+\-*/%()]$/.test(event.key)) {
    event.preventDefault();
    themKyTu(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    tinhVaHienThi();
  } else if (event.key === "Backspace") {
    event.preventDefault();
    bieuThuc = bieuThuc.slice(0, -1);
    vuaTinhXong = false;
    hienThiBieuThuc();
    hienThiThongBao("");
  } else if (event.key === "Escape" || event.key === "Delete") {
    event.preventDefault();
    xoaMayTinh();
  }
});