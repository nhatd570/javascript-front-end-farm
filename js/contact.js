var contactAPI = "http://localhost:3000/contact";

function start() {
  getContact(renderContact);
}
start();

function getContact(callback) {
  fetch(contactAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

function renderContact(contacts) {
  var contact_slide10 = document.querySelector(".contact-slide10");

  // Lấy phần tử đầu tiên trong mảng
  const contact = contacts[0];

  contact_slide10.innerHTML = `
            <div class="contact-slide5">
              <img src="img/icon/phone1.png" alt="" />
              <p>${contact.phone}</p>
            </div>
            <div class="contact-slide5">
              <img src="img/icon/email.png" alt="" />
              <p>${contact.email}</p>
            </div >
            <div class="contact-slide5">      
              <img src="img/icon/address.png" alt="" />
              <p>${contact.address}</p>
            </div>
     `;
}
