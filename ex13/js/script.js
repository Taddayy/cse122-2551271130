const gioChuc = document.getElementById("gio-chuc");
const gioDonVi = document.getElementById("gio-don-vi");
const phutChuc = document.getElementById("phut-chuc");
const phutDonVi = document.getElementById("phut-don-vi");
const giayChuc = document.getElementById("giay-chuc");
const giayDonVi = document.getElementById("giay-don-vi");
const loiChao = document.getElementById("loi-chao");

function duongDanSo(chuSo) {
  return "images/0" + chuSo + ".gif";
}

function datAnhSo(phanTuAnh, chuSo) {
  phanTuAnh.src = duongDanSo(chuSo);
  phanTuAnh.alt = String(chuSo);
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  datAnhSo(gioChuc, Math.floor(gio / 10));
  datAnhSo(gioDonVi, gio % 10);

  datAnhSo(phutChuc, Math.floor(phut / 10));
  datAnhSo(phutDonVi, phut % 10);

  datAnhSo(giayChuc, Math.floor(giay / 10));
  datAnhSo(giayDonVi, giay % 10);

  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều";
  } else {
    loiChao.textContent = "Chào buổi tối";
  }
}

capNhat();
setInterval(capNhat, 1000);
