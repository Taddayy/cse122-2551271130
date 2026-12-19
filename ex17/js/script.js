const formDangKy = document.getElementById("form-dang-ky");
const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const ketQuaGui = document.getElementById("ket-qua-gui");

const mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(oNhap, hopThongBao, hopLe, thongDiepLoi) {
  if (hopLe) {
    oNhap.classList.remove("loi");
    oNhap.classList.add("ok");
    hopThongBao.className = "tb ok";
    hopThongBao.textContent = "✓ Hợp lệ";
  } else {
    oNhap.classList.remove("ok");
    oNhap.classList.add("loi");
    hopThongBao.className = "tb loi";
    hopThongBao.textContent = "✗ " + thongDiepLoi;
  }
  return hopLe;
}

function kiemTraHoTen() {
  const giaTri = oHoTen.value.trim();
  if (giaTri === "") {
    return datTrangThai(oHoTen, tbHoTen, false, "Họ và tên không được để trống");
  }
  if (giaTri.length < 2) {
    return datTrangThai(oHoTen, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
  }
  return datTrangThai(oHoTen, tbHoTen, true, "");
}

function kiemTraEmail() {
  const giaTri = oEmail.value.trim();
  if (giaTri === "") {
    return datTrangThai(oEmail, tbEmail, false, "Email không được để trống");
  }
  if (!mauEmail.test(giaTri)) {
    return datTrangThai(oEmail, tbEmail, false, "Email không hợp lệ (thiếu @ hoặc tên miền)");
  }
  return datTrangThai(oEmail, tbEmail, true, "");
}

function kiemTraMatKhau() {
  const giaTri = oMatKhau.value;
  if (giaTri.length < 6) {
    return datTrangThai(oMatKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
  }
  return datTrangThai(oMatKhau, tbMatKhau, true, "");
}

function kiemTraXacNhan() {
  const giaTri = oXacNhan.value;
  if (giaTri === "") {
    return datTrangThai(oXacNhan, tbXacNhan, false, "Vui lòng xác nhận lại mật khẩu");
  }
  if (giaTri !== oMatKhau.value) {
    return datTrangThai(oXacNhan, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
  }
  return datTrangThai(oXacNhan, tbXacNhan, true, "");
}

oHoTen.addEventListener("input", function () {
  ketQuaGui.textContent = "";
  kiemTraHoTen();
});

oEmail.addEventListener("input", function () {
  ketQuaGui.textContent = "";
  kiemTraEmail();
});

oMatKhau.addEventListener("input", function () {
  ketQuaGui.textContent = "";
  kiemTraMatKhau();
  if (oXacNhan.value !== "" || oXacNhan.classList.contains("loi") || oXacNhan.classList.contains("ok")) {
    kiemTraXacNhan();
  }
});

oXacNhan.addEventListener("input", function () {
  ketQuaGui.textContent = "";
  kiemTraXacNhan();
});

formDangKy.addEventListener("submit", function (event) {
  event.preventDefault();
  const okTen = kiemTraHoTen();
  const okEmail = kiemTraEmail();
  const okMk = kiemTraMatKhau();
  const okXn = kiemTraXacNhan();

  if (okTen && okEmail && okMk && okXn) {
    ketQuaGui.textContent = "✓ Đăng ký tài khoản thành công!";
  } else {
    ketQuaGui.textContent = "";
  }
});
