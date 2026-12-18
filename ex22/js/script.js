const congGat = document.getElementById("cong-gat");
const theBody = document.body;
const chanTrang = document.querySelector(".chan-trang");

congGat.addEventListener("click", function () {
  theBody.classList.toggle("toi");

  const dangBatCheDoToi = theBody.classList.contains("toi");
  congGat.setAttribute("aria-checked", String(dangBatCheDoToi));
  congGat.setAttribute(
    "aria-label",
    dangBatCheDoToi ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"
  );
  chanTrang.textContent = dangBatCheDoToi
    ? "Đây là giao diện ở chế độ Tối (đang bật)"
    : "Đây là giao diện ở chế độ Sáng (đang bật)";
});
