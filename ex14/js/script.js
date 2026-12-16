const kyQuanVietNam = [
  {
    ten: "Vịnh Hạ Long",
    anh: "1-vinh-ha-long.jpg",
    alt: "Bãi biển và hàng dừa tại Vịnh Hạ Long",
    rong: 1280,
    cao: 855,
    moTa: "Gần 2.000 đảo đá vôi, là Di sản thiên nhiên thế giới thuộc tỉnh Quảng Ninh."
  },
  {
    ten: "Hang Sơn Đoòng",
    anh: "2-son-doong.jpg",
    alt: "Khung cảnh xanh bên trong hang Sơn Đoòng",
    rong: 768,
    cao: 1024,
    moTa: "Hang động tự nhiên lớn nhất thế giới, nằm tại tỉnh Quảng Bình."
  },
  {
    ten: "Thác Bản Giốc",
    anh: "3-thac-ban-gioc.jpg",
    alt: "Dòng thác Bản Giốc giữa núi rừng Cao Bằng",
    rong: 1280,
    cao: 960,
    moTa: "Một trong những thác nước đẹp nhất Việt Nam, nằm ở tỉnh Cao Bằng."
  },
  {
    ten: "Fansipan",
    anh: "4-fansipan.jpg",
    alt: "Núi Fansipan nhô lên trên biển mây",
    rong: 1280,
    cao: 854,
    moTa: "Được mệnh danh là “Mái nhà Đông Dương”, cao 3.147 m, thuộc tỉnh Lào Cai."
  },
  {
    ten: "Đồng bằng sông Cửu Long",
    anh: "5-mekong.jpg",
    alt: "Thuyền chở nông sản trên sông ở miền Tây",
    rong: 1280,
    cao: 853,
    moTa: "Vựa lúa và miền miệt vườn sông nước trù phú của vùng Nam Bộ."
  },
  {
    ten: "Động Phong Nha",
    anh: "6-phong-nha.jpg",
    alt: "Thạch nhũ và lối tham quan bên trong động Phong Nha",
    rong: 1280,
    cao: 763,
    moTa: "Hệ thống hang động kỳ vĩ, thuộc Di sản thiên nhiên thế giới Phong Nha – Kẻ Bàng."
  }
];

const danhSachKyQuan = document.getElementById("danh-sach-ky-quan");
const noiDungThe = document.createDocumentFragment();

kyQuanVietNam.forEach(function (kyQuan, index) {
  const the = document.createElement("article");
  the.className = "the";

  const anh = document.createElement("img");
  anh.src = "images/" + kyQuan.anh;
  anh.alt = kyQuan.alt;
  anh.width = kyQuan.rong;
  anh.height = kyQuan.cao;
  anh.loading = "lazy";
  anh.decoding = "async";

  const phanNoiDung = document.createElement("div");
  phanNoiDung.className = "noi-dung-the";

  const tieuDe = document.createElement("h2");
  tieuDe.textContent = (index + 1) + ". " + kyQuan.ten;

  const moTa = document.createElement("p");
  moTa.textContent = kyQuan.moTa;

  phanNoiDung.append(tieuDe, moTa);
  the.append(anh, phanNoiDung);
  noiDungThe.appendChild(the);
});

danhSachKyQuan.appendChild(noiDungThe);
