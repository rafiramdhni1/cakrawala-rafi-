"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SubmitAbsencePage() {
  const router = useRouter();
  const [status, setStatus] = useState("sick");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  // GPS Coordinates for absence
  const [gps, setGps] = useState({ lat: -6.917464, lng: 107.619123 });

  useEffect(() => {
    if (typeof window !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setGps({
            lat: Number(pos.coords.latitude.toFixed(6)),
            lng: Number(pos.coords.longitude.toFixed(6))
          });
        },
        () => {
          // Default fallback
        },
        { timeout: 5000 }
      );
    }
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Ukuran file maksimal 5MB!");
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (notes.trim().length <= 30) {
      setError("Keterangan izin atau sakit wajib lebih dari 30 karakter!");
      return;
    }
    setError("");
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);

      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} WIB`;
      const dateStr = now.toISOString().split("T")[0];

      const newAbsenceRecord = {
        id: `att-abs-${Date.now()}`,
        date: dateStr,
        status: status === "sick" ? "Sakit" : "Izin",
        time: timeStr,
        location: `Lokasi Pengajuan (Lat: ${gps.lat}, Long: ${gps.lng})`,
        notes: notes.trim(),
        documentKey: selectedFile ? `absences/${selectedFile.name}` : null,
        createdAt: Date.now()
      };

      if (typeof window !== "undefined") {
        const existing = sessionStorage.getItem("cakrawala_student_attendances");
        let list = [];
        if (existing) {
          try {
            list = JSON.parse(existing);
          } catch (e) {
            console.error(e);
          }
        }
        sessionStorage.setItem("cakrawala_student_attendances", JSON.stringify([newAbsenceRecord, ...list]));
      }

      alert("Pengajuan izin/sakit berhasil dikirim! Anda memiliki batas waktu 1 jam jika ingin membatalkan pengajuan ini.");
      router.push("/student/attendance");
    }, 1200);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-2xl mx-auto pb-12">
      <div className="flex items-center gap-4">
        <Link 
          href="/student/attendance"
          className="p-2.5 bg-surface border border-border rounded-xl hover:bg-surface-secondary transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Pengajuan Izin / Sakit PKL</h2>
          <p className="text-muted text-sm">Sampaikan alasan dengan jelas (&gt;30 karakter) dan lampirkan bukti pendukung jika ada.</p>
        </div>
      </div>

      <div className="p-4 bg-accent/5 border border-accent/20 rounded-2xl text-xs text-muted flex items-center gap-2">
        <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>
          <strong>Kebijakan Sistem:</strong> Setiap pengajuan izin atau sakit dapat diubah atau dibatalkan langsung oleh siswa dalam jendela waktu <strong>1 jam</strong> setelah pengajuan dikirimkan.
        </span>
      </div>

      <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-3xl p-8 shadow-surface space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2">Jenis Ketidakhadiran <span className="text-danger">*</span></label>
          <select 
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-4 py-3 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent text-sm"
          >
            <option value="sick">Sakit (Kondisi medis / istirahat)</option>
            <option value="permission">Izin (Keperluan mendesak / keluarga / dinas sekolah)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Keterangan Alasan Lengkap <span className="text-danger">*</span>
          </label>
          <textarea 
            rows={4}
            required
            placeholder="Jelaskan alasan izin atau sakit secara rinci dan jelas (minimal wajib lebih dari 30 karakter)..."
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              if (e.target.value.trim().length > 30) setError("");
            }}
            className="w-full px-4 py-3 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent text-sm"
          />
          <div className="flex justify-between items-center mt-2">
            <span className={`text-xs font-mono font-medium ${notes.trim().length <= 30 ? "text-danger" : "text-success"}`}>
              {notes.trim().length} / 30 karakter minimum
            </span>
            {error && <span className="text-xs text-danger font-semibold">{error}</span>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Unggah Berkas Pendukung (Surat Dokter / Surat Izin Orang Tua)
          </label>
          <input
            type="file"
            ref={fileInputRef}
            accept=".pdf,image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />

          <div 
            onClick={() => fileInputRef.current?.click()}
            className="p-6 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center bg-surface-secondary/30 hover:bg-surface-secondary/60 transition-all cursor-pointer"
          >
            <svg className="w-8 h-8 text-accent mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            <p className="font-semibold text-sm mb-1">
              {selectedFile ? `Berkas Terpilih: ${selectedFile.name}` : "Klik untuk unggah surat dokter / izin (Opsional)"}
            </p>
            <p className="text-xs text-muted">Format: JPG, PNG, PDF (Maks. 5MB)</p>
          </div>

          {selectedFile && (
            <div className="mt-3 p-3 bg-surface-secondary rounded-xl border border-border flex items-center justify-between text-xs">
              <div>
                <span className="font-semibold">{selectedFile.name}</span>
                <span className="text-muted ml-2">({(selectedFile.size / 1024).toFixed(1)} KB)</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFile(null)}
                className="text-danger hover:underline font-semibold"
              >
                Hapus Berkas
              </button>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-separator flex items-center justify-end gap-3">
          <Link
            href="/student/attendance"
            className="px-6 py-2.5 min-h-[44px] inline-flex items-center justify-center bg-surface-secondary border border-border rounded-xl font-medium text-sm hover:bg-surface-tertiary active:scale-[0.98] transition-all"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 min-h-[44px] inline-flex items-center justify-center bg-accent text-accent-foreground rounded-xl font-semibold text-sm shadow-xs hover:bg-accent/90 active:scale-[0.98] disabled:opacity-50 transition-all gap-2 cursor-pointer"
          >
            {isSubmitting ? "Mengirim Pengajuan..." : "Kirim Pengajuan Izin"}
          </button>
        </div>
      </form>
    </div>
  );
}
