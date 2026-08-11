document.addEventListener("DOMContentLoaded", () => {
    const halamanHome = document.getElementById("halaman-home");
    const pilihFilm = document.getElementById("pilih-film");
    const pilihBioskop = document.getElementById("pilih-bioskop");
    const halamanSelesai = document.getElementById("halaman-selesai");
    const jumpscareScreen = document.getElementById("jumpscare-screen");
    const screamAudio = document.getElementById("scream-audio");
    const pesanSukses = document.getElementById("pesan-sukses");

    // Fungsi perpindahan halaman universal
    function pindahHalaman(sekarang, target) {
        sekarang.classList.add("hidden");
        target.classList.remove("hidden");
    }

    // Tombol Selanjutnya
    document.getElementById("btn-selanjutnya").addEventListener("click", () => {
        pindahHalaman(halamanHome, pilihFilm);
    });

    // Pilihan Avengers
    document.getElementById("btn-avengers").addEventListener("click", () => {
        pindahHalaman(pilihFilm, pilihBioskop);
    });

    // Pilihan Studio Bioskop
    document.querySelectorAll(".btn-studio").forEach(button => {
        button.addEventListener("click", (e) => {
            const studioTerpilih = e.target.getAttribute("data-studio");
            pindahHalaman(pilihBioskop, halamanSelesai);
            pesanSukses.innerText = `Asyik! Kita fix nonton Avengers: Doomsday di kelas ${studioTerpilih} ya! ❤️`;
        });
    });

    // PEMICU JUMPSCARE (Resident Evil)
    document.getElementById("btn-re").addEventListener("click", () => {
        // Tampilkan layar hitam/zombie
        jumpscareScreen.classList.remove("hidden");
        
        // Naikkan volume maksimal dan putar suara teriakan
        screamAudio.volume = 1.0;
        screamAudio.play().catch(err => {
            console.log("Audio diblokir oleh browser. Butuh interaksi user pertama kali.");
        });

        // Jumpscare selesai setelah 2.5 detik lalu otomatis balik ke menu film
        setTimeout(() => {
            jumpscareScreen.classList.add("hidden");
            screamAudio.pause();
            screamAudio.currentTime = 0;
        }, 2500);
    });
});
