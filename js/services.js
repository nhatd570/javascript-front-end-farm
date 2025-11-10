coursesAPI = "http://localhost:3000/services";

function start() {
  getCourses(services);
}
start();

function getCourses(callback) {
  fetch(coursesAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}
function services(courses) {
  var services_slide1 = document.querySelector(".services-slide1");
  var html = courses.map(function (course) {
    return `
     <div class="services-slide1-title1">
            <img src="img/slide/${course.img}" alt="">
            <div class="services-slide1-title2">
                <p>${course.name}</p>
            </div>
            <div class="services-slide1-title3">
                <img src="img/icon/${course.icon}" alt="">
            </div>
            <div class="services-slide1-title4">
                 <a href="list_services.html?services_id=${course.id}">Read More</a>
            </div>
        </div>
    `;
  });
  services_slide1.innerHTML = html.join("");
}
