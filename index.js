// 1.Buat progragram menentukan predikat nilai
console.log("1.Buat progragram menentukan predikat nilai");

let nilai = 80

if (nilai >= 100) {
    console.log("Nilai A");
} else if (nilai >= 90) {
    console.log("Nilai B");
}else if (nilai >= 80) {
    console.log("Nilai B-");
}else if (nilai >= 70) {
    console.log("Nilai C");
}

// 2.Buat loop daftar siswa
console.log("2.Buat loop daftar siswa");

let siswa = ["Galang", "Rizal", "Sakha", "Arbi"];

for (let i = 0; i < siswa.length; i++) {
  console.log("Siswa ke-" + (i + 1) + ": " + siswa[i]);
}


//3.Gunakan switch untuk menu aplikasi
console.log("3.Gunakan switch untuk menu aplikasi");

let pilihan = 2; 

switch (pilihan) {
  case 1:
    console.log("GoRide - Pesan ojek online");
    break;

  case 2:
    console.log("GoCar - Pesan mobil online");
    break;

  case 3:
    console.log("GoFood - Pesan makanan");
    break;

  case 4:
    console.log("GoSend - Kirim barang");
    break;

  case 5:
    console.log("GoMart - Belanja kebutuhan harian");
    break;

  default:
    console.log("Menu tidak tersedia");
}
