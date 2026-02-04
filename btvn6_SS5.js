let readerCardIds = [];
    let readerNames = [];
    let borrowedBookCodes = [];
    let overdueDays = [];
    let n = parseInt(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));

    for (let i = 0; i < n; i++) {
        let cardId, name, books, days;

        do {
            cardId = prompt("Nhập mã thẻ bạn đọc thứ " + (i + 1) + ":");
        } while (cardId === "" || readerCardIds.includes(cardId));

        do {
            name = prompt("Nhập tên bạn đọc thứ " + (i + 1) + ":");
        } while (name === "");

        books = prompt("Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):");
        do {
            days = parseInt(prompt("Nhập số ngày quá hạn:"));
        } while (isNaN(days) || days < 0);

        readerCardIds.push(cardId);
        readerNames.push(name);
        borrowedBookCodes.push(books);
        overdueDays.push(days);
    }
    console.log(`Danh sách bạn đọc quá hạn (${readerCardIds.length} người):`);

    for (let i = 0; i < readerCardIds.length; i++) {
        console.log(
            `${i + 1}. Mã thẻ: ${readerCardIds[i]} | ` +
            `Tên: ${readerNames[i]} | ` +
            `Sách đang mượn: ${borrowedBookCodes[i]} | ` +
            `Quá hạn: ${overdueDays[i]} ngày`
        );
    }

    let count10 = 0;
    for (let i = 0; i < overdueDays.length; i++) {
        if (overdueDays[i] >= 10) {
            count10++;
        }
    }
    console.log(`\nTổng số bạn đọc quá hạn ≥ 10 ngày: ${count10} người`);
    console.log("\nCác bạn đọc đang mượn cả sách JS* và PYT*:");
    for (let i = 0; i < borrowedBookCodes.length; i++) {
        let codes = borrowedBookCodes[i].toUpperCase();
        if (codes.includes("JS") && codes.includes("PYT")) {
            console.log(readerCardIds[i]);
        }
    }

    let maxIndex = 0;
    for (let i = 1; i < overdueDays.length; i++) {
        if (overdueDays[i] > overdueDays[maxIndex]) {
            maxIndex = i;
        }
    }
    console.log(
        `\nBạn đọc có số ngày quá hạn cao nhất: ` +
        `${readerNames[maxIndex]} (${overdueDays[maxIndex]} ngày)`
    );

    let count = 0;
    for (let i = 0; i < overdueDays.length; i++) {
        if (overdueDays[i] >= 7) {
            count++;
        }
    }
    console.log("");
    if (count === 0) {
        console.log("Tình hình trả sách hôm nay khá tốt!");
    } else if (count <= 4) {
        console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
    } else {
        console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
    }