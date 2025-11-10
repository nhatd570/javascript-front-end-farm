const ordersAPI = "http://localhost:3000/orders";
const oderDetailAPI = "http://localhost:3000/order_details";
const APIOrderStatus = "http://localhost:3000/orders_status";
const APIProduct = "http://localhost:3000/products";

// Biến toàn cục để lưu trữ dữ liệu trạng thái
let ORDERS_STATUSES = [];
let PRODUCT = [];

async function getProduct() {
  const res = await fetch(APIProduct);
  return res.json();
}

function UploatOrders(id, data, callback) {
  var option = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };
  fetch(ordersAPI + "/" + id, option)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}
function handleUploatCourses() {
  var id = document.getElementById("customer-id-display").value;
  var name = document.getElementById("customer-name-input").value;
  var email = document.getElementById("customer-email-input").value;
  var phone = document.getElementById("customer-phone-input").value;
  var status = parseInt(document.getElementById("orderStatus").value);
  var address = document.getElementById("customer-address-input").value;

  var uploadData = {
    customer_name: name,
    customer_address: address,
    customer_email: email,
    customer_phone_number: phone,
    ordersStatus_id: status,
  };
  UploatOrders(id, uploadData, function () {
    alert("Cập nhật thành công!");
  });
}
function getProductName(id) {
  const product = PRODUCT.find((s) => s.id == id);

  // 💡 Trả về đối tượng chứa cả name VÀ image (key 'img' từ JSON)
  return product
    ? { name: product.name, image: product.image }
    : { name: "N/A", image: "default.png" }; // Lưu ý: chỉ cần tên file ảnh nếu bạn thêm đường dẫn sau
}
// --- HÀM HỖ TRỢ TRẠNG THÁI (Lấy từ các phiên trước) ---
async function getOrderStatus() {
  const response = await fetch(APIOrderStatus);
  return response.json();
}

function getStatusName(id) {
  const status = ORDERS_STATUSES.find((s) => s.id == id);
  return status ? status.status : "N/A";
}
function getOrderIdFromUrl() {
  const param = new URLSearchParams(window.location.search);
  // Lấy giá trị orderId và chuyển nó thành chuỗi (để khớp với ID trong JSON server)
  return param.get("orderId");
}
// 2. Hàm xử lý Dữ Liệu và Hiển Thị
// Hàm này sẽ nhận ID, tìm và hiển thị tất cả dữ liệu liên quan.
// Giả sử: const fullData = { orders: [...], order_details: [...] };
// (Bạn sẽ cần phải fetch toàn bộ dữ liệu này hoặc gọi riêng từng API endpoint nếu cần)
function displayOrderDetails(fullData) {
  const targetOrderId = getOrderIdFromUrl();
  if (!targetOrderId) {
    document.querySelector(".shopingCart_Detail").innerHTML =
      "<p>Không tìm thấy ID đơn hàng.</p>";
  }
  // 2A. Lọc thông tin đơn hàng và khách hàng (orders)
  const orderInfo = fullData.orders.find((order) => order.id === targetOrderId);
  // 2B.Lọc thông tin cho tiết sản phẩm(order_detail)
  //Lưu ý: order_id và order_detail là số, nên cần parse targetOrderId
  const details = fullData.order_details.filter(
    (detail) => detail.order_id == targetOrderId
  );
  // 3. Hiển thị thông tin Khách hàng/Đơn hàng (Phần trên)
  renderCustomerDetail(orderInfo);
  // 4. Hiển thị bảng Chi tiết Sản phẩm (Phần dưới)
  renderProductDetailsTable(details);
}

// 3. Hàm renderCustomerDetail(order) (Phần trên)
function renderCustomerDetail(order) {
  if (!order) return;

  // Gán ID đơn hàng (Hiển thị)
  document.getElementById("customer-id-display").value = order.id;

  // Gán các giá trị input
  document.getElementById("customer-name-input").value = order.customer_name;
  document.getElementById("customer-email-input").value = order.customer_email;
  document.getElementById("customer-phone-input").value =
    order.customer_phone_number;
  document.getElementById("customer-address-input").value =
    order.customer_address;

  // Gán giá trị cho Select/Dropdown Status
  document.getElementById("orderStatus").value = order.ordersStatus_id;
}

//Chưa chỉnh sửa xong
//4. Hàm renderProductDetailsTable(details) (Phần dưới)
//Hàm này tạo HTML cho bảng Chi Tiết Đơn Hàng.
function renderProductDetailsTable(details) {
  const tbody = document.getElementById("shopingCart_Detail-slide3"); // Thay bằng ID tbody của bạn
  let stt = 1;
  let grandTotal = 0;
  let html = details
    .map((detail) => {
      const subtotal = detail.quantity * detail.unit_price;
      // 💡 CỘNG VÀO TỔNG CỘNG
      grandTotal += subtotal;
      // 💡 GỌI HÀM TRA CỨU ĐÃ TRẢ VỀ OBJECT
      const productNameInfo = getProductName(detail.product_id);

      return `
            <tr>
                      <td>${stt++}</td>
                      <td><img src="img/product/${
                        productNameInfo.image
                      }" alt="${
        productNameInfo.name
      }" style="width: 50px; height: 50px;" /></td>
                      <td>${productNameInfo.name}</td>
                      <td>$${detail.unit_price}</td>
                      <td>${detail.quantity}</td>
                      <td>$${subtotal}</td>
                  </tr>
            
          `;
    })
    .join("");
  document.getElementById("total").innerHTML = grandTotal;
  tbody.innerHTML = html;
}

// Hàm khởi chạy chính (sử dụng async/await)
async function fetchAllDataAndStart() {
  try {
    // 1. Tải dữ liệu trạng thái trước
    ORDERS_STATUSES = await getOrderStatus();
    PRODUCT = await getProduct();
    // 2. Tải dữ liệu Đơn hàng và Chi tiết (chạy song song)
    const [ordersRes, detailsRes] = await Promise.all([
      fetch(ordersAPI),
      fetch(oderDetailAPI),
    ]);

    const ordersData = await ordersRes.json();
    const detailsData = await detailsRes.json();

    const fullData = {
      orders: ordersData,
      order_details: detailsData,
    };

    // 3. Bắt đầu hiển thị
    displayOrderDetails(fullData);
  } catch (error) {
    console.error("Lỗi khi tải dữ liệu:", error);
    document.querySelector(".shopingCart_Detail").innerHTML =
      "<p>Đã xảy ra lỗi khi tải dữ liệu từ server.</p>";
  }
}

// Gọi hàm này khi trang load
document.addEventListener("DOMContentLoaded", fetchAllDataAndStart);
