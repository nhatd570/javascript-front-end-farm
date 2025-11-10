// list-service
listServiceAPI = "http://localhost:3000/list-services";
const urlParams = new URLSearchParams(window.location.search);
const servicesId = urlParams.get("services_id");

function startList() {
  getList(renderListSevice);
}
startList();

function getList(listcourses) {
  fetch(listServiceAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(listcourses);
}

function renderListSevice(listServices) {
  var list_slide1_title7 = document.querySelector(".list-slide1-title7");
  var list_slide1_title8 = document.querySelector(".list-slide1-title8");
  //Lọc theo serviceid
  const filterList = listServices.filter(
    (item) => item.services_id == servicesId
  );
  if (filterList.length === 0) return;
  // Render cái to (mặc định item đầu tiên)
  renderMain(filterList[0]);

  //// Render các cái nhỏ

  const subHtml = filterList.slice(1).map(
    (item) =>
      `<div class="list-slide1-title9" data-id="${item.id}">
                <img src="img/slide/${item.img}" alt="">
                <p>${item.name}</p>
                <p>
                  ${item.detail.substring(0, 60)}...
                </p>
            </div>
    `
  );
  list_slide1_title8.innerHTML = subHtml.join("");

  // Bắt sự kiện click
  const subItems = list_slide1_title8.querySelectorAll(".list-slide1-title9");
  subItems.forEach((item) => {
    item.addEventListener("click", () => {
      const id = item.getAttribute("data-id");
      const clicked = filterList.find((i) => i.id == id);
      renderMain(clicked);
    });
  });
}

function renderMain(item) {
  var list_slide1_title7 = document.querySelector(".list-slide1-title7");
  list_slide1_title7.innerHTML = `
    <img src="img/slide/${item.img}" alt="">
            <p>${item.name}</p>
            <p>
            ${item.detail}
            </p>
  `;
}

// Categories
servicesAPI = "http://localhost:3000/services";

function start() {
  getCourses(services);
}
start();

function getCourses(callback) {
  fetch(servicesAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}
function services(courses) {
  var list_slide1_title5 = document.querySelector(".list-slide1-title5");
  var html = courses.map(function (course) {
    return `
        <a href="list_services.html?services_id=${course.id}"><p>${course.name}</p></a>   
    `;
  });
  list_slide1_title5.innerHTML = html.join("");
}
