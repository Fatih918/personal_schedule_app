"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [busy, setBusy] = useState(false);

  return (
    <main className="auth-layout">
      <section className="brand-panel">
        <Link className="brand-mark" href="/" aria-label="Kembali ke beranda">PS</Link>
        <p className="eyebrow">PERSONAL SCHEDULE</p>
        <h1>Jadwalkan dengan sadar. Evaluasi dengan data.</h1>
        <p className="muted light">Satu tempat untuk mengelola rutinitas, mencatat aktivitas, dan memahami konsistensi dari waktu ke waktu.</p>
        <div className="brand-foot">Private by design · Your schedule, your rules</div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <p className="eyebrow">AUTENTIKASI GOOGLE</p>
          <h2>Masuk dengan Google</h2>
          <p className="muted">Gunakan akun Google dengan alamat email terverifikasi. Personal Schedule tidak menerima pendaftaran email–password lokal.</p>
          <button className="primary-button" disabled={busy} onClick={() => { setBusy(true); void signIn("google", { redirectTo: "/app" }); }}>
            {busy ? "Mengarahkan ke Google…" : "Lanjutkan dengan Google"}
          </button>
          <p className="tiny muted">Kami menggunakan identitas Google yang terverifikasi. Password Google tidak pernah diterima atau disimpan oleh aplikasi ini.</p>
          <Link className="text-button" href="/">Kembali ke beranda</Link>
        </div>
      </section>
    </main>
  );
}
