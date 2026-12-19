const hienPhepTinh = document.getElementById("phep-tinh");
const hienKetQua = document.getElementById("ket-qua");
const banPhim = document.getElementById("ban-phim");

let bieuThuc = "";
let vuaTinhXong = false;

function laToanTu(kyTu) {
  return kyTu === "+" || kyTu === "−" || kyTu === "×" || kyTu === "÷" || kyTu === "%";
}

function tachToken(chuoi) {
  const chuan = chuoi
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/\s+/g, "");

  const tokens = [];
  let i = 0;

  while (i < chuan.length) {
    const c = chuan[i];
    if ((c >= "0" && c <= "9") || c === ".") {
      let so = "";
      let demCham = 0;
      while (i < chuan.length && ((chuan[i] >= "0" && chuan[i] <= "9") || chuan[i] === ".")) {
        if (chuan[i] === ".") {
          demCham++;
          if (demCham > 1) return null;
        }
        so += chuan[i];
        i++;
      }
      tokens.push({ loai: "so", giaTri: parseFloat(so) });
    } else if ("+-*/%()".indexOf(c) !== -1) {
      tokens.push({ loai: "kyHieu", giaTri: c });
      i++;
    } else {
      return null;
    }
  }
  return tokens;
}

function tinhAnToan(chuoi) {
  const tokens = tachToken(chuoi);
  if (!tokens || tokens.length === 0) return null;

  let viTri = 0;

  function docCongTru() {
    let trai = docNhanChia();
    if (trai === null) return null;
    while (
      viTri < tokens.length &&
      tokens[viTri].loai === "kyHieu" &&
      (tokens[viTri].giaTri === "+" || tokens[viTri].giaTri === "-")
    ) {
      const phep = tokens[viTri++].giaTri;
      const phai = docNhanChia();
      if (phai === null) return null;
      trai = phep === "+" ? trai + phai : trai - phai;
    }
    return trai;
  }

  function docNhanChia() {
    let trai = docDonVi();
    if (trai === null) return null;
    while (
      viTri < tokens.length &&
      tokens[viTri].loai === "kyHieu" &&
      (tokens[viTri].giaTri === "*" || tokens[viTri].giaTri === "/" || tokens[viTri].giaTri === "%")
    ) {
      const phep = tokens[viTri].giaTri;
      if (
        phep === "%" &&
        (viTri + 1 >= tokens.length ||
          (tokens[viTri + 1].loai === "kyHieu" && "+-*/)".indexOf(tokens[viTri + 1].giaTri) !== -1))
      ) {
        viTri++;
        trai = trai / 100;
        continue;
      }
      viTri++;
      const phai = docDonVi();
      if (phai === null) return null;
      if ((phep === "/" || phep === "%") && phai === 0) return NaN;
      if (phep === "*") trai = trai * phai;
      else if (phep === "/") trai = trai / phai;
      else trai = trai % phai;
    }
    return trai;
  }

  function docDonVi() {
    if (viTri >= tokens.length) return null;
    const t = tokens[viTri];

    if (t.loai === "kyHieu" && (t.giaTri === "+" || t.giaTri === "-")) {
      viTri++;
      const v = docDonVi();
      if (v === null) return null;
      return t.giaTri === "-" ? -v : v;
    }

    if (t.loai === "kyHieu" && t.giaTri === "(") {
      viTri++;
      const trongNgoac = docCongTru();
      if (trongNgoac === null) return null;
      if (viTri >= tokens.length || tokens[viTri].giaTri !== ")") return null;
      viTri++;
      return trongNgoac;
    }

    if (t.loai === "so" && !Number.isNaN(t.giaTri)) {
      viTri++;
      return t.giaTri;
    }

    return null;
  }

  const ketQua = docCongTru();
  if (ketQua === null || viTri !== tokens.length) return null;
  return ketQua;
}

function dinhDangHienThi(chuoi) {
  return chuoi.replace(/([+−×÷])/g, " $1 ");
}

function capNhatManHinh() {
  if (bieuThuc === "") {
    hienPhepTinh.textContent = "";
    hienKetQua.textContent = "0";
    return;
  }
  if (!vuaTinhXong) {
    hienPhepTinh.textContent = "";
    hienKetQua.textContent = dinhDangHienThi(bieuThuc);
  }
}

function xuLyNgoac() {
  if (vuaTinhXong) {
    bieuThuc = "";
    vuaTinhXong = false;
  }
  const mo = (bieuThuc.match(/\(/g) || []).length;
  const dong = (bieuThuc.match(/\)/g) || []).length;
  const cuoi = bieuThuc.slice(-1);

  if (mo > dong && ((cuoi >= "0" && cuoi <= "9") || cuoi === ")")) {
    bieuThuc += ")";
  } else {
    if ((cuoi >= "0" && cuoi <= "9") || cuoi === ")") {
      bieuThuc += "×(";
    } else {
      bieuThuc += "(";
    }
  }
  capNhatManHinh();
}

function xuLyNhap(giaTri) {
  if (vuaTinhXong) {
    if (laToanTu(giaTri)) {
      vuaTinhXong = false;
    } else {
      bieuThuc = "";
      vuaTinhXong = false;
    }
  }

  const cuoi = bieuThuc.slice(-1);
  if (laToanTu(giaTri)) {
    if (bieuThuc === "" && giaTri !== "−") return;
    if (laToanTu(cuoi) && giaTri !== "%") {
      bieuThuc = bieuThuc.slice(0, -1) + giaTri;
      capNhatManHinh();
      return;
    }
  }

  if (giaTri === ".") {
    const phanSoCuoi = bieuThuc.split(/[+−×÷()%]/).pop();
    if (phanSoCuoi.indexOf(".") !== -1) return;
    if (phanSoCuoi === "") bieuThuc += "0";
  }

  bieuThuc += giaTri;
  capNhatManHinh();
}

function thucHienBang() {
  if (bieuThuc === "") return;
  const giaTri = tinhAnToan(bieuThuc);
  hienPhepTinh.textContent = dinhDangHienThi(bieuThuc);

  if (giaTri === null || !Number.isFinite(giaTri)) {
    hienKetQua.textContent = "Lỗi";
    bieuThuc = "";
    vuaTinhXong = true;
    return;
  }

  const lamTron = Number(Math.round(giaTri + "e10") + "e-10");
  hienKetQua.textContent = String(lamTron);
  bieuThuc = String(lamTron);
  vuaTinhXong = true;
}

banPhim.addEventListener("click", function (event) {
  const nut = event.target.closest("button");
  if (!nut) return;

  const hanhDong = nut.dataset.action;
  const giaTri = nut.dataset.value;

  if (hanhDong === "clear") {
    bieuThuc = "";
    vuaTinhXong = false;
    capNhatManHinh();
  } else if (hanhDong === "paren") {
    xuLyNgoac();
  } else if (hanhDong === "equals") {
    thucHienBang();
  } else if (giaTri) {
    xuLyNhap(giaTri);
  }
});
