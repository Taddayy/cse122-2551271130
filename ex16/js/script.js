const formViec = document.getElementById("form-viec");
const nhapTenViec = document.getElementById("nhap-ten-viec");
const danhSachElement = document.getElementById("danh-sach-viec");
const thongKeElement = document.getElementById("thong-ke");

let maTiepTheo = 4;
let danhSachCongViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

function ketXuatDanhSach() {
  danhSachElement.innerHTML = "";

  danhSachCongViec.forEach(function (viec) {
    const li = document.createElement("li");
    li.tabIndex = 0;
    if (viec.done) {
      li.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    nutXoa.addEventListener("click", function (event) {
      event.stopPropagation();
      danhSachCongViec = danhSachCongViec.filter(function (muc) {
        return muc.id !== viec.id;
      });
      ketXuatDanhSach();
    });

    li.addEventListener("click", function () {
      viec.done = !viec.done;
      ketXuatDanhSach();
    });

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);
    danhSachElement.appendChild(li);
  });

  const chuaXong = danhSachCongViec.filter(function (viec) {
    return !viec.done;
  }).length;

  thongKeElement.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
}

formViec.addEventListener("submit", function (event) {
  event.preventDefault();
  const ten = nhapTenViec.value.trim();
  if (ten === "") {
    nhapTenViec.focus();
    return;
  }

  danhSachCongViec.push({
    id: maTiepTheo++,
    ten: ten,
    done: false
  });

  nhapTenViec.value = "";
  nhapTenViec.focus();
  ketXuatDanhSach();
});

ketXuatDanhSach();
