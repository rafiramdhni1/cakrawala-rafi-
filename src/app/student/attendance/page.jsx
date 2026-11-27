"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function StudentAttendancePage() {
  const [groupStatus, setGroupStatus] = useState("accept"); // Loaded from group
  const [hasCheckedInToday, setHasCheckedInToday] = useState(false);
  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  // GPS State
  const [gpsLocation, setGpsLocation] = useState(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState("");

  // Camera State
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [cameraStream, setCameraStream] = useState(null);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [cameraError, setCameraError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Attendance History with 1-hour window support
  const [attendanceHistory, setAttendanceHistory] = useState([
    {
      id: "att-1",
      date: "2026-03-24",
      status: "Hadir",
      time: "07:12 WIB",
      location: "Lat: -6.917464, Long: 107.619123 (Client PT Telkom)",
      notes: "Tugas instalasi rack server dan switch di lokasi client",
      photo: null,
      createdAt: 1774336320000
    },
    {
      id: "att-2",
      date: "2026-03-23",
      status: "Hadir",
      time: "07:05 WIB",
      location: "Lat: -6.914120, Long: 107.608750 (Kantor Pusat)",
      notes: "Standby konfigurasi mikrotik dan router kantor",
      photo: null,
      createdAt: 1774249500000
    },
    {
      id: "att-3",
      date: "2026-03-22",
      status: "Izin",
      time: "08:00 WIB",
      location: "Bandung",
      notes: "Mengurus administrasi berkas kelulusan dan izin pendampingan sekolah.",
      photo: null,
      createdAt: null // Set in useEffect on client mount
    }
  ]);

  // Load group and attendance state from sessionStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const now = Date.now();
      setCurrentTime(now);

      // Set recent timestamp for client demo cancel window
      setAttendanceHistory((prev) =>
        prev.map((item) =>
          item.id === "att-3" && !item.createdAt
            ? { ...item, createdAt: now - 25 * 60 * 1000 }
            : item
        )
      );
      const storedGroup = sessionStorage.getItem("cakrawala_student_group");
      if (storedGroup) {
        try {
          const parsed = JSON.parse(storedGroup);
          setGroupStatus(parsed.status || "accept");
        } catch (e) {
          console.error(e);
        }
      }

      const storedAtt = sessionStorage.getItem("cakrawala_student_attendances");
      if (storedAtt) {
        try {
          const parsed = JSON.parse(storedAtt);
          setAttendanceHistory(parsed);
          const todayStr = new Date().toISOString().split("T")[0];
          if (parsed.some((a) => a.date === todayStr && a.status === "Hadir")) {
            setHasCheckedInToday(true);
          }
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  const saveAttendances = (list) => {
    setAttendanceHistory(list);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("cakrawala_student_attendances", JSON.stringify(list));
    }
  };

  // Start Check-in Modal: Get GPS & Camera
  const handleOpenCheckIn = () => {
    setShowCheckInModal(true);
    setCapturedPhoto(null);
    setCameraError("");
    setGpsError("");

    // 1. Get GPS
    setGpsLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setGpsLocation({
            lat: pos.coords.latitude.toFixed(6),
            lng: pos.coords.longitude.toFixed(6),
            acc: Math.round(pos.coords.accuracy)
          });
          setGpsLoading(false);
        },
        (err) => {
          console.warn("GPS error:", err.message);
          // Fallback location for demo if user denies
          setGpsLocation({
            lat: "-6.917464",
            lng: "107.619123",
            acc: 15,
            isSimulated: true
          });
          setGpsLoading(false);
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      setGpsLocation({ lat: "-6.917464", lng: "107.619123", acc: 20, isSimulated: true });
      setGpsLoading(false);
    }

    // 2. Start Camera Stream
    setTimeout(() => {
      startCamera();
    }, 300);
  };

  const startCamera = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }
        });
        setCameraStream(stream);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } else {
        setCameraError("Kamera webcam tidak didukung oleh browser ini.");
      }
    } catch (err) {
      console.warn("Camera access denied or unavailable:", err.message);
      setCameraError("Akses kamera tidak diizinkan atau tidak ditemukan.");
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }
  };

  const handleCloseModal = () => {
    stopCamera();
    setShowCheckInModal(false);
  };

  const takeSelfieSnapshot = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
      setCapturedPhoto(dataUrl);
      stopCamera();
    }
  };

  const retakeSelfie = () => {
    setCapturedPhoto(null);
    startCamera();
  };

  // Fallback upload file if webcam fails
  const handleFallbackPhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setCapturedPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const submitAttendance = () => {
    if (!capturedPhoto) {
      alert("Foto selfie verifikasi kehadiran wajib diambil!");
      return;
    }
    if (!gpsLocation) {
      alert("Koordinat GPS belum berhasil diperoleh!");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} WIB`;
      const dateStr = now.toISOString().split("T")[0];

      const newRecord = {
        id: `att-${Date.now()}`,
        date: dateStr,
        status: "Hadir",
        time: timeStr,
        location: `Lat: ${gpsLocation.lat}, Long: ${gpsLocation.lng} (±${gpsLocation.acc}m)`,
        notes: "Presensi harian tercatat fleksibel (Selfie + Koordinat GPS S3)",
        photo: capturedPhoto,
        createdAt: Date.now()
      };

      saveAttendances([newRecord, ...attendanceHistory]);
      setHasCheckedInToday(true);
      handleCloseModal();
      alert("Absensi berhasil dicatat! Foto selfie dan titik GPS telah tersimpan ke sistem.");
    }, 1200);
  };

  // Cancel absence within 1-hour strict window
  const handleCancelAbsence = (attId) => {
    if (window.confirm("Batalkan surat izin ini? Karena masih dalam kurun waktu 1 jam pengajuan, Anda dapat membatalkan atau mengubahnya.")) {
      const filtered = attendanceHistory.filter((a) => a.id !== attId);
      saveAttendances(filtered);
      alert("Pengajuan izin berhasil dibatalkan.");
    }
  };

  const isGroupActive = groupStatus === "accept";

  return (
    <div className="space-y-8 animate-in fade-in duration-300 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Absensi & Jurnal Kegiatan Siswa</h2>
          <p className="text-muted text-sm">
            Lakukan absensi harian dengan selfie & GPS (fleksibel langsung di lokasi client/kantor) atau ajukan izin/sakit.
          </p>
        </div>
        {isGroupActive && (
          <Link
            href="/student/attendance/absence"
            className="px-5 py-2.5 bg-surface-secondary border border-border text-foreground font-medium text-sm rounded-xl flex items-center gap-2 hover:bg-surface-tertiary transition-all self-start"
          >
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Ajukan Izin / Sakit</span>
          </Link>
        )}
      </div>

      {/* Group Status Guard Warning */}
      {!isGroupActive && (
        <div className="p-6 bg-warning/10 border border-warning/20 rounded-3xl space-y-3">
          <div className="flex items-start gap-3">
            <svg className="w-6 h-6 text-warning shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <h3 className="font-bold text-base text-warning">Menu Absensi Belum Dibuka</h3>
              <p className="text-sm text-muted mt-1">
                Sesuai aturan PKL, modul absensi dan jurnal harian hanya dapat diakses setelah kelompok PKL Anda resmi berstatus <strong>DITERIMA (accept)</strong> oleh pihak sekolah dan kantor tujuan.
              </p>
              <p className="text-xs text-muted mt-2">
                Status kelompok Anda saat ini: <strong className="text-foreground uppercase">{groupStatus}</strong>.
              </p>
            </div>
          </div>
          <Link 
            href="/student/group" 
            className="inline-flex items-center gap-2 text-xs font-semibold text-accent hover:underline pt-2"
          >
            <span>Periksa Status & Unggah Bukti Penerimaan di Menu Kelompok</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}

      {/* Main Check-In Card */}
      <div className="bg-surface border border-border rounded-3xl p-8 shadow-surface">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold px-3 py-1 bg-accent/10 text-accent rounded-full border border-accent/20">
              Absensi Harian • 01:00 s.d 23:59 WIB (Fleksibel Tanpa Batasan Radius)
            </span>
            <h3 className="text-xl font-bold">Check-in Kehadiran Hari Ini</h3>
            <p className="text-muted text-sm max-w-lg">
              Sistem akan memverifikasi wajah (foto selfie kamera) serta mencatat titik koordinat GPS Anda secara realtime baik saat bertugas di kantor maupun langsung di tempat client.
            </p>
          </div>

          <div>
            {!isGroupActive ? (
              <button
                disabled
                className="px-6 py-3.5 bg-surface-secondary text-muted font-semibold rounded-2xl border border-border cursor-not-allowed opacity-60 text-sm"
              >
                Terkunci (Menunggu Status Accept)
              </button>
            ) : hasCheckedInToday ? (
              <div className="flex items-center gap-3 px-6 py-4 bg-success/10 text-success rounded-2xl border border-success/20 font-semibold text-sm">
                <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <p>Sudah Melakukan Absensi</p>
                  <p className="text-xs font-normal text-muted">Kehadiran hari ini tercatat rapi</p>
                </div>
              </div>
            ) : (
              <button
                onClick={handleOpenCheckIn}
                className="px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-2xl shadow-surface hover:bg-accent/90 transition-all flex items-center gap-3 text-base"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Absen Sekarang (Selfie + GPS)</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-surface border border-border rounded-3xl p-8 shadow-surface space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>Riwayat Kehadiran & Jurnal Kegiatan PKL</span>
          </h3>
          <span className="text-xs text-muted">Total: {attendanceHistory.length} Hari</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-separator text-muted text-xs uppercase tracking-wider">
                <th className="py-3 px-4">Tanggal & Jam</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Koordinat GPS / Lokasi</th>
                <th className="py-3 px-4">Keterangan / Aktivitas</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-separator text-sm">
              {attendanceHistory.map((item) => {
                const isWithin1Hour = item.createdAt && currentTime > 0 && currentTime - item.createdAt < 60 * 60 * 1000;
                const isAbsence = item.status === "Izin" || item.status === "Sakit";

                return (
                  <tr key={item.id} className="hover:bg-surface-secondary/50 transition-all">
                    <td className="py-4 px-4">
                      <p className="font-mono font-semibold">{item.date}</p>
                      <p className="text-xs text-muted">{item.time}</p>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1 ${
                        item.status === "Hadir"
                          ? "bg-success/10 text-success border border-success/20"
                          : "bg-warning/10 text-warning border border-warning/20"
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-xs font-mono text-muted max-w-xs truncate">
                      {item.location}
                    </td>
                    <td className="py-4 px-4 text-xs text-muted max-w-sm">
                      <p className="line-clamp-2">{item.notes}</p>
                    </td>
                    <td className="py-4 px-4 text-right">
                      {isAbsence && isWithin1Hour ? (
                        <button
                          onClick={() => handleCancelAbsence(item.id)}
                          className="px-3 py-1 bg-danger/10 hover:bg-danger/20 text-danger border border-danger/20 rounded-lg text-xs font-semibold transition-all"
                          title="Bisa dibatalkan dalam waktu 1 jam pengajuan"
                        >
                          Batalkan Izin (1 Jam)
                        </button>
                      ) : (
                        <span className="text-xs text-muted">Tersimpan</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Check-In: Camera & GPS (Apple HIG Sheet Style) */}
      {showCheckInModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-surface border border-border/80 rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl space-y-4 animate-in zoom-in-95 duration-150 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-foreground">Verifikasi Presensi PKL</h3>
                <p className="text-xs text-muted">Ambil foto selfie di tempat dan pastikan sinyal GPS aktif.</p>
              </div>
              <button 
                onClick={handleCloseModal}
                className="w-8 h-8 rounded-full bg-surface-secondary text-muted hover:text-foreground flex items-center justify-center transition-colors"
                aria-label="Tutup modal"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* GPS Indicator Box */}
            <div className="p-3.5 bg-surface-secondary/70 rounded-2xl border border-border/80 space-y-1 text-xs">
              <div className="flex items-center justify-between font-semibold">
                <span className="flex items-center gap-1.5 text-accent">
                  <svg className="w-3.5 h-3.5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ display: gpsLoading ? "block" : "none" }}>
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                  <span>Lokasi Geolocation GPS</span>
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-mono text-[11px]">
                  {gpsLoading ? "Mencari Titik..." : "Sinyal Terkunci"}
                </span>
              </div>
              {gpsLocation && (
                <p className="font-mono text-muted text-[11px]">
                  Lat: {gpsLocation.lat}, Long: {gpsLocation.lng} (Akurasi: ±{gpsLocation.acc}m)
                  {gpsLocation.isSimulated && <span className="text-amber-600"> • Simulasi</span>}
                </p>
              )}
            </div>

            {/* Camera / Photo Capture Viewfinder */}
            <div className="space-y-3">
              <div className="relative aspect-[4/3] bg-slate-950 rounded-2xl overflow-hidden border border-border flex items-center justify-center shadow-inner">
                {capturedPhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={capturedPhoto} alt="Selfie preview" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <video 
                      ref={videoRef} 
                      autoPlay 
                      playsInline 
                      muted 
                      className="w-full h-full object-cover"
                    />
                    {/* Live Viewfinder Indicator */}
                    {!cameraError && (
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-semibold text-white">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                        <span>KAMERA AKTIF</span>
                      </div>
                    )}
                    {cameraError && (
                      <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center p-5 text-center text-xs text-muted">
                        <p className="text-danger font-semibold mb-2">{cameraError}</p>
                        <p className="text-[11px]">Anda dapat memilih foto selfie dari galeri atau kamera bawaan:</p>
                        <input
                          type="file"
                          accept="image/*"
                          capture="user"
                          onChange={handleFallbackPhotoUpload}
                          className="mt-3 text-xs text-foreground/80"
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
              <canvas ref={canvasRef} className="hidden" />

              <div className="flex gap-2">
                {!capturedPhoto ? (
                  <button
                    onClick={takeSelfieSnapshot}
                    disabled={!!cameraError}
                    className="flex-1 py-3 bg-accent text-accent-foreground font-semibold rounded-xl text-xs shadow-sm shadow-accent/25 hover:bg-accent/90 active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2 min-h-[44px]"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    </svg>
                    <span>Ambil Foto Selfie</span>
                  </button>
                ) : (
                  <button
                    onClick={retakeSelfie}
                    className="flex-1 py-2.5 bg-surface-secondary border border-border/80 font-semibold rounded-xl text-xs hover:bg-surface-tertiary active:scale-95 transition-all min-h-[44px]"
                  >
                    Foto Ulang
                  </button>
                )}
              </div>
            </div>

            {/* Actions (Apple HIG: Dismiss & Primary Action) */}
            <div className="flex justify-end gap-2 pt-3 border-t border-border/60">
              <button
                type="button"
                onClick={handleCloseModal}
                className="px-4 py-2.5 bg-surface-secondary border border-border/80 rounded-xl text-xs font-semibold text-foreground hover:bg-surface-tertiary active:scale-95 transition-all min-h-[40px]"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={!capturedPhoto || isSubmitting}
                onClick={submitAttendance}
                className="px-5 py-2.5 bg-accent text-accent-foreground rounded-xl text-xs font-semibold shadow-sm shadow-accent/25 hover:bg-accent/90 active:scale-95 disabled:opacity-50 transition-all min-h-[40px]"
              >
                {isSubmitting ? "Menyimpan ke S3..." : "Konfirmasi & Kirim Absen"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
