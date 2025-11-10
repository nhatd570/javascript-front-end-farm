var APIOrder = "http://localhost:3000/orders";
var APIOrderDetails = "http://localhost:3000/order_details";

var demsp = 0;
var arr = [];
function them(id, name, image, price) {
  // shopingCart.js, Dòng 4 (Đã sửa lỗi)
  const inputElement = document.getElementById("shopQuantity");

  // Kiểm tra: Nếu phần tử tồn tại, lấy giá trị. Nếu không, đặt mặc định là 1.
  let shopQuantity;
  if (inputElement) {
    shopQuantity = parseInt(inputElement.value);
  } else {
    // Phần tử không tìm thấy, đặt giá trị an toàn
    shopQuantity = 1;
  }

  var dacosanpham = false;
  for (let i = 0; i < arr.length; i++) {
    var sp = arr[i];
    if (sp[0] == id) {
      sp[4] += shopQuantity; // Nên cộng với shopQuantity, không phải chỉ +1
      dacosanpham = true;
      break; // Thêm break để dừng vòng lặp sau khi tìm thấy
    }
  }

  if (dacosanpham == false) {
    arr.push([id, name, image, price, shopQuantity]);
  }

  document.querySelector(".nav1-tital5 a span").innerHTML = arr.length;
  console.log(arr);
  //get data
  localStorage.setItem("cart", JSON.stringify(arr));
}
showShop();
function showShop() {
  var tbody = document.getElementById("tbody");
  // 2. LẤY DỮ LIỆU TỪ LOCAL STORAGE (ĐÃ SỬA LỖI)
  // cartData đã là MẢNG JS sau lần parse đầu tiên, không cần parse lại.
  const cartString = localStorage.getItem("cart"); // Lấy chuỗi JSON (hoặc null)

  if (cartString) {
    // Chỉ parse khi chuỗi tồn tại
    arr = JSON.parse(cartString);
  }
  // Khai báo mảng để chứa các chuỗi HTML
  let strArray = [];
  for (let i = 0; i < arr.length; i++) {
    var sp = arr[i];

    // SỬA LỖI: dùng sp[4] cho số lượng thay vì sp[5]
    // SỬA LỖI: gán giá trị số lượng vào thuộc tính value của input
    const row = `
            <tr id="giohang">
              <td>
                <img src="img/product/${sp[2]}" alt="${sp[1]}">
                <p onclick="xoa(${sp[0]})">Xóa</p>
              </td>
              <td id="nameProduct">${sp[1]}</td>
              <td><input type="number" 
                         id="quantity"
                         value="${sp[4]}" 
                         min="1" 
                         data-id="${sp[0]}"
                         onchange="capNhatSoLuong(${sp[0]}, this)"></td>
              <td id="unit_price">${sp[3]}</td>
            </tr>
        `;
    strArray.push(row); // Thêm chuỗi HTML vào mảng
  }
  // 4. Chèn toàn bộ chuỗi HTML vào tbody
  // SỬA LỖI: Dùng .join("") trên mảng strArray
  tbody.innerHTML = strArray.join("");
  tongdonhang();
}
function xoa(id) {
  // 1. Lấy dữ liệu từ giỏ hàng LocationStorage.
  const cartString = localStorage.getItem("cart");
  // Đảm bảo dữ liệu tồn tại và là một mảng.
  let arr = cartString ? JSON.parse(cartString) : [];
  // 2. TÌM và LỌC BỎ sản phẩm có id khớp
  // Tạo ra một mảng mới chỉ chứa các sản phẩm có chứ  ID khác với ID cần xóa.
  const newArr = arr.filter(function (item) {
    //item[0] là ID sản phẩm
    return item[0] != id;
  });
  // 3. LƯU MẢNG MỚI(đã xóa sản phẩm) vào localStorage.
  localStorage.setItem("cart", JSON.stringify(newArr));
  // 4. CẬP NHẬT GIAO DIỆN
  showShop();
  tongdonhang();
}

function capNhatSoLuong(id, inputElement) {
  // 1. Lấy giá trị mới từ input và đảm bảo nó hợp lệ
  let newQuantity = parseInt(inputElement.value);

  // Đảm bảo số lượng tối thiểu là 1
  if (isNaN(newQuantity) || newQuantity < 1) {
    newQuantity = 1;
    inputElement.value = 1; // Đặt lại giá trị trên giao diện
  }

  // 2. Lấy dữ liệu giỏ hàng hiện tại (Đảm bảo arr luôn được cập nhật từ localStorage)
  const cartString = localStorage.getItem("cart");
  let currentArr = cartString ? JSON.parse(cartString) : [];

  // 3. Tìm và cập nhật số lượng trong mảng
  for (let i = 0; i < currentArr.length; i++) {
    // currentArr[i][0] là ID sản phẩm
    if (currentArr[i][0] == id) {
      // currentArr[i][4] là vị trí lưu số lượng
      currentArr[i][4] = newQuantity;
      break;
    }
  }

  // 4. LƯU MẢNG ĐÃ CẬP NHẬT vào LocalStorage
  localStorage.setItem("cart", JSON.stringify(currentArr));

  // 5. Tính lại tổng đơn hàng ngay lập tức
  tongdonhang();
}

