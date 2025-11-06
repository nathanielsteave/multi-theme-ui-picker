document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Ambil Elemen DOM ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeModal = document.getElementById('theme-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const themeSwatches = document.querySelectorAll('.theme-swatch');

    // --- 2. Data Tema (untuk Background Blob) ---
    // Kita simpan gradien di JS agar lebih mudah dikelola
    const themeGradients = {
        light: 'radial-gradient(at 0% 0%, #dbe8ff 0px, transparent 50%), radial-gradient(at 95% 10% , #d8fff3 0px, transparent 50%)',
        dark: 'radial-gradient(at 0% 0%, #3a3a5e 0px, transparent 50%), radial-gradient(at 95% 15% , #30544a 0px, transparent 50%)',
        ocean: 'radial-gradient(at 0% 100%, #00b4d8 0px, transparent 50%), radial-gradient(at 95% 15% , #90e0ef 0px, transparent 50%)',
        forest: 'radial-gradient(at 0% 0%, #386641 0px, transparent 50%), radial-gradient(at 95% 10% , #6a994e 0px, transparent 50%)',
        synthwave: 'radial-gradient(at 0% 100%, #f0008f 0px, transparent 50%), radial-gradient(at 95% 15% , #00c9e4 0px, transparent 50%)'
    };

    // --- 3. Fungsi Logika ---

    // Fungsi untuk menerapkan tema
    function applyTheme(themeName) {
        // 1. Terapkan data-attribute ke body
        document.body.dataset.theme = themeName;
        
        // 2. Terapkan background gradient dari JS
        document.body.style.backgroundImage = themeGradients[themeName];
        
        // 3. Update swatch yang aktif
        themeSwatches.forEach(swatch => {
            swatch.classList.toggle('active', swatch.dataset.theme === themeName);
        });

        // 4. Simpan ke localStorage
        try {
            localStorage.setItem('ui-theme', themeName);
        } catch (e) {
            console.error("Gagal menyimpan tema:", e);
        }
    }

    // Fungsi untuk memuat tema
    function loadTheme() {
        let savedTheme = 'light'; // Default
        try {
            savedTheme = localStorage.getItem('ui-theme') || 'light';
        } catch (e) {
            console.error("Gagal memuat tema:", e);
        }
        applyTheme(savedTheme);
    }

    // Fungsi untuk toggle modal
    function toggleModal() {
        themeModal.classList.toggle('active');
        modalOverlay.classList.toggle('active');
    }

    // --- 4. Event Listeners ---

    // Buka/tutup modal saat tombol palet diklik
    themeToggleBtn.addEventListener('click', toggleModal);

    // Tutup modal saat overlay (area luar) diklik
    modalOverlay.addEventListener('click', toggleModal);
    
    // Terapkan tema saat swatch diklik
    themeSwatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            const themeName = swatch.dataset.theme;
            applyTheme(themeName);
            // Otomatis tutup modal setelah memilih
            toggleModal();
        });
    });

    // --- 5. Inisialisasi ---
    loadTheme(); // Terapkan tema yang tersimpan saat halaman dimuat

    // --- 6. BARU: Logika Aplikasi Polling ---
    
    // Data polling (Anda bisa mulai dengan data palsu)
    let votes = {
        react: 12,
        vue: 7,
        svelte: 5,
    };

    // Ambil semua elemen
    const pollContainer = document.getElementById('poll-container');
    const pollOptions = document.querySelectorAll('.poll-option');

    // Fungsi untuk menghitung total dan me-render ulang UI
    function renderPoll() {
        const totalVotes = Object.values(votes).reduce((acc, curr) => acc + curr, 0);

        pollOptions.forEach(option => {
            const optionId = option.dataset.optionId;
            const voteCount = votes[optionId];
            
            // Hitung persentase
            const percentage = totalVotes === 0 ? 0 : Math.round((voteCount / totalVotes) * 100);

            // Update elemen UI
            document.getElementById(`${optionId}-percent`).textContent = `${percentage}%`;
            document.getElementById(`${optionId}-fill`).style.width = `${percentage}%`;
        });
    }

    // Tambahkan event listener ke setiap opsi
    pollContainer.addEventListener('click', (e) => {
        // Temukan elemen .poll-option terdekat yang diklik
        const selectedOption = e.target.closest('.poll-option');
        if (!selectedOption) return; // Keluar jika yang diklik bukan opsi

        const selectedId = selectedOption.dataset.optionId;

        // Tambah 1 suara ke data
        votes[selectedId]++;

        // Hapus kelas 'selected' dari semua opsi
        pollOptions.forEach(opt => opt.classList.remove('selected'));
        // Tambahkan kelas 'selected' ke yang diklik
        selectedOption.classList.add('selected');

        // Render ulang polling
        renderPoll();
    });

    // Render polling saat halaman pertama kali dimuat
    renderPoll();

});