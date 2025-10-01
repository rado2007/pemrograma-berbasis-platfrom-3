process.stdout.write("Masukkan nilai (0-100): ");

process.stdin.on("data", function(data) {
    let nilai = parseInt(data.toString().trim());
    let hasil;

    if (nilai >= 80 && nilai <= 100) {
        hasil = "A";
    } else if (nilai >= 69 && nilai < 80) {
        hasil = "B";
    } else if (nilai >= 60 && nilai < 69) {
        hasil = "C";
    } else if (nilai >= 50 && nilai < 60) {
        hasil = "D";
    } else if (nilai >= 0 && nilai < 50) {
        hasil = "E";
    } else {
        hasil = "Nilai tidak valid";
    }

    console.log(`Konversi huruf: ${ hasil }`);
    process.exit();
});