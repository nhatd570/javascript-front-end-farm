projectAPI = "http://localhost:3000/project";

function start() {
  getProject(renderProject);
}
start();

function getProject(callback) {
  fetch(projectAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

function renderProject(courses) {
  var project_slide2_title1 = document.querySelector(".project-slide2-title1");
  var html = courses.map(function (course) {
    return `
      <div class="project-slide2-title2" data-id="${course.id}">
        <a href="list_project.html?id=${course.id}">
        <img src="img/slide/${course.img}" alt="">
        <p>${course.name}</p>
        </a>
        </div>
    `;
  });
  project_slide2_title1.innerHTML = html.join("");
}