function tongdonhang() {
  var tableBody_giohang = document.getElementById("tbody");
  // Lấy tất cả các hàng <tr> bên trong phần tử cha đó
  var tr_giohang = tableBody_giohang.getElementsByTagName("tr");
  tong = 0;
  for (let i = 0; i < tr_giohang.length; i++) {
    var td_giohang = tr_giohang[i].getElementsByTagName("td");
    // Đảm bảo đủ 4 cột(index 0 1 2 3) để truy cập
    if (td_giohang.length < 4) continue;

    // 1. Lấy số lượng(index cột 2)
    // Số lượng thường nằm trong thẻ <input>
    var soLuongInput = td_giohang[2].querySelector("input");
    // Lấy value từ input parseInt và mặc định =0 nếu nó không phải là số
    var soLuong = soLuongInput ? parseInt(soLuongInput.value) || 0 : 0;

    // --- 2. Lấy Đơn giá (Cột index 3) ---
    // Lấy nội dung text, loại bỏ mọi ký tự không phải số và dấu chấm thập phân
    var donGiaText = td_giohang[3].innerText.replace(/[^\d.]/g, "");
    var donGia = parseFloat(donGiaText) || 0;

    // Tính tổng tiền cho mặt hàng và cộng dồn
    var ttien = soLuong * donGia;
    tong += ttien;
  }
  // 3. Cập nhật tổng đơn hàng lên giao diện
  // Sử dụng toLocaleString để hiển thị số dễ đọc (ví dụ: 100,000)
  document.getElementById("tongdonhang").innerHTML =
    "$" + tong.toLocaleString("vi-VN");
}

async function processOrder(orderData, orderDetailsArray) {
  // 1. Gửi Đơn hàng (ORDERS) và lấy ID
  let newOrderId;
  try {
    const orderResponse = await fetch(APIOrder, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    });

    if (!orderResponse.ok) {
      throw new Error("Lỗi khi tạo đơn hàng.");
    }

    const newOrder = await orderResponse.json();
    // LẤY ID TỰ ĐỘNG TỪ JSON SERVER
    newOrderId = newOrder.id;
  } catch (error) {
    console.error("Lỗi API Đơn hàng:", error);
    alert("Đã xảy ra lỗi khi tạo đơn hàng chính. Vui lòng kiểm tra server.");
    return;
  }

  // 2. Gửi Chi tiết Đơn hàng (ORDER_DETAILS)
  // Thêm order_id vào mỗi chi tiết
  const finalDetails = orderDetailsArray.map((detail) => ({
    ...detail,
    order_id: newOrderId, // Gán ID vừa nhận được
  }));

  try {
    // Gửi từng item lên /order_details
    const detailPromises = finalDetails.map((detail) =>
      fetch(APIOrderDetails, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(detail),
      })
    );

    await Promise.all(detailPromises);

    // 3. Hoàn tất
    localStorage.removeItem("cart"); // Xóa giỏ hàng
    alert(`Đơn hàng #${newOrderId} đã được đặt thành công!`);
    window.location.href = "index.html"; // Chuyển hướng về trang chủ
  } catch (error) {
    console.error("Lỗi API Chi tiết đơn hàng:", error);
    alert(
      "Đã tạo đơn hàng chính nhưng lỗi khi lưu chi tiết. Vui lòng kiểm tra server."
    );
  }
}

function pay() {
  // 1. Lấy dữ liệu từ giỏ hàng LocationStorage.
  const cartString = localStorage.getItem("cart");
  let arr = cartString ? JSON.parse(cartString) : [];

  // Kiểm tra giỏ hàng rỗng
  if (arr.length === 0) {
    alert("Giỏ hàng rỗng, vui lòng thêm sản phẩm.");
    return;
  }

  // orders (Lấy thông tin khách hàng)
  var name = document.getElementById("nameCustumer").value;
  var phone = document.getElementById("PhoneCustumer").value;
  var address = document.getElementById("addressCustumer").value;
  var email = document.getElementById("emailCustumer").value;
  // Kiểm tra đầu vào
  if (!name || !phone || !address || !email) {
    alert("Vui lòng điền đầy đủ thông tin khách hàng.");
    return;
  }

  // Dữ liệu cho API /orders
  const orderData = {
    customer_name: name,
    customer_phone_number: phone,
    customer_address: address,
    customer_email: email,
    created_date: new Date().toISOString().split("T")[0],
    ordersStatus_id: 1, // Giả định 1 là trạng thái Khởi tạo/Pending
  };

  // Dữ liệu chi tiết cho API /order_details
  // arr là mảng [id, name, image, price, quantity]
  const orderDetailsArray = arr.map((item) => {
    return {
      product_id: parseInt(item[0]), // ID sản phẩm (cột 0)
      quantity: parseInt(item[4]), // Số lượng (cột 4)
      unit_price: parseFloat(item[3]), // Giá bán (cột 3)
    };
  });

  // Bắt đầu quy trình gửi API
  processOrder(orderData, orderDetailsArray);
}
