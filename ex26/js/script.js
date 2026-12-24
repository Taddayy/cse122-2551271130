const frmClb = document.getElementById("frmClb");
const oHoTen = document.getElementById("hoTen");
const oMaSv = document.getElementById("maSv");
const oLop = document.getElementById("lop");
const hopKetQua = document.getElementById("ketQua");

frmClb.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!frmClb.checkValidity()) {
    frmClb.reportValidity();
    return;
  }

  const hoTen = oHoTen.value.trim();
  const maSv = oMaSv.value.trim();
  const lop = oLop.value;
  const radioKyNang = frmClb.querySelector('input[name="kn"]:checked');
  const kyNang = radioKyNang ? radioKyNang.value : "HTML5 / CSS3";

  hopKetQua.textContent =
    "Đăng ký thành công: " + hoTen + " (" + maSv + " - " + lop + ") | Kỹ năng: " + kyNang;
  hopKetQua.classList.remove("d-none");
});

frmClb.addEventListener("reset", function () {
  hopKetQua.classList.add("d-none");
  hopKetQua.textContent = "";
});
