// Database sederhana (In-Memory)
let videos = [
    {
        id: 1,
        title: "Cara Membuat UI Keren dengan CSS Modern",
        uploader: "Chypooo Design",
        views: "1.2M",
        time: "2 hari yang lalu",
        thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
        desc: "Tutorial mendalam tentang desain UI futuristik menggunakan CSS Grid dan Flexbox."
    },
    {
        id: 2,
        title: "Setup Gaming 2024 - Minimalist Dark Edition",
        uploader: "TechVibe",
        views: "850K",
        time: "5 jam yang lalu",
        thumbnail: "https://images.unsplash.com/photo-1614018424553-29cf189d9511?auto=format&fit=crop&w=800&q=80",
        desc: "Inspirasi setup meja kerja minimalis dengan pencahayaan RGB yang elegan."
    },
    {
        id: 3,
        title: "Exploring Cyberpunk City - Cinematic Drone",
        uploader: "NeoTraveler",
        views: "2.5M",
        time: "1 minggu yang lalu",
        thumbnail: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800&q=80",
        desc: "Rekaman drone 4K di tengah kota metropolitan saat malam hari."
    }
];

// Inisialisasi Halaman
document.addEventListener('DOMContentLoaded', () => {
    showPage('home');
});

// Navigasi Halaman
function showPage(page, data = null) {
    const main = document.getElementById('mainContent');
    
    if (page === 'home') {
        renderHome(main);
    } else if (page === 'watch') {
        renderWatch(main, data);
    } else if (page === 'profile') {
        renderProfile(main);
    }
    
    // Refresh Icons
    lucide.createIcons();
    window.scrollTo(0,0);
}

// Render Halaman Beranda
function renderHome(container) {
    container.innerHTML = `
        <h2 style="margin-bottom: 20px;">Rekomendasi</h2>
        <div class="video-grid" id="videoGrid"></div>
    `;
    
    const grid = document.getElementById('videoGrid');
    videos.forEach(video => {
        const card = document.createElement('div');
        card.className = 'video-card';
        card.onclick = () => showPage('watch', video);
        card.innerHTML = `
            <div class="thumbnail">
                <img src="${video.thumbnail}" alt="${video.title}">
            </div>
            <div class="video-info">
                <div class="uploader-avatar">
                    <img src="https://api.dicebear.com/7.x/initials/svg?seed=${video.uploader}" style="width:100%; border-radius:50%">
                </div>
                <div class="details">
                    <h3>${video.title}</h3>
                    <p>${video.uploader}</p>
                    <p>${video.views} views • ${video.time}</p>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Render Halaman Tonton
function renderWatch(container, video) {
    container.innerHTML = `
        <div class="watch-container">
            <div class="video-player">
                <div style="display:flex; justify-content:center; align-items:center; height:100%; color:#444;">
                    <i data-lucide="play-circle" size="64"></i>
                    <p style="margin-left:10px">Simulasi Video Player</p>
                </div>
            </div>
            <div class="video-meta">
                <h1>${video.title}</h1>
                <div class="action-bar">
                    <div style="display:flex; align-items:center; gap:15px;">
                        <img src="https://api.dicebear.com/7.x/initials/svg?seed=${video.uploader}" width="40" style="border-radius:50%">
                        <div>
                            <strong>${video.uploader}</strong><br>
                            <small style="color:var(--text-dim)">120K Subscriber</small>
                        </div>
                        <button class="btn-primary" style="width:auto; padding:8px 20px; margin-left:20px">Subscribe</button>
                    </div>
                    <div style="display:flex; gap:10px;">
                        <button class="side-link"><i data-lucide="thumbs-up"></i> 12K</button>
                        <button class="side-link"><i data-lucide="share-2"></i> Share</button>
                    </div>
                </div>
                <div style="background:var(--bg-card); padding:15px; border-radius:10px; margin-top:15px;">
                    <p><strong>${video.views} views • ${video.time}</strong></p>
                    <p style="margin-top:10px">${video.desc || 'Tidak ada deskripsi.'}</p>
                </div>
            </div>
            
            <div class="comment-section">
                <h3>Komentar</h3>
                <input type="text" class="comment-box" placeholder="Tulis komentar publik...">
                <div class="comment">
                    <p><strong>Budi:</strong> Keren banget kontennya! Sangat membantu.</p>
                </div>
            </div>
        </div>
    `;
}

// Render Profile
function renderProfile(container) {
    container.innerHTML = `
        <div style="text-align:center; margin-bottom:40px;">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" width="100" style="border:3px solid var(--primary); border-radius:50%">
            <h2>Felix Sang Kreator</h2>
            <p style="color:var(--text-dim)">@felix_chypooo • 3 Video Diupload</p>
        </div>
        <h3>Video Anda</h3>
        <div class="video-grid" id="profileGrid" style="margin-top:20px"></div>
    `;
    // Render saja beberapa video sebagai simulasi milik user
    renderHome(document.getElementById('profileGrid'));
}

// MODAL LOGIC
function openModal(id) { document.getElementById(id).style.display = 'block'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

// FORM UPLOAD LOGIC
document.getElementById('uploadForm').onsubmit = function(e) {
    e.preventDefault();
    const newVideo = {
        id: Date.now(),
        title: document.getElementById('upTitle').value,
        uploader: "User Chypooo",
        views: "0",
        time: "Baru saja",
        thumbnail: document.getElementById('upThumb').value || "https://source.unsplash.com/random/800x450",
        desc: document.getElementById('upDesc').value
    };
    
    videos.unshift(newVideo); // Tambahkan ke daftar
    closeModal('uploadModal');
    showPage('home');
    alert('Video berhasil diupload (Simulasi)!');
};

// SEARCH LOGIC
document.getElementById('searchInput').onkeyup = function(e) {
    if(e.key === 'Enter') {
        const query = this.value.toLowerCase();
        const filtered = videos.filter(v => v.title.toLowerCase().includes(query));
        alert('Mencari: ' + query + '\n(Fitur filter akan mengupdate grid)');
    }
};
