import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Susun jadwal rutin",
    description: "Buat aktivitas berulang berdasarkan hari, waktu, atau interval mingguan.",
  },
  {
    number: "02",
    title: "Rencanakan hari ini",
    description: "Bentuk Daily Plan dari jadwal rutin, lalu aktifkan rencana yang siap dijalankan.",
  },
  {
    number: "03",
    title: "Catat progres aktivitas",
    description: "Tandai aktivitas selesai atau dilewati tanpa kehilangan catatan rencana sebelumnya.",
  },
  {
    number: "04",
    title: "Evaluasi konsistensi",
    description: "Tinjau riwayat dan ringkasan analytics untuk memahami progres dari waktu ke waktu.",
  },
];

export default function HomePage() {
  return (
    <main className="marketing-page">
      <header className="marketing-nav">
        <Link className="marketing-brand" href="/" aria-label="Personal Schedule beranda">
          <span className="brand-mark">PS</span>
          <span>Personal Schedule</span>
        </Link>
        <nav aria-label="Navigasi utama">
          <a href="#fitur">Fitur</a>
          <Link className="marketing-login" href="/login">Masuk</Link>
        </nav>
      </header>

      <section className="marketing-hero">
        <div className="marketing-hero-copy">
          <p className="eyebrow">JADWAL · AKTIVITAS · EVALUASI</p>
          <h1>Bangun rutinitas. Jaga konsistensi.</h1>
          <p className="marketing-lead">
            Kelola jadwal harian, susun rencana aktivitas, dan lihat perkembangan kebiasaanmu
            melalui satu workspace yang dirancang untuk penggunaan personal.
          </p>
          <div className="marketing-actions">
            <Link className="primary-button marketing-cta" href="/login">Mulai kelola jadwal</Link>
            <a className="marketing-secondary" href="#fitur">Pelajari fitur</a>
          </div>
          <p className="marketing-note">Private by design · Masuk menggunakan akun Google terverifikasi</p>
        </div>
        <div className="marketing-preview" aria-label="Ilustrasi ringkasan Daily Plan">
          <div className="preview-top"><span>PERSONAL WORKSPACE</span><span className="preview-status">● DAILY PLAN</span></div>
          <div className="preview-date">Rencana hari ini</div>
          <div className="preview-subtitle">Bangun progres dari aktivitas yang terencana.</div>
          <div className="preview-stat-row">
            <div><strong>04</strong><span>Aktivitas</span></div>
            <div><strong>02</strong><span>Selesai</span></div>
            <div><strong>50%</strong><span>Progres</span></div>
          </div>
          <div className="preview-task"><span className="preview-check">✓</span><span>Belajar dan eksplorasi</span><b>Selesai</b></div>
          <div className="preview-task"><span className="preview-check">✓</span><span>Olahraga</span><b>Selesai</b></div>
          <div className="preview-task"><span className="preview-pending">·</span><span>Membaca</span><b className="pending-label">Menunggu</b></div>
          <div className="preview-task"><span className="preview-pending">·</span><span>Evaluasi harian</span><b className="pending-label">Menunggu</b></div>
          <p className="preview-disclaimer">Contoh tampilan — bukan data pengguna.</p>
        </div>
      </section>

      <section className="marketing-features" id="fitur">
        <div className="marketing-section-heading">
          <p className="eyebrow">SATU ALUR YANG TERHUBUNG</p>
          <h2>Dari jadwal sampai evaluasi.</h2>
          <p>Rencanakan aktivitas, jalankan, lalu gunakan catatannya untuk memahami konsistensi.</p>
        </div>
        <div className="marketing-feature-grid">
          {features.map((feature) => (
            <article className="marketing-feature-card" key={feature.number}>
              <span>{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="marketing-bottom-cta">
        <div><p className="eyebrow">MULAI DARI HARI INI</p><h2>Jadikan rutinitas lebih terarah.</h2></div>
        <Link className="primary-button marketing-cta" href="/login">Masuk ke Personal Schedule</Link>
      </section>

      <footer className="marketing-footer">
        <span>© {new Date().getFullYear()} Personal Schedule</span>
        <span>Jadwalkan dengan sadar. Evaluasi dengan data.</span>
      </footer>
    </main>
  );
}
