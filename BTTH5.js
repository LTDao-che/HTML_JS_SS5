let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let list = "";
let choice;
let newBook;
let borrowBook;
let bookPosition;
let updateBook;
do {
    choice = +prompt(`
        === QUẢN LÝ THƯ VIỆN 4.0 ===
        1. Xem danh sách
        2. Thêm sách
        3. Mượn sách (Xóa)
        4. Cập nhật tên sách
        5. Sắp xếp A-Z
        0. Thoát
        Nhập lựa chọn của bạn:
        `);
    switch (choice) {
        case 0:
            console.log("Cảm ơn bạn đã ghé thăm thư viện");
            break;
        case 1:
            list = "";
            for (let i = 0; i < books.length; i++) {
                list +=` ${i+1}.  ${books[i]}\n`;
            }
            console.log(list);
            break;
        case 2:
            newBook = prompt("Nhập tên cuốn sách mới");
            books.push(newBook);
            if(books.indexOf(newBook) !== -1){
                console.log("Đã thêm thành công!");
            }
            break;
        case 3:
            borrowBook = prompt("Nhập tên cuốn sách muốn mượn");
            bookPosition = books.indexOf(borrowBook); 
            if(bookPosition == -1){
                console.log("Không có sách này trong kho");
            }else{
                books.splice(bookPosition, 1);
                console.log(`Đã cho mượn sách ${borrowBook}`);
            }
            break;
        case 4:
            updateBook = prompt("Nhập tên cuốn sách cũ cần sửa");
            bookPosition = books.indexOf(updateBook); 
            if(bookPosition == -1){
                console.log("Không có sách này trong kho");
            }else{
                updateBook = prompt("Nhập tên cuốn sách mới");
                books.splice(bookPosition, 1, updateBook);
            }
            break;
        case 5:
            books.sort();
            console.log("Danh sách sau khi sắp xếp:");
            list = "";
            for (let i = 0; i < books.length; i++) {
                list +=` ${i+1}.  ${books[i]}\n`;
            }
            console.log(list);
            break;
        default:
            console.log("Lựa chọn không hợp lệ");

    }
} while (choice)