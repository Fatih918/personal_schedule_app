import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://personalscheduleapp.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Personal Schedule — Aplikasi Jadwal Harian dan Manajemen Aktivitas",
    template: "%s | Personal Schedule",
  },
  description:
    "Aplikasi jadwal harian untuk mengelola rutinitas, menyusun Daily Plan, mencatat aktivitas, dan mengevaluasi konsistensi dalam satu workspace personal.",
  alternates: { canonical: "/" },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Personal Schedule",
    title: "Personal Schedule — Aplikasi Jadwal Harian dan Manajemen Aktivitas",
    description:
      "Atur jadwal harian, kelola rutinitas, catat aktivitas, dan evaluasi konsistensi dalam satu tempat.",
  },
  twitter: {
    card: "summary",
    title: "Personal Schedule — Aplikasi Jadwal Harian",
    description: "Kelola rutinitas dan evaluasi konsistensi aktivitas harian.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
