let namaguru = ["pak budi", "pak mirza", "pak jokowi", "prabowo"];
namaguru.push("pak dahlan","pak zaky","bu bila");
namaguru.shift();//ngapus data yang awal
namaguru.pop();//ngapus data yang akhir
// document.write(namaguru);
console.log(namaguru);



let siswa = ["ucup", "otong", "dudung", "dedeh"];
siswa.push("mamat","jajang","ujang");
siswa.shift();
siswa.pop();
// document.write("<br>" + siswa + "<br>");
console.log(siswa);

let saldoawal = 1000000;
let saldotambahan = 250000;
let hutang = 50000;
let saldoakhir = saldoawal + saldotambahan - hutang;
document.write("<br><br>saldo awal saya aadalah : " + saldoawal);
document.write("<br>saldo tambahan saya adalah : " + saldotambahan);
document.write("<br>hutang saya adalah : " + hutang);
document.write("<br>jadi saldo akhir saya adalah : " + saldoakhir + "<br><br>");





const name = {
    nama: "azril",
    kelas: "10",
    sekolah: "smk ti bazma",
    alamat: "sukabumi",
    nis: "123456",
    hobi: "renang dan main bola",
    kontak: "081563549274",
    jurusan: "sistem infomasi jaringan dan aplikasi",
    citacita: "programer"
};

document.write("<h3>introduce</h3>");
document.write(`nama saya ${name.nama}, saya kelas ${name.kelas}, saya sekolah di ${name.sekolah}, alamat saya adalah ${name.alamat}, nis saya ${name.nis}, hobi saya adalah ${name.hobi}, nomer saya ${name.kontak}, jurusan saya yaitu ${name.jurusan}, cita-cita saya adalah ${name.citacita}`);


name.alamat = "sukabumi";
document.write("<h3>alamat saya adalah</h3>");
document.write(`alamat saya di ${name.alamat} <br></br>`);


name.hobi = "main game";
document.write("<h3>hobi saya adalah</h3>");
document.write(`hobi saya adalah ${name.hobi} <br></br>`);

delete name.kontak
document.write("<h3>kontak saya adalah</h3>");
document.write(`delete kontak saya ${name.kontak} <br></br>`);

name.hobi = "badminton dan main bola";
document.write("<h3>setelah saya ganti hobi saya jadi</h3>");
document.write(`hobi saya adalah ${name.hobi} <br></br>`);

document.write("<h3>test siswa sekarang</h3>");
document.write(JSON.stringify(name, null, 2));