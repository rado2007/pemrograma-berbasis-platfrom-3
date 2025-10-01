// ===== TUGAS 3 - ARRAY =====

// 1. Buat program dengan array berisi nama 5 mahasiswa.
const namaMahasiswa = ['Budi', 'Siti', 'Ahmad', 'Dewi', 'Rina'];
console.log('Array awal:', namaMahasiswa);
console.log(''); // Menambah baris kosong untuk readability

// 2. Tampilkan semua nama menggunakan looping.
console.log('--- Menampilkan semua nama awal ---');
for (const nama of namaMahasiswa) {
    console.log(nama);
}
console.log(''); // Menambah baris kosong

// 3. Tambahkan 1 nama baru ke array menggunakan push().
console.log('--- Menambah nama baru ("Fajar") ---');
namaMahasiswa.push('Fajar');
console.log('Array setelah ditambah:', namaMahasiswa);
console.log(''); // Menambah baris kosong

// 4. Hapus nama pertama menggunakan shift().
console.log('--- Menghapus nama pertama ---');
const namaDihapus = namaMahasiswa.shift(); // shift() mengembalikan elemen yang dihapus
console.log('Nama yang dihapus:', namaDihapus);
console.log('Array setelah dihapus:', namaMahasiswa);
console.log(''); // Menambah baris kosong

// 5. Tampilkan kembali isi array setelah dimodifikasi.
console.log('--- Menampilkan semua nama setelah modifikasi ---');
for (const nama of namaMahasiswa) {
    console.log(nama);
}