var APIOrders = "http://localhost:3000/orders";
var APIOrderStatus = "http://localhost:3000/orders_status";
// Biến toàn cục để lưu trữ dữ liệu trạng thái sau khi fetch
let ORDERS_STATUSES = [];
start();
// Khai báo start là hàm async
async function start() {
  try {
    // 1. Chờ (await) cho Promise trả về dữ liệu trạng thái thực tế
    ORDERS_STATUSES = await getOrderStatus();

    // 2. Sau đó mới gọi hàm lấy đơn hàng (lúc này ORDERS_STATUSES đã có dữ liệu)
    getOrder(renderAdminOrder);
  } catch (error) {
    console.error("Lỗi khi tải dữ liệu API:", error);
  }
}
function getStatusName(id) {
  const status = ORDERS_STATUSES.find((s) => s.id == id);
  return status ? status.status : "N/A";
}
// Hàm fetch API cho Trạng thái đơn hàng (trả về Promise)
function getOrderStatus() {
  return fetch(APIOrderStatus).then(function (response) {
    if (!response.ok) {
      throw new Error("Lỗi khi fetch Orders Status");
    }
    return response.json();
  });
}

function getOrder(callback) {
  fetch(APIOrders)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

function status11() {
  var status = document.querySelectorAll(".status");
  for (let i = 0; i < status.length; i++) {
    var statu = status[i];

    if (statu.textContent.trim() === "Delivered") {
      statu.style.color = " rgb(57, 237, 7)";
    } else if (statu.textContent.trim() === "Pending") {
      statu.style.color = " rgb(243, 200, 10)";
    } else if (statu.textContent.trim() === "Return") {
      statu.style.color = "red";
    } else {
      statu.style.color = "blue";
    }
  }
}

function renderAdminOrder(orders) {
  var shopingCart_tbody = document.querySelector(".shopingCart_tbody");

  var html = orders.map(function (order) {
    const statusName = getStatusName(order.ordersStatus_id);

    return `
           <tr>
              <td>${order.id}</td>
              <td>${order.customer_name}</td>
              <td>${order.customer_address}</td>
              <td>${order.customer_email}</td>
              <td>${order.customer_phone_number}</td>
              <td>${order.created_date}</td>
              <td class="status">${statusName}</td>
              <td><a href="adminShopingCartDetail.html?orderId=${order.id}">xem chi tiết>></a></td>
            </tr>
    `;
  });
  shopingCart_tbody.innerHTML = html.join("");
  status11();
}
