//hiện about trang home
var coursesAPI = "http://localhost:3000/about";

function start() {
  getCourses(home);
  getCourses(about);
}
start();

function getCourses(callback) {
  fetch(coursesAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}
// để dữ liệu lên trang home
function home(courses) {
  var slide7_tital1 = document.querySelector(".slide7-tital1");
  var html = courses.map(function (courses) {
    return `
         <p>${courses.title}</p>
            <p>
              ${courses.comention}
            </p>
            <a href="">Discover More</a>
    `;
  });
  slide7_tital1.innerHTML = html.join("");
}
// để dữ liệu lên trang about
function about(courses) {
  var slide2_about = document.querySelector(".slide2-about");
  var html = courses.map(function (courses) {
    return `
         <div class="slide2-title1">
        <div class="slide2-title2">
          <img src="img/slide/${courses.img1}" alt="">
          <img src="img/slide/${courses.img2}" alt="">
        </div>
      </div>
      <div class="slide2-title3">
        <div class="slide2-title4">
        <p>Get to Know Us</p>
        <p>${courses.title}</p>
        <p>${courses.comention}
        </p>
        </div>
        <div class="slide2-title5">
          <ion-icon name="checkmark-outline"></ion-icon>
          <p>Suspe ndisse suscipit sagittis leo</p>
        </div>
        <div class="slide2-title5">
          <ion-icon name="checkmark-outline"></ion-icon>
          <p>Suspe ndisse suscipit sagittis leo</p>
        </div>
        <div class="slide2-title5">
          <ion-icon name="checkmark-outline"></ion-icon>
          <p>Suspe ndisse suscipit sagittis leo</p>
        </div>
        <a class="slide2-title6" href=""><p>Discover More</p></a>
      </div>
    `;
  });
  slide2_about.innerHTML = html.join("");
}
