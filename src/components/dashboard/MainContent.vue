<template>
  <div class="main">

    <!-- HEADER -->
    <div class="header">
      <div class="title">
        LEARNING <br />
        MANAGEMENT <br />
        SYSTEM
      </div>

      <div class="header-right">
        <div class="search">
          🔍
          <input placeholder="Search class..." />
        </div>

        <div class="icons">
          🌙
          🔔
          ✉️
        </div>
      </div>
    </div>

    <!-- HERO CARD -->
    <div class="hero-card">
      <span class="tag">PEMROGRAMAN</span>
      <h2>
        Pemrograman Frontend Modern
        dengan React dan Angular
      </h2>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        Quis ipsum suspendisse ultrices gravida.
      </p>

      <div class="hero-footer">
        <div class="info">
          👤 Pemateri By Josep
          <span>📅 14-06-2025</span>
        </div>

        <button>Mulai Learning</button>
      </div>
    </div>

    <!-- MODULE SECTION -->
    <h3 class="section-title">MODUL KOMPETENSI</h3>

    <div class="module-grid">

      <!-- CARD 1 -->
      <div class="module-card">
        <div class="module-header blue">
          PEMROGRAMAN
        </div>

        <div class="module-body">
          <p class="sub">MATERI KOMPETENSI</p>

          <p>Pemrograman Frontend Modern dengan React dan Angular</p>

          <div class="highlight">
            Pengembangan API Berstandar Industri dengan GraphQL dan REST
          </div>

          <p>
            Menerapkan Clean Code dan Design Pattern dalam Pengembangan Software
          </p>
        </div>
      </div>

      <!-- CARD 2 -->
      <div class="module-card">
        <div class="module-header red">
          CREATIVE MARKETING
        </div>

        <div class="module-body">
          <p class="sub">MATERI KOMPETENSI</p>

          <p>
            Storytelling dalam Pemasaran: Mengubah Data menjadi Cerita yang Menginspirasi
          </p>

          <p>
            Pemasaran Viral: Bagaimana Menciptakan Konten yang Cepat Menyebar
          </p>

          <p>
            Memaksimalkan User-Generated Content dalam Strategi Pemasaran Kreatif
          </p>
        </div>
      </div>

      <!-- CARD 3 -->
      <div class="module-card">
        <div class="module-header yellow">
          MANAGEMENT SDM
        </div>

        <div class="module-body">
          <p class="sub">MATERI KOMPETENSI</p>

          <p>
            Storytelling dalam Pemasaran: Mengubah Data menjadi Cerita yang Menginspirasi
          </p>

          <p>
            Pemasaran Viral: Bagaimana Menciptakan Konten yang Cepat Menyebar
          </p>

          <p>
            Memaksimalkan User-Generated Content dalam Strategi Pemasaran Kreatif
          </p>
        </div>
      </div>

    </div>

  </div>
</template>

<style scoped>
.main {
  padding: 40px;
  background: #f5f7fb;
  overflow-y: auto;
}

/* HEADER */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
}

.title {
  font-weight: 600;
  font-size: 14px;
  line-height: 1.4;
  color: #64748b;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 25px;
}

.search {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #e2e8f0;
  padding: 8px 14px;
  border-radius: 20px;
}

.search input {
  border: none;
  background: transparent;
  outline: none;
  width: 180px;
}

.icons {
  display: flex;
  gap: 20px;
  font-size: 18px;
  color: #64748b;
}

/* HERO */
.hero-card {
  background: linear-gradient(135deg,#6366f1,#9333ea);
  color: white;
  padding: 35px;
  border-radius: 20px;
  margin-bottom: 40px;
  box-shadow: 0 25px 50px rgba(99,102,241,0.4);
}

.tag {
  font-size: 12px;
  letter-spacing: 2px;
  opacity: 0.8;
}

.hero-card h2 {
  font-size: 28px;
  margin: 15px 0;
}

.hero-card p {
  opacity: 0.9;
  max-width: 80%;
}

.hero-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 25px;
}

.hero-footer button {
  background: white;
  color: #4f46e5;
  border: none;
  padding: 10px 20px;
  border-radius: 12px;
  font-weight: 600;
}

/* SECTION */
.section-title {
  font-size: 16px;
  margin-bottom: 20px;
  color: #1e293b;
}

/* MODULE GRID */
.module-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.module-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
}

.module-header {
  padding: 25px;
  font-weight: 600;
  color: white;
  width: 100%;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
}

.blue { background: #0f766e; }
.red { background: #ef4444; }
.yellow { background: #f59e0b; }

.module-body {
  padding: 25px;
  font-size: 14px;
  color: #475569;
}

.sub {
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 15px;
}

.highlight {
  background: #fef3c7;
  padding: 10px;
  border-radius: 10px;
  margin: 15px 0;
}
</style>