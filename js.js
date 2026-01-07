// // 1. Lấy "màn hình" máy tính để chúng ta có thể thay đổi chữ trên đó
// var manHinh = document.getElementById("display");
// var ketQuaTruocDo = 0;

// // 2. Hàm này chạy khi bạn bấm vào các nút số hoặc phép tính
// function append(kyTu) {
//   // Nếu màn hình đang là số 0, thì xóa số 0 đi rồi mới viết số mới
//   if (manHinh.value === "0") {
//     manHinh.value = kyTu;
//   } else {
//     // Ngược lại thì viết nối tiếp vào (ví dụ đang có số 1, bấm thêm số 2 sẽ thành 12)
//     manHinh.value = manHinh.value + kyTu;
//   }
// }

// // 3. Hàm này chạy khi bấm nút "AC" (Xóa sạch)
// function clearDisplay() {
//   manHinh.value = "0";
// }

// // 4. Hàm quan trọng nhất: Tính kết quả khi bấm dấu "="
// function calculate() {
//   try {
//     // Lấy nội dung đang có trên màn hình
//     let bieuThuc = manHinh.value;

//     // Thay thế các ký hiệu hiển thị sang ký hiệu mà máy tính hiểu được
//     // Máy tính hiểu * là nhân, / là chia
//     bieuThuc = bieuThuc.replace(/÷/g, "/");
//     bieuThuc = bieuThuc.replace(/×/g, "*");

//     // Dùng lệnh eval() - đây là lệnh "thần kỳ" giúp máy tính tự tính toán chuỗi chữ
//     // Ví dụ: eval("2 + 2") sẽ cho ra kết quả là 4
//     let ketQua = eval(bieuThuc);

//     // Lưu lại kết quả để dùng cho nút "Ans" sau này
//     ketQuaTruocDo = ketQua;

//     // Hiển thị kết quả lên màn hình
//     manHinh.value = ketQua;
//   } catch (error) {
//     // Nếu người dùng bấm sai (ví dụ: 5++5), máy báo Lỗi
//     manHinh.value = "Lỗi rồi!";

//     // Sau 1 giây thì tự xóa chữ "Lỗi" để dùng tiếp
//     setTimeout(clearDisplay, 1000);
//   }
// }

// // 5. Hàm lấy lại kết quả cũ (Ans)
// function ans() {
//   append(ketQuaTruocDo);
// }

let manHinh = document.getElementById("display");

function append(kyTu) {
  if (manHinh.value === "0") {
    manHinh.value = kyTu;
  } else {
    manHinh.value += kyTu;
  }
}

function clearDisplay() {
  manHinh.value = 0;
}

function calculate() {
  try {
    let bieuThuc = manHinh.value;
    manHinh.value = eval(bieuThuc);
  } catch (error) {
    manHinh.value = "Looix roi";
  }
}
