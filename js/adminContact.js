var adminContactAPI = "http://localhost:3000/contact";

function start() {
  getAdminContact(renderAdminContact);
}
start();

function getAdminContact(callback) {
  fetch(adminContactAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

function uploatAdminContact(id, data, callback) {
  var options = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };
  fetch(adminContactAPI + "/" + id, options)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

function renderAdminContact(contacts) {
  const admin_Services = document.querySelector(".admin-Services");
  // Nếu contacts là mảng thì lấy phần tử đầu tiên
  if (Array.isArray(contacts)) contacts = contacts[0];
  const html = `               
                <div class="admin-contact">
              <div>
                <p>Phone</p>
                <textarea
                  id="about_phone"
                  name="content"
                  rows="5"
                  cols="50"
                >${contacts.phone}</textarea>
                
              </div>
              <div>
                <p>Email</p>
                <textarea
                  id="about_email"
                  name="content"
                  rows="5"
                  cols="50"
                >${contacts.email}</textarea>
              </div>
            </div>
            <p>AddRess</p>
            <textarea
              id="about_address"
              name="content"
              rows="5"
              cols="50"
            >${contacts.address}</textarea>

            <div class="admin-ServicesInput">
              <button id="categories" onclick="handleUploatCourses(${contacts.id},'${contacts.phone}','${contacts.email}','${contacts.address}')">Cập Nhật</button>
            </div>
           
  
    `;

  admin_Services.innerHTML = html;
}

function handleUploatCourses(id, phone, email, address) {
  var phone = document.getElementById("about_phone").value;
  var email = document.getElementById("about_email").value;
  var address = document.getElementById("about_address").value;

  var uploadData = {
    phone: phone,
    email: email,
    address: address,
  };
  uploatAdminContact(id, uploadData, function () {
    alert("Cập nhật thành công!");
    getAdminContact(renderAdminContact);
  });
}
