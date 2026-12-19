const danhSachKyQuan = [
  {
    stt: 1,
    ten: "Vịnh Hạ Long",
    anh: "images/1-vinh-ha-long.jpg",
    rong: 1280,
    cao: 855,
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
  },
  {
    stt: 2,
    ten: "Hang Sơn Đoòng",
    anh: "images/2-son-doong.jpg",
    rong: 768,
    cao: 1024,
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
  },
  {
    stt: 3,
    ten: "Thác Bản Giốc",
    anh: "images/3-thac-ban-gioc.jpg",
    rong: 1280,
    cao: 960,
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
  },
  {
    stt: 4,
    ten: "Fansipan",
    anh: "images/4-fansipan.jpg",
    rong: 1280,
    cao: 854,
    moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
  },
  {
    stt: 5,
    ten: "Đồng bằng sông Cửu Long",
    anh: "images/5-mekong.jpg",
    rong: 1280,
    cao: 853,
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
  },
  {
    stt: 6,
    ten: "Động Phong Nha",
    anh: "images/6-phong-nha.jpg",
    rong: 1280,
    cao: 763,
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
  }
];

const luoiKyQuan = document.getElementById("luoi-ky-quan");

luoiKyQuan.innerHTML = danhSachKyQuan
  .map(function (muc, chiSo) {
    const taiCham = chiSo >= 3 ? ' loading="lazy"' : "";
    return (
      '<article class="the" tabindex="0">' +
      '<img src="' +
      muc.anh +
      '" alt="' +
      muc.ten +
      '" width="' +
      muc.rong +
      '" height="' +
      muc.cao +
      '"' +
      taiCham +
      ' decoding="async">' +
      '<div class="noi-dung-the">' +
      "<h2>" +
      muc.stt +
      ". " +
      muc.ten +
      "</h2>" +
      "<p>" +
      muc.moTa +
      "</p>" +
      "</div>" +
      "</article>"
    );
  })
  .join("");
