// Program untuk mencetak bilangan ganjil dari 1 sampai 20 menggunakan perulangan WHILE

console.log("\n--- Menggunakan Perulangan WHILE ---");


let angka = 1;


while (angka <= 20) {

    if (angka % 2 !== 0) {
        console.log(angka);
    }
}


angka++;