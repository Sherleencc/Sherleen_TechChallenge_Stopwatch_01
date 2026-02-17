let seconds = 0; // menyimpan total waktu dalam satuan detik
//variabel interval untuk menyimpan reference dari setInterval
//disimpan agar interval bisa dihentikan saat pause atau start
let interval = null; 

//mengambil elemen-elemen dari DOM agar bisa dimanipulasi
const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

//mengubah total detik menajdi format HH:MM:SS
function updateDisplay() {
    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

//menggunakan padStart agar selalu tampil dua digit
    display.textContent =
        String(hrs).padStart(2, "0") + ":" +
        String(mins).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0");
}

//event ketika tombol start ditekan
startBtn.addEventListener("click", function () {

    //mencegah pembuatan interval ganda jika tombol ditekan berkali-kali
    if (interval !== null) return;

    //setInterval menambah waktu setiap 1 detik
    interval = setInterval(function () {
        seconds++;
        updateDisplay();
    }, 1000);

    //mengatur state visual bahwa stopwatch sedang berjalan
    clearState();
    startBtn.classList.add("state-active");
});


//event ketika tombol pause ditekan
pauseBtn.addEventListener("click", function () {

    //jika stopwatch belum berjalan, maka tidak terjadi apa-apa
    if (interval === null) return;

    //menghentikan interval
    clearInterval(interval);
    interval = null;

    //mengubah state visual menjadi paused
    clearState();
    pauseBtn.classList.add("state-active");
});

//event ketika tombol reset ditekan
resetBtn.addEventListener("click", function () {

    //mengehentikan interval jika masih berjalan
    clearInterval(interval);
    interval = null;
    
    //mengembalikkan waktu ke 0
    seconds = 0;
    updateDisplay();

    //menghapus semua state visual
    clearState();
});

//untuk menghapus state visual aktif(agar tidak ada dua tombol aktif bersamaan)
function clearState() {
    startBtn.classList.remove("state-active");
    pauseBtn.classList.remove("state-active");
}