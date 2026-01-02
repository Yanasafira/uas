document.addEventListener('DOMContentLoaded', () => {
    const statusText = document.getElementById('status-text');
    const btn = document.getElementById('action-btn');

    // Mengubah teks status setelah halaman dimuat
    statusText.innerText = "Website Aktif & Berjalan di Cloud!";
    statusText.style.color = "#2ecc71";

    // Efek saat tombol diklik
    btn.addEventListener('click', () => {
        alert('Halo! JavaScript ini berjalan langsung dari AWS S3.');
        console.log('Tombol diklik di cloud!');
    });
});