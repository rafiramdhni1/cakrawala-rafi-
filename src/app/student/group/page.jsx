"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function StudentGroupPage() {
  const [hasGroup, setHasGroup] = useState(true);
  const [isLeader, setIsLeader] = useState(true); // User adalah ketua kelompok
  const [newMemberNis, setNewMemberNis] = useState("");
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);

  // File upload state for acceptance proof
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const [group, setGroup] = useState({
    name: "Kelompok CyberNet Sutos",
    status: "accept", // 'requesting' | 'applying' | 'accept' | 'rejected'
    office: "PT Cyber Solusi Nusantara (Jl. Sudirman No. 45, Bandung)",
    teacher: "Bapak Budi Santoso, S.Kom.",
    members: [
      { name: "Ahmad Rizki Pratama", nis: "20261001", isLeader: true },
      { name: "Siti Nurhaliza", nis: "20261012", isLeader: false },
      { name: "Dimas Anggara", nis: "20261025", isLeader: false }
    ],
    requestLetterKey: "request_letters/surat-pengantar-tkj-2026.pdf",
    acceptanceDocumentKey: "acceptances/bukti-diterima-dudi.pdf",
    rejectionReason: null
  });

  // Load from sessionStorage if available
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("cakrawala_student_group");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setGroup((prev) => ({ ...prev, ...parsed }));
          setHasGroup(true);
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  // Update session storage helper
  const syncGroupState = (updatedGroup) => {
    setGroup(updatedGroup);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("cakrawala_student_group", JSON.stringify(updatedGroup));
    }
  };

  // Demo status switcher for live QA / review
  const switchDemoStatus = (newStatus) => {
    let updated;
    if (newStatus === "no_group") {
      setHasGroup(false);
      return;
    }
    setHasGroup(true);

    if (newStatus === "requesting") {
      updated = {
        ...group,
        status: "requesting",
        requestLetterKey: null,
        acceptanceDocumentKey: null,
        rejectionReason: null
      };
    } else if (newStatus === "requesting_with_letter") {
      updated = {
        ...group,
        status: "requesting",
        requestLetterKey: "request_letters/surat-pengantar-resmi.pdf",
        acceptanceDocumentKey: null,
        rejectionReason: null
      };
    } else if (newStatus === "applying") {
      updated = {
        ...group,
        status: "applying",
        requestLetterKey: "request_letters/surat-pengantar-resmi.pdf",
        acceptanceDocumentKey: "acceptances/bukti-terima-kantor.pdf",
        rejectionReason: null
      };
    } else if (newStatus === "accept") {
      updated = {
        ...group,
        status: "accept",
        requestLetterKey: "request_letters/surat-pengantar-resmi.pdf",
        acceptanceDocumentKey: "acceptances/bukti-terima-kantor.pdf",
        rejectionReason: null
      };
    } else if (newStatus === "rejected") {
      updated = {
        ...group,
        status: "rejected",
        requestLetterKey: null,
        acceptanceDocumentKey: null,
        rejectionReason: "Kuota penerimaan siswa PKL di PT Cyber Solusi Nusantara telah penuh untuk periode ini. Silakan ajukan ke kantor mitra alternatif."
      };
    }
    syncGroupState(updated);
  };

  // Kick member (Leader only, during 'requesting')
  const handleKickMember = (memberNis) => {
    if (group.status !== "requesting") {
      alert("Anggota hanya dapat diubah saat status kelompok masih 'requesting'!");
      return;
    }
    if (window.confirm(`Yakin ingin mengeluarkan anggota dengan NIS ${memberNis}?`)) {
      const updatedMembers = group.members.filter((m) => m.nis !== memberNis);
      const updated = { ...group, members: updatedMembers };
      syncGroupState(updated);
    }
  };

  // Add member (Leader only, during 'requesting')
  const handleAddMember = (e) => {
    e.preventDefault();
    if (group.status !== "requesting") {
      alert("Anggota hanya dapat ditambah saat status kelompok masih 'requesting'!");
      return;
    }
    const trimmed = newMemberNis.trim();
    if (!trimmed) return;
    if (group.members.some((m) => m.nis === trimmed)) {
      alert("Siswa dengan NIS tersebut sudah ada di kelompok!");
      return;
    }
    if (group.members.length >= 4) {
      alert("Maksimal anggota kelompok adalah 4 siswa!");
      return;
    }

    const updated = {
      ...group,
      members: [...group.members, { name: `Siswa TKJ (NIS: ${trimmed})`, nis: trimmed, isLeader: false }]
    };
    syncGroupState(updated);
    setNewMemberNis("");
    setShowAddMemberModal(false);
  };

  // Dissolve / delete group (Leader only, during 'requesting')
  const handleDeleteGroup = () => {
    if (group.status !== "requesting") {
      alert("Kelompok hanya dapat dibubarkan saat status masih 'requesting'!");
      return;
    }
    if (window.confirm("PERINGATAN: Apakah Anda yakin ingin membatalkan & membubarkan kelompok PKL ini? Seluruh data pengajuan akan dihapus.")) {
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("cakrawala_student_group");
      }
      setHasGroup(false);
      alert("Kelompok berhasil dibubarkan.");
    }
  };

  // File change handler
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert("Ukuran file maksimal 10MB!");
        return;
      }
      setSelectedFile(file);
    }
  };

  // Upload Acceptance Proof
  const handleUploadAcceptanceProof = () => {
    if (!selectedFile) {
      alert("Silakan pilih file bukti penerimaan terlebih dahulu!");
      return;
    }

    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      const updated = {
        ...group,
        status: "applying",
        acceptanceDocumentKey: `acceptances/${selectedFile.name}`
      };
      syncGroupState(updated);
      setSelectedFile(null);
      alert("Bukti penerimaan kantor berhasil diunggah ke S3! Status kelompok kini 'applying' menunggu verifikasi akhir guru.");
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 pb-12">
      {/* Simulation / QA Status Bar (Apple Segmented Control Style) */}
      <div className="p-3.5 bg-surface-secondary/80 border border-border/80 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs shadow-2xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="font-semibold text-foreground">Mode Uji Alur PKL:</span>
          <span className="text-muted text-[11px]">Simulasi status tanpa ubah database:</span>
        </div>
        <div className="flex flex-wrap items-center p-1 bg-surface-tertiary/50 border border-border/60 rounded-xl gap-1">
          <button
            onClick={() => switchDemoStatus("requesting")}
            className={`px-3 py-1.5 rounded-lg font-medium text-xs transition-all ${
              hasGroup && group.status === "requesting" && !group.requestLetterKey
                ? "bg-surface text-foreground shadow-xs font-semibold"
                : "text-muted hover:text-foreground"
            }`}
          >
            1. Requesting
          </button>
          <button
            onClick={() => switchDemoStatus("requesting_with_letter")}
            className={`px-3 py-1.5 rounded-lg font-medium text-xs transition-all ${
              hasGroup && group.status === "requesting" && group.requestLetterKey
                ? "bg-surface text-foreground shadow-xs font-semibold"
                : "text-muted hover:text-foreground"
            }`}
          >
            2. Surat Siap
          </button>
          <button
            onClick={() => switchDemoStatus("applying")}
            className={`px-3 py-1.5 rounded-lg font-medium text-xs transition-all ${
              hasGroup && group.status === "applying"
                ? "bg-surface text-foreground shadow-xs font-semibold"
                : "text-muted hover:text-foreground"
            }`}
          >
            3. Applying
          </button>
          <button
            onClick={() => switchDemoStatus("accept")}
            className={`px-3 py-1.5 rounded-lg font-medium text-xs transition-all ${
              hasGroup && group.status === "accept"
                ? "bg-emerald-600 text-white shadow-xs font-semibold"
                : "text-muted hover:text-foreground"
            }`}
          >
            4. Accept (Aktif)
          </button>
          <button
            onClick={() => switchDemoStatus("rejected")}
            className={`px-3 py-1.5 rounded-lg font-medium text-xs transition-all ${
              hasGroup && group.status === "rejected"
                ? "bg-danger text-white shadow-xs font-semibold"
                : "text-muted hover:text-foreground"
            }`}
          >
            5. Ditolak
          </button>
          <button
            onClick={() => switchDemoStatus("no_group")}
            className={`px-3 py-1.5 rounded-lg font-medium text-xs transition-all ${
              !hasGroup
                ? "bg-surface text-foreground shadow-xs font-semibold"
                : "text-muted hover:text-foreground"
            }`}
          >
            Belum Ada Grup
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Manajemen Kelompok & Tempat PKL</h2>
          <p className="text-muted text-sm">
            Pantau alur persetujuan, kelola anggota kelompok, unduh surat pengantar, dan unggah surat balasan DUDI.
          </p>
        </div>
        {!hasGroup && (
          <Link
            href="/student/group/create"
            className="px-5 py-2.5 bg-accent text-accent-foreground font-medium text-sm rounded-xl flex items-center gap-2 shadow-surface hover:bg-accent/90 transition-all self-start"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Buat Kelompok Baru</span>
          </Link>
        )}
      </div>

      {hasGroup ? (
        <div className="space-y-6">
          {/* Status Alert Banner */}
          {group.status === "requesting" && (
            <div className="p-5 bg-warning/10 border border-warning/20 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-warning shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h4 className="font-bold text-sm text-warning">Status: Usulan PKL Diajukan (Requesting)</h4>
                  <p className="text-xs text-muted mt-0.5">
                    {group.requestLetterKey 
                      ? "Guru pembimbing telah menandatangani & menerbitkan Surat Pengantar PKL. Silakan unduh surat dan bawa ke kantor DUDI, lalu unggah bukti penerimaan."
                      : "Menunggu Guru Pembimbing meninjau pengajuan dan menerbitkan Surat Pengantar resmi bertanda tangan digital (QR/Canvas)."}
                  </p>
                </div>
              </div>
              {isLeader && (
                <button
                  onClick={handleDeleteGroup}
                  className="px-4 py-2 bg-danger/10 hover:bg-danger/20 text-danger border border-danger/20 rounded-xl text-xs font-semibold shrink-0 transition-all"
                >
                  Bubarkan Kelompok
                </button>
              )}
            </div>
          )}

          {group.status === "applying" && (
            <div className="p-5 bg-accent/10 border border-accent/20 rounded-3xl flex items-start gap-3">
              <svg className="w-6 h-6 text-accent shrink-0 mt-0.5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className="font-bold text-sm text-accent">Status: Bukti Penerimaan Diunggah (Applying)</h4>
                <p className="text-xs text-muted mt-0.5">
                  Surat balasan / bukti penerimaan kantor telah tersimpan di S3. Guru Pembimbing sedang memverifikasi dokumen tersebut sebelum membuka akses absensi PKL.
                </p>
              </div>
            </div>
          )}

          {group.status === "accept" && (
            <div className="p-5 bg-success/10 border border-success/20 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-success shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <h4 className="font-bold text-sm text-success">Status: Resmi Diterima & Aktif PKL (Accept)</h4>
                  <p className="text-xs text-muted mt-0.5">
                    Kelompok Anda telah resmi aktif melaksanakan kegiatan PKL. Modul Absensi Harian dan Jurnal Kegiatan telah dibuka.
                  </p>
                </div>
              </div>
              <Link
                href="/student/attendance"
                className="px-5 py-2.5 bg-success text-success-foreground rounded-xl text-xs font-semibold shadow-surface hover:bg-success/90 shrink-0 transition-all flex items-center gap-1.5"
              >
                <span>Buka Menu Absensi</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          )}

          {group.status === "rejected" && (
            <div className="p-6 bg-danger/10 border border-danger/20 rounded-3xl space-y-4">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-danger shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h4 className="font-bold text-base text-danger">Pengajuan Kelompok PKL Ditolak</h4>
                  <p className="text-xs text-muted mt-1">
                    Alasan dari Guru Pembimbing:
                  </p>
                  <div className="mt-2 p-3 bg-surface rounded-xl border border-danger/30 text-xs font-medium text-danger">
                    "{group.rejectionReason || "Pengajuan kelompok ditolak oleh pihak pembimbing atau kantor tujuan."}"
                  </div>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Link
                  href="/student/group/create"
                  className="px-5 py-2.5 bg-accent text-accent-foreground rounded-xl text-xs font-semibold shadow-surface hover:bg-accent/90 transition-all"
                >
                  Ajukan Ulang Kelompok Baru
                </Link>
              </div>
            </div>
          )}

          {/* Group Main Card */}
          <div className="bg-surface border border-border rounded-3xl p-8 shadow-surface">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-separator">
              <div>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full border mb-2 inline-block ${
                  group.status === "accept" 
                    ? "bg-success/10 text-success border-success/20"
                    : group.status === "applying"
                    ? "bg-accent/10 text-accent border-accent/20"
                    : group.status === "rejected"
                    ? "bg-danger/10 text-danger border-danger/20"
                    : "bg-warning/10 text-warning border-warning/20"
                }`}>
                  Status: {group.status.toUpperCase()}
                </span>
                <h3 className="text-2xl font-bold">{group.name}</h3>
              </div>

              {/* Download Surat Pengantar Button */}
              <div className="flex gap-3">
                {group.requestLetterKey ? (
                  <button 
                    onClick={() => alert(`Mengunduh file: ${group.requestLetterKey} dari S3 storage...`)}
                    className="px-4 py-2.5 bg-accent text-accent-foreground rounded-xl font-medium text-sm flex items-center gap-2 shadow-surface hover:bg-accent/90 transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Unduh Surat Pengantar Resmi (PDF)</span>
                  </button>
                ) : (
                  <button 
                    disabled
                    className="px-4 py-2.5 bg-surface-secondary border border-border rounded-xl font-medium text-sm flex items-center gap-2 opacity-50 cursor-not-allowed text-muted"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Surat Pengantar Sedang Diproses</span>
                  </button>
                )}
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 bg-surface-secondary rounded-2xl border border-border">
                <p className="text-xs text-muted mb-1">Kantor Penempatan (DUDI)</p>
                <p className="font-semibold text-sm">{group.office}</p>
              </div>
              <div className="p-4 bg-surface-secondary rounded-2xl border border-border">
                <p className="text-xs text-muted mb-1">Guru Pendamping / Mentor</p>
                <p className="font-semibold text-sm">{group.teacher}</p>
              </div>
              <div className="p-4 bg-surface-secondary rounded-2xl border border-border">
                <p className="text-xs text-muted mb-1">Total Anggota</p>
                <p className="font-semibold text-sm">{group.members.length} Siswa TKJ</p>
              </div>
            </div>

            {/* Members Section */}
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-base flex items-center gap-2">
                <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>Anggota Kelompok PKL</span>
              </h4>

              {/* Add member button (Only active on status 'requesting' for Leader) */}
              {isLeader && group.status === "requesting" && group.members.length < 4 && (
                <button
                  onClick={() => setShowAddMemberModal(true)}
                  className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>+ Tambah Anggota (Maks. 4)</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {group.members.map((member, i) => (
                <div key={i} className="p-4 bg-surface-secondary/50 rounded-2xl border border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full font-bold flex items-center justify-center text-sm ${
                      member.isLeader ? "bg-accent text-accent-foreground" : "bg-surface-tertiary text-muted"
                    }`}>
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-sm flex items-center gap-1.5">
                        <span>{member.name}</span>
                        {member.isLeader && (
                          <span className="text-[10px] px-1.5 py-0.5 bg-accent/10 text-accent rounded-full border border-accent/20">
                            Ketua
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-muted font-mono">NIS: {member.nis}</p>
                    </div>
                  </div>

                  {/* Kick member button (Only active during 'requesting' for Leader on non-leader members) */}
                  {isLeader && group.status === "requesting" && !member.isLeader && (
                    <button
                      onClick={() => handleKickMember(member.nis)}
                      title="Keluarkan anggota ini"
                      className="text-muted hover:text-danger p-1 rounded-lg transition-all"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Upload Acceptance Proof Section */}
          <div className="bg-surface border border-border rounded-3xl p-8 shadow-surface space-y-4">
            <div>
              <h4 className="font-bold text-lg">Bukti Surat Penerimaan Instansi (DUDI)</h4>
              <p className="text-muted text-sm mt-1">
                Setelah kantor menyetujui permohonan PKL dari Surat Pengantar, unggah foto/scan surat balasan bertanda tangan perusahaan ke S3 untuk diverifikasi oleh guru.
              </p>
            </div>

            {group.acceptanceDocumentKey ? (
              <div className="p-5 bg-surface-secondary rounded-2xl border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-success/10 text-success flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{group.acceptanceDocumentKey}</p>
                    <p className="text-xs text-muted">Berkas tersimpan aman di S3 (acceptances/*)</p>
                  </div>
                </div>
                <button
                  onClick={() => alert(`Mengunduh berkas S3: ${group.acceptanceDocumentKey}`)}
                  className="text-xs font-semibold text-accent hover:underline"
                >
                  Lihat Berkas Terunggah
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".pdf,image/png,image/jpeg,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="p-8 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center bg-surface-secondary/30 hover:bg-surface-secondary/60 transition-all cursor-pointer"
                >
                  <svg className="w-10 h-10 text-accent mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <p className="font-semibold text-sm mb-1">
                    {selectedFile ? `File Dipilih: ${selectedFile.name}` : "Klik untuk memilih file bukti penerimaan"}
                  </p>
                  <p className="text-xs text-muted">Format: PDF, PNG, JPG (Maks. 10MB)</p>
                </div>

                {selectedFile && (
                  <div className="flex items-center justify-between p-4 bg-surface-secondary rounded-2xl border border-border">
                    <div className="text-xs">
                      <p className="font-semibold">{selectedFile.name}</p>
                      <p className="text-muted">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <button
                      onClick={handleUploadAcceptanceProof}
                      disabled={isUploading}
                      className="px-5 py-2.5 bg-accent text-accent-foreground rounded-xl text-xs font-semibold shadow-surface hover:bg-accent/90 disabled:opacity-50 transition-all"
                    >
                      {isUploading ? "Mengunggah ke S3..." : "Kirim Bukti Penerimaan"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-surface border border-border rounded-3xl p-12 text-center shadow-surface space-y-4">
          <svg className="w-16 h-16 text-muted mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <h3 className="text-xl font-bold">Anda Belum Memiliki Kelompok PKL</h3>
          <p className="text-muted text-sm max-w-md mx-auto">
            Silakan buat kelompok baru dan daftarkan rekan-rekan jurusan TKJ Anda untuk memulai alur pengajuan PKL.
          </p>
          <Link
            href="/student/group/create"
            className="px-6 py-3 bg-accent text-accent-foreground font-medium text-sm rounded-xl inline-flex items-center gap-2 shadow-surface hover:bg-accent/90 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Buat Kelompok Sekarang</span>
          </Link>
        </div>
      )}

      {/* Modal Tambah Anggota */}
      {showAddMemberModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-lg font-bold">Tambah Anggota Kelompok</h3>
            <p className="text-xs text-muted">
              Masukkan NIS teman sekelas yang belum memiliki kelompok PKL.
            </p>
            <form onSubmit={handleAddMember} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Nomor Induk Siswa (Contoh: 20261019)"
                value={newMemberNis}
                onChange={(e) => setNewMemberNis(e.target.value)}
                className="w-full px-4 py-2.5 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
              <div className="flex justify-end gap-2 pt-2 border-t border-separator">
                <button
                  type="button"
                  onClick={() => setShowAddMemberModal(false)}
                  className="px-4 py-2 bg-surface-secondary border border-border rounded-xl text-xs font-semibold hover:bg-surface-tertiary"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-accent text-accent-foreground rounded-xl text-xs font-semibold shadow-surface hover:bg-accent/90"
                >
                  Tambahkan Anggota
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
