let danhSachTraMuon = [];
        let soLuong = parseInt(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?"));
        for (let i = 0; i < soLuong; i++) {
            let tenSach = prompt("Nhập tên cuốn sách bị trả muộn thứ " + (i + 1) + ":");
            danhSachTraMuon.push(tenSach);
        }
        console.log("Tổng số sách bị trả muộn: " + danhSachTraMuon.length);
        console.log("Danh sách sách bị trả muộn:");
        for (let i = 0; i < danhSachTraMuon.length; i++) {
            console.log((i + 1) + ". " + danhSachTraMuon[i]);
        }
        let dem = 0;
        for (let i = 0; i < danhSachTraMuon.length; i++) {
            if (danhSachTraMuon[i].length > 20) {
                dem++;
            }
        }
        console.log("Số lượng sách có tên dài hơn 20 ký tự: " + dem);