const formLich = document.getElementById("form-lich");
const nhapNgay = document.getElementById("nhap-ngay");
const nhapThang = document.getElementById("nhap-thang");
const nhapNam = document.getElementById("nhap-nam");

const hienNam = document.getElementById("hien-nam");
const hienThang = document.getElementById("hien-thang");
const hienNgay = document.getElementById("hien-ngay");
const hienThu = document.getElementById("hien-thu");
const loiChao = document.getElementById("loi-chao");

const TEN_THU = [
  "Chủ nhật",
  "Thứ hai",
  "Thứ ba",
  "Thứ tư",
  "Thứ năm",
  "Thứ sáu",
  "Thứ bảy"
];

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";
  }
}

function inToLich(ngay, thang, nam) {
  const doiTuongNgay = new Date(nam, thang - 1, ngay);
  doiTuongNgay.setFullYear(nam);

  const hopLe =
    doiTuongNgay.getFullYear() === nam &&
    doiTuongNgay.getMonth() === thang - 1 &&
    doiTuongNgay.getDate() === ngay;

  if (!hopLe) {
    hienThu.textContent = "Ngày không hợp lệ!";
    return;
  }

  hienNam.textContent = String(nam);
  hienThang.textContent = "Tháng " + (doiTuongNgay.getMonth() + 1);
  hienNgay.textContent = String(ngay);
  hienThu.textContent = TEN_THU[doiTuongNgay.getDay()];
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();
  const ngay = parseInt(nhapNgay.value, 10);
  const thang = parseInt(nhapThang.value, 10);
  const nam = parseInt(nhapNam.value, 10);

  if (Number.isNaN(ngay) || Number.isNaN(thang) || Number.isNaN(nam)) {
    return;
  }

  inToLich(ngay, thang, nam);
  capNhatLoiChao();
});

const homNay = new Date();
nhapNgay.value = homNay.getDate();
nhapThang.value = homNay.getMonth() + 1;
nhapNam.value = homNay.getFullYear();

inToLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
capNhatLoiChao();
