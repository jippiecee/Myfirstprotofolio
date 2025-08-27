
        // Inisialisasi AOS
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100
        });
        
        // === FUNGSI JAVASCRIPT UNTUK MENU HAMBURGER ===
        const hamburgerBtn = document.getElementById('hamburger-btn');
        const cancelBtn = document.getElementById('cancel-btn');
        const dropdownMenu = document.getElementById('dropdown-menu');
        
        // Fungsi untuk membuka menu
        function openMenu() {
            dropdownMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        
        // Fungsi untuk menutup menu
        function closeMenu() {
            dropdownMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        
        // Menambahkan event listener untuk tombol hamburger
        hamburgerBtn.addEventListener('click', openMenu);
        
        // Menambahkan event listener untuk tombol cancel
        cancelBtn.addEventListener('click', closeMenu);
        
        // Menutup menu ketika mengklik di luar area menu
        dropdownMenu.addEventListener('click', function(e) {
            if (e.target === dropdownMenu) {
                closeMenu();
            }
        });
        
        // Menutup menu ketika tombol Escape ditekan
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeMenu();
            }
        });
        
        // Menutup menu ketika link diklik (untuk navigasi mobile)
        document.querySelectorAll('.hamburger-link a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });