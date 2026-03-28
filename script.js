// pindah halaman
function show(id) {
    document.querySelector(".menu").classList.add("hidden"); // sembunyikan menu utama
    document.querySelector("h1").classList.add("hidden"); // sembunyikan judul
    document.getElementById(id).classList.remove("hidden"); // tampilkan halaman yang dipilih
}

// kembali ke menu
function back() {
    document.querySelectorAll(".box").forEach(b => b.classList.add("hidden")); // sembunyikan semua halaman
    document.querySelector(".menu").classList.remove("hidden"); // tampilkan menu lagi
    document.querySelector("h1").classList.remove("hidden"); // tampilkan judul lagi
}

// ===== BILANGAN PRIMA =====
function cekPrima() {
    let n = document.getElementById("primaInput").value; // ambil nilai input
    let prima = true; // anggap awalnya prima

    if (n <= 1) prima = false; // kalau <=1 langsung bukan prima

    for (let i = 2; i < n; i++) { // loop untuk cek pembagi
        if (n % i == 0) { // kalau habis dibagi
            prima = false; // berarti bukan prima
            break; // hentikan loop
        }
    }

    // tampilkan hasil
    document.getElementById("hasilPrima").innerText =
        prima ? "bilangan prima" : "bukan bilangan prima";
}

// ===== PALINDROM =====
function cekPalindrom() {
    let kata = document.getElementById("kata").value; // ambil input

    let balik = kata.split('').reverse().join(''); // balik kata

    // bandingkan asli vs balik
    document.getElementById("hasilPalindrom").innerText =
        kata === balik ? "palindrom" : "bukan palindrom";
}

// ===== FAKTORIAL =====
function hitungFaktorial() {
    let n = document.getElementById("faktorialInput").value; // ambil angka
    let hasil = 1; // nilai awal faktorial

    for (let i = 1; i <= n; i++) { // loop dari 1 sampai n
        hasil *= i; // dikali terus
    }

    // tampilkan hasil
    document.getElementById("hasilFaktorial").innerText = hasil;
}