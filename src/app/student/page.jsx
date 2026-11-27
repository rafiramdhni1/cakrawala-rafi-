"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function StudentDashboardPage() {
  const [hasGroup, setHasGroup] = useState(true);
  const [pushNotifEnabled, setPushNotifEnabled] = useState(false);

  const [student, setStudent] = useState({
    name: "Ahmad Rizki Pratama",
    nis: "20261001",
    className: "XI TKJ 1",
    groupName: "Kelompok CyberNet Sutos",
    groupStatus: "accept", // 'requesting' | 'applying' | 'accept' | 'rejected'
    officeName: "PT Cyber Solusi Nusantara",
    officeAddress: "Jl. Sudirman No. 45, Bandung",
    teacherName: "Bapak Budi Santoso, S.Kom.",
    attendanceToday: {
      status: "present",
      time: "07:15 WIB",
      location: "Jl. Sudirman No. 45, Bandung (Client Location)"
    }
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedGroup = sessionStorage.getItem("cakrawala_student_group");
      if (storedGroup) {
        try {
          const parsed = JSON.parse(storedGroup);
          setStudent((prev) => ({
            ...prev,
            groupName: parsed.name || prev.groupName,
            groupStatus: parsed.status || prev.groupStatus,
            officeName: parsed.office || prev.officeName,
            teacherName: parsed.teacher || prev.teacherName
          }));
          setHasGroup(true);
        } catch (e) {
          console.error(e);
        }
      }

      const storedAtt = sessionStorage.getItem("cakrawala_student_attendances");
      if (storedAtt) {
        try {
          const parsed = JSON.parse(storedAtt);
          const todayStr = new Date().toISOString().split("T")[0];
          const todayRecord = parsed.find((a) => a.date === todayStr);
          if (todayRecord) {
            setStudent((prev) => ({
              ...prev,
              attendanceToday: {
                status: todayRecord.status === "Hadir" ? "present" : "permission",
                time: todayRecord.time,
                location: todayRecord.location
              }
            }));
          }
        } catch (e) {
          console.error(e);
        }
      }

      if ("Notification" in window && Notification.permission === "granted") {
        setPushNotifEnabled(true);
      }
    }
  }, []);

  const handleTogglePushNotification = async () => {
    if (!("Notification" in window)) {
      alert("Browser ini tidak mendukung Web Push Notification.");
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      setPushNotifEnabled(true);
      alert("Notifikasi aktif! Anda akan menerima update langsung saat ada pengumuman kelompok atau surat baru.");
    }
  };

  const steps = [
    { key: "requesting", num: "1", label: "Usulan & Surat", desc: "Verifikasi Guru & Penerbitan Surat" },
    { key: "applying", num: "2", label: "Bukti Terima", desc: "Upload Bukti Balasan DUDI" },
    { key: "accept", num: "3", label: "Aktif PKL", desc: "Absensi & Jurnal Kegiatan Dibuka" },
  ];

  const currentStepIndex = steps.findIndex((s) => s.key === student.groupStatus);

  return (
    <div className="space-y-6 animate-in fade-in duration-200 pb-12">
      {/* Push Notification Callout (HIG banner style) */}
      {!pushNotifEnabled && (
        <div className="p-4 bg-accent/8 border border-accent/20 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-foreground">Aktifkan Notifikasi Web Push</p>
              <p className="text-muted text-[11px]">Dapatkan pemberitahuan seketika saat diundang ke kelompok atau ada verifikasi surat.</p>
            </div>
          </div>
          <button
            onClick={handleTogglePushNotification}
            className="px-3.5 py-1.5 bg-accent text-accent-foreground rounded-xl text-xs font-semibold hover:bg-accent/90 active:scale-95 transition-all shadow-xs shrink-0 self-end sm:self-center"
          >
            Aktifkan
          </button>
        </div>
      )}

      {/* Hero Welcome Card (Apple HIG Elevation & Depth) */}
      <div className="bg-gradient-to-b from-surface to-surface/90 border border-border/80 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-gradient-to-bl from-accent/10 to-transparent rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-accent/10 text-accent text-xs font-semibold rounded-full border border-accent/20">
                {student.className}
              </span>
              <span className="text-xs text-muted font-mono tracking-tight">
                NIS: {student.nis}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Selamat Datang, {student.name}!
            </h2>
            <p className="text-muted text-sm max-w-xl leading-relaxed">
              Pantau tahapan pengajuan PKL, rekam presensi harian secara fleksibel dengan kamera dan GPS, serta laporkan jurnal kegiatan Anda.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {hasGroup && student.groupStatus === "accept" && (
              <Link 
                href="/student/attendance"
                className="px-5 py-2.5 rounded-xl bg-accent text-accent-foreground font-semibold text-sm flex items-center justify-center gap-2 shadow-sm shadow-accent/25 hover:bg-accent/90 active:scale-95 transition-all min-h-[44px]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Absen Sekarang</span>
              </Link>
            )}
            <Link 
              href="/student/group"
              className="px-5 py-2.5 rounded-xl bg-surface-secondary border border-border/80 text-foreground font-medium text-sm flex items-center justify-center gap-2 hover:bg-surface-tertiary active:scale-95 transition-all min-h-[44px]"
            >
              <svg className="w-4 h-4 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>{hasGroup ? "Kelola Kelompok" : "Buat Kelompok"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* If No Group Empty State */}
      {!hasGroup ? (
        <div className="bg-surface border border-border/80 rounded-3xl p-10 text-center shadow-xs space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mx-auto shadow-2xs">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-foreground">Anda Belum Terdaftar dalam Kelompok PKL</h3>
          <p className="text-muted text-sm max-w-md mx-auto leading-relaxed">
            Untuk memulai proses penempatan industri, bentuk kelompok baru bersama rekan jurusan TKJ atau minta ketua kelompok menambahkan NIS Anda.
          </p>
          <div className="pt-2">
            <Link
              href="/student/group/create"
              className="px-6 py-3 bg-accent text-accent-foreground font-semibold text-sm rounded-xl inline-flex items-center gap-2 shadow-sm shadow-accent/25 hover:bg-accent/90 active:scale-95 transition-all min-h-[44px]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Buat Kelompok PKL Baru</span>
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Status Stepper Card (Apple Segmented Process pattern) */}
          <div className="bg-surface border border-border/80 rounded-3xl p-6 sm:p-7 shadow-xs">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Tahapan Alur Pengajuan PKL</span>
              </h3>
              <span className="text-[11px] text-muted font-medium">Langkah {currentStepIndex + 1} dari 3</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {steps.map((step, idx) => {
                const isCompleted = currentStepIndex >= 0 && idx < currentStepIndex;
                const isCurrent = step.key === student.groupStatus;

                return (
                  <div 
                    key={step.key}
                    className={`p-4 rounded-2xl border transition-all ${
                      isCurrent 
                        ? "bg-accent/5 border-accent shadow-xs ring-1 ring-accent/20" 
                        : isCompleted 
                        ? "bg-surface-secondary/70 border-border/80" 
                        : "bg-surface border-border/40 opacity-50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <div className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs ${
                        isCompleted
                          ? "bg-emerald-600 text-white"
                          : isCurrent
                          ? "bg-accent text-accent-foreground shadow-2xs"
                          : "bg-surface-tertiary text-muted"
                      }`}>
                        {isCompleted ? (
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          step.num
                        )}
                      </div>
                      {isCurrent && (
                        <span className="px-2 py-0.5 bg-accent text-accent-foreground text-[10px] font-semibold rounded-full shadow-2xs">
                          Aktif Saat Ini
                        </span>
                      )}
                    </div>
                    <h4 className="font-semibold text-sm text-foreground mb-0.5">{step.label}</h4>
                    <p className="text-[11px] text-muted leading-tight">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Placement Card */}
            <div className="bg-surface border border-border/80 rounded-3xl p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span>Penempatan Mitra DUDI</span>
                  </h4>
                  <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                    student.groupStatus === "accept" 
                      ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                      : "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                  }`}>
                    {student.groupStatus === "accept" ? "Terverifikasi" : "Tahap Peninjauan"}
                  </span>
                </div>
                
                <div className="space-y-3 mb-6 bg-surface-secondary/50 p-4 rounded-2xl border border-border/60">
                  <div>
                    <p className="text-[11px] text-muted font-medium">Instansi / Perusahaan</p>
                    <p className="font-semibold text-sm text-foreground">{student.officeName}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/40">
                    <div>
                      <p className="text-[11px] text-muted font-medium">Kelompok</p>
                      <p className="font-medium text-xs text-foreground truncate">{student.groupName}</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-muted font-medium">Pembimbing</p>
                      <p className="font-medium text-xs text-foreground truncate">{student.teacherName}</p>
                    </div>
                  </div>
                </div>
              </div>

              <Link 
                href="/student/group" 
                className="text-xs font-semibold text-accent flex items-center justify-between p-2 rounded-xl hover:bg-accent/5 transition-colors"
              >
                <span>Kelola rincian & dokumen kelompok</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Attendance Status Card */}
            <div className="bg-surface border border-border/80 rounded-3xl p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Status Presensi Hari Ini</span>
                  </h4>
                  <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                    student.attendanceToday
                      ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                      : "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                  }`}>
                    {student.attendanceToday ? "Tercatat" : "Belum Absen"}
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  {student.groupStatus !== "accept" ? (
                    <div className="p-4 bg-surface-secondary/70 rounded-2xl border border-border/60 text-xs text-muted leading-relaxed">
                      Presensi harian terkunci sementara hingga berkas penerimaan DUDI diverifikasi resmi oleh pihak sekolah.
                    </div>
                  ) : student.attendanceToday ? (
                    <div className="p-4 bg-emerald-50/60 dark:bg-emerald-950/20 rounded-2xl border border-emerald-200/70 dark:border-emerald-800/50 space-y-2">
                      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold text-xs">
                        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>Hadir Tepat Waktu ({student.attendanceToday.time})</span>
                      </div>
                      <p className="text-[11px] text-muted truncate">
                        Lokasi: {student.attendanceToday.location}
                      </p>
                    </div>
                  ) : (
                    <div className="p-4 bg-amber-50/60 dark:bg-amber-950/20 rounded-2xl border border-amber-200/70 dark:border-amber-800/50 text-amber-800 dark:text-amber-300 text-xs leading-relaxed">
                      Presensi dibuka hingga 23:59 WIB. Rekam foto selfie dan kunci koordinat GPS saat bertugas.
                    </div>
                  )}
                </div>
              </div>

              <Link 
                href="/student/attendance" 
                className="text-xs font-semibold text-accent flex items-center justify-between p-2 rounded-xl hover:bg-accent/5 transition-colors"
              >
                <span>Buka log absensi & form izin</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
