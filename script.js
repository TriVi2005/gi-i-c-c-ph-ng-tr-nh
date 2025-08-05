function giaiPhuongTrìnhBac1(a, b) {
    console.log(`phương trình có dạng: ${a}x + ${b} =0`);



    if (a == 0) {
        if (b == 0) {
            console.log(`phuong trình vô số nghiệm`);
        } else {
            console.log(`phuong trình vô nghiệm`);

        }
    } else {
        const result = -b / a
        console.log(`phuong trình có 1 nghiệm duy nhất: x =${-b}/${a} = ${result}`);
    }
}


giaiPhuongTrìnhBac1(-1, -2)



function giaiPhuongTrìnhBac2(a, b, c) {
    console.log(`phương trình có dạng: ${a}x^2x + (${b}x) + (${c}) = 0`);

    if (a == 0) {
        console.log("vì a = 0 nên trở thành phương trình bậc nhất:");
        giaiPhuongTrìnhBac1(b, c);
    }
    else {
        // tính delta
        const delta = b * b - 4 * a * c;
        
       
        console.log(`delta = ${b}^2 - 4*${a}*${c} = ${delta}`);

        if (delta > 0) {
            const sqrtDelta = Math.sqrt(delta);
            const x1 = (-b - sqrtDelta) / (2 * a);
            const x2 = (-b + sqrtDelta) / (2 * a);
            console.log("phương trình có 2 nghiệm phân biệt:");
            console.log(`x1 = ${x1}`);
            console.log(`x2 = ${x2}`);
        } else if (delta == 0) {
            const x = -b / (2 * a);
            console.log("phương trình có nghiệm kép:");
            console.log(`x = ${x}`);
        } else {
            console.log("phương trình vô nghiệm (delta < 0)");
        }
    }
}

giaiPhuongTrìnhBac2(1, -49, -50);

function kiemTraNamNhuan(nam) {
    if (nam % 4 == 0 && nam % 100 != 0 || nam % 400 == 0) {
        console.log(`${nam} là năm nhuận`);

    }
    else {
        console.log(`${nam} không phải là năm nhuận`);

    }
}

kiemTraNamNhuan(2000);

function tinhCanChi(nam){
    var danhSachCan = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];
var danhSachChi = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];


var viTriCan = nam % 10;
var viTriChi = nam % 12;

var tenCan = danhSachCan[viTriCan];
var tenChi = danhSachChi[viTriChi];

console.log("Năm " + nam + " là năm " + tenCan + " " + tenChi);

}
tinhCanChi(2005);

function tinhThuTrongTuan(ngay, thang, nam) {
    if (thang < 3) {
        thang += 12;
        nam -= 1;
    }

    let q = ngay;
    let m = thang;
    let K = nam % 100;
    let J = Math.floor(nam / 100);

    let h = (q + Math.floor((13 * (m + 1)) / 5) + K + Math.floor(K / 4) + Math.floor(J / 4) + 5 * J) % 7;

    let cacThu = ["Thứ Bảy", "Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu"];

    return cacThu[h];
}
let ngay = 2;
let thang = 8;
let nam = 2025;

console.log(`Ngày ${ngay}/${thang}/${nam} là ${tinhThuTrongTuan(ngay, thang, nam)}`);

function timUCLN(a, b) {
    console.log(`Tìm ƯCLN của ${a} và ${b}:`);
    while (b !== 0) {
        let du = a % b;
        console.log(`${a} % ${b} = ${du}`);
        a = b;
        b = du;
    }
    console.log(`=> Ước chung lớn nhất là: ${a}`);
    return a;
}

timUCLN(56, 40);

function timBCNN(a, b) {
    console.log(`Tìm BCNN của ${a} và ${b}:`);

    let x = a;
    let y = b;

    while (x !== y) {
        if (x < y) {
            x += a;
        } else {
            y += b;
        }
    }

    console.log(`BCNN(${a}, ${b}) = ${x}`);
    return x;
}
timBCNN(56, 40);

function laSoNguyenTo(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function inDaySoNguyenTo(n) {
    let result = [];
    for (let i = 2; i <= n; i++) {
        if (laSoNguyenTo(i)) {
            result.push(i);
        }
    }
    console.log(`Các số nguyên tố từ 2 đến ${n} là:\n${result.join(' ')}`);
}

inDaySoNguyenTo(500);
