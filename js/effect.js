//khi kéo trang hiển thị thanh menu
window.addEventListener("scroll", function () {
  const nav = document.querySelector(".nav1"); // lấy 1 phần tử
  if (window.scrollY > 200) {
    nav.style.display = "block";
  } else {
    nav.style.display = "none";
  }
});

// Hiệu ứng cho slide img chạy theo hàng ngang.
// const slides = document.querySelector(".effectimg");
// const img = document.querySelectorAll(".effectimg img");
// let index = 0;

// setInterval(() => {
//   index++;
//   if (index >= img.length) {
//     index = 0; // quay lại ảnh đầu
//   }
//   console.log(index);
//   slides.style.transform = `translateX(${-index * 1510}px)`;
// }, 5000);

// Hiệu ứng click chuột
const titles = document.querySelectorAll(".slide5-tital8");
const contents = document.querySelectorAll(".slide5-tital9");

contents[0].classList.add("none");

titles.forEach((title, index) => {
  title.addEventListener("click", function () {
    // Ẩn hết tất cả nội dung
    contents.forEach((content) => content.classList.remove("none"));
    contents[index].classList.add("none");
  });
});
