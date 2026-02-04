let booksId = [];
        let booksName = [];
        let bookStatus = [];
        let n = parseInt(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));
        for (let i = 0; i < n; i++) {
            let id = "";
            while (id === "") {
                id = prompt("Nhập mã sách thứ " + (i + 1) + ":");
            }
            let name = "";
            while (name === "") {
                name = prompt("Nhập tên sách thứ " + (i + 1) + ":");
            }

            let statusChoice;
            let status = "";
            do {
                statusChoice = prompt(
                    "Chọn tình trạng ban đầu:\n" +
                    "1. Hỏng nhẹ\n" +
                    "2. Hỏng nặng\n" +
                    "3. Cần sửa gấp"
                );
                if (statusChoice === "1") status = "Hỏng nhẹ";
                else if (statusChoice === "2") status = "Hỏng nặng";
                else if (statusChoice === "3") status = "Cần sửa gấp";
            } while (status === "");

            booksId.push(id);
            booksName.push(name);
            bookStatus.push(status);
        }
        console.log("Danh sách hiện tại (" + booksId.length + " cuốn):");
        for (let i = 0; i < booksId.length; i++) {
            console.log((i + 1) + ". " + booksId[i] + " - " + booksName[i] + " - " + bookStatus[i]);
        }
        let choice;
        do {
            choice = prompt(
                "Bạn muốn làm gì?\n" +
                "1. Sửa tình trạng sách\n" +
                "2. Loại bỏ (xóa) sách\n" +
                "0. Kết thúc và in báo cáo"
            );
            if (choice === "1") {
                let editId = prompt("Nhập mã sách cần sửa:");
                let index = -1;

                for (let i = 0; i < booksId.length; i++) {
                    if (booksId[i] === editId) {
                        index = i;
                        break;
                    }
                }
                if (index === -1) {
                    alert("Không tìm thấy sách!");
                } else {
                    let newStatus = "";
                    let s;
                    do {
                        s = prompt(
                            "Chọn tình trạng mới:\n" +
                            "1. Hỏng nhẹ\n" +
                            "2. Hỏng nặng\n" +
                            "3. Cần sửa gấp\n" +
                            "4. Đã sửa xong\n" +
                            "5. Loại bỏ"
                        );
                        if (s === "1") newStatus = "Hỏng nhẹ";
                        else if (s === "2") newStatus = "Hỏng nặng";
                        else if (s === "3") newStatus = "Cần sửa gấp";
                        else if (s === "4") newStatus = "Đã sửa xong";
                        else if (s === "5") newStatus = "Loại bỏ";
                    } while (newStatus === "");
                    bookStatus[index] = newStatus;
                }
            }
            else if (choice === "2") {
                let delId = prompt("Nhập mã sách cần xóa:");
                let index = -1;

                for (let i = 0; i < booksId.length; i++) {
                    if (booksId[i] === delId) {
                        index = i;
                        break;
                    }
                }
                if (index === -1) {
                    alert("Không tìm thấy sách!");
                } else {
                    booksId.splice(index, 1);
                    booksName.splice(index, 1);
                    bookStatus.splice(index, 1);
                }
            }
            if (choice !== "0") {
                console.log("Danh sách hiện tại (" + booksId.length + " cuốn):");
                for (let i = 0; i < booksId.length; i++) {
                    console.log((i + 1) + ". " + booksId[i] + " - " + booksName[i] + " - " + bookStatus[i]);
                }
            }

        } while (choice !== "0");
        let fixedCount = 0;
        let removedCount = 0;

        for (let i = 0; i < bookStatus.length; i++) {
            if (bookStatus[i] === "Đã sửa xong") fixedCount++;
            if (bookStatus[i] === "Loại bỏ") removedCount++;
        }
        console.log("=== BÁO CÁO CUỐI ===");
        console.log("Tổng số sách còn lại: " + booksId.length);
        console.log("Số sách đã sửa xong: " + fixedCount);
        console.log("Số sách loại bỏ: " + removedCount);

        if (booksId.length > 0) {
            console.log("Danh sách sách còn lại:");
            for (let i = 0; i < booksId.length; i++) {
                console.log((i + 1) + ". " + booksId[i] + " - " + booksName[i] + " - " + bookStatus[i]);
            }
        } else {
            console.log("Không còn sách nào trong danh sách.");
        }