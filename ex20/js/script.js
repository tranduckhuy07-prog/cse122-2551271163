const anh = document.getElementById("anh-hieu-ung");
const cacNut = document.querySelectorAll(".nut-hieu-ung");

cacNut.forEach(function (nut) {
  nut.addEventListener("click", function () {
    cacNut.forEach(function (nutKhac) {
      nutKhac.classList.remove("dang-chon");
    });

    nut.classList.add("dang-chon");
    anh.className = "hieu-ung-" + nut.dataset.effect;
  });
});
