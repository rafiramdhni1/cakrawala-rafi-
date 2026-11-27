"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function TeacherDashboard() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [studentPage, setStudentPage] = useState(1);
  const rowsPerPage = 5;

  const [students, setStudents] = useState([
    { id: "S01", nis: "20241001", name: "Budi Santoso", class_name: "XII RPL 1", email: "budi.santoso@smk.sch.id", group: "Alpha Dev", office: "PT Telkom Indonesia", status: "Aktif" },
    { id: "S02", nis: "20241002", name: "Siti Rahmawati", class_name: "XII RPL 1", email: "siti.rahma@smk.sch.id", group: "Alpha Dev", office: "PT Telkom Indonesia", status: "Aktif" },
    { id: "S03", nis: "20241003", name: "Ahmad Fauzi", class_name: "XII TKJ 2", email: "ahmad.f@smk.sch.id", group: "Cyber Ops", office: "Diskominfo Kota", status: "Aktif" },
    { id: "S04", nis: "20241004", name: "Dewi Lestari", class_name: "XII TKJ 2", email: "dewi.l@smk.sch.id", group: "Cyber Ops", office: "Diskominfo Kota", status: "Menunggu" },
    { id: "S05", nis: "20241005", name: "Rizky Pratama", class_name: "XII RPL 2", email: "rizky.p@smk.sch.id", group: "Pixel Studio", office: "CV Inovasi Digital", status: "Aktif" },
    { id: "S06", nis: "20241006", name: "Nabila Az-Zahra", class_name: "XII DKV 1", email: "nabila.a@smk.sch.id", group: "Creative Hub", office: "Studio Animasi Nusantara", status: "Aktif" },
    { id: "S07", nis: "20241007", name: "Fajar Nugraha", class_name: "XII RPL 2", email: "fajar.n@smk.sch.id", group: "-", office: "-", status: "Belum PKL" }
  ]);

  const [teachers, setTeachers] = useState([
    { id: "T01", nip: "198504122010011002", name: "Drs. Hendro Wibowo, M.Kom", email: "hendro.wibowo@guru.smk.sch.id", role: "Koordinator PKL", groupsCount: 4, phone: "0812-3456-7890" },
    { id: "T02", nip: "198909152014022003", name: "Sri Wahyuni, S.Pd", email: "sri.wahyuni@guru.smk.sch.id", role: "Pembimbing Lapangan", groupsCount: 3, phone: "0812-9876-5432" },
    { id: "T03", nip: "199201202018011004", name: "Arief Wicaksono, M.T", email: "arief.w@guru.smk.sch.id", role: "Pembimbing Lapangan", groupsCount: 5, phone: "0813-7788-9900" }
  ]);

  const [groups, setGroups] = useState([
    { 
      id: "G01", 
      name: "Alpha Dev", 
      leader: "Budi Santoso", 
      membersCount: 4, 
      office: "PT Telkom Indonesia", 
      teacher: "Drs. Hendro Wibowo, M.Kom", 
      status: "accept",
      letterFile: "Surat_Pengantar_AlphaDev.pdf",
      letterNo: "421.5/PKL-SMK/011/2026",
      isSigned: true,
      signedAt: "18 Nov 2026, 09:30 WIB"
    },
    { 
      id: "G02", 
      name: "Cyber Ops", 
      leader: "Ahmad Fauzi", 
      membersCount: 3, 
      office: "Diskominfo Kota", 
      teacher: "Sri Wahyuni, S.Pd", 
      status: "applying",
      letterFile: "Surat_Pengantar_CyberOps.pdf",
      letterNo: "421.5/PKL-SMK/018/2026",
      isSigned: true,
      signedAt: "20 Nov 2026, 14:15 WIB"
    },
    { 
      id: "G03", 
      name: "Pixel Studio", 
      leader: "Rizky Pratama", 
      membersCount: 2, 
      office: "CV Inovasi Digital", 
      teacher: "Arief Wicaksono, M.T", 
      status: "accept",
      letterFile: "Surat_Pengantar_PixelStudio.pdf",
      letterNo: "421.5/PKL-SMK/022/2026",
      isSigned: true,
      signedAt: "15 Nov 2026, 11:00 WIB"
    },
    { 
      id: "G04", 
      name: "Creative Hub", 
      leader: "Nabila Az-Zahra", 
      membersCount: 3, 
      office: "Studio Animasi Nusantara", 
      teacher: "Sri Wahyuni, S.Pd", 
      status: "requesting",
      letterFile: null,
      letterNo: "421.5/PKL-SMK/034/2026",
      isSigned: false,
      signedAt: null
    }
  ]);

  // Modal States
  const [modalType, setModalType] = useState(null); // 'student', 'teacher', 'group', 'qr', 'canvas', 'acc'
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  // ACC & PDF Signature State
  const [selectedGroupForAcc, setSelectedGroupForAcc] = useState(null);
  const [pdfFileName, setPdfFileName] = useState("");
  const [signatureMethod, setSignatureMethod] = useState("canvas"); // 'canvas' atau 'qr'
  const [accSuccessMessage, setAccSuccessMessage] = useState("");

  const accCanvasRef = useRef(null);
  const [isAccDrawing, setIsAccDrawing] = useState(false);
  const [hasAccSignature, setHasAccSignature] = useState(false);

  // Filtered Students
  const filteredStudents = students.filter((s) => {
    const term = searchTerm.toLowerCase();
    const matchSearch =
      s.name.toLowerCase().includes(term) ||
      s.nis.includes(term) ||
      s.class_name.toLowerCase().includes(term) ||
      s.office.toLowerCase().includes(term);
    const matchStatus = statusFilter === "all" || s.status.toLowerCase() === statusFilter.toLowerCase();
    return matchSearch && matchStatus;
  });

  const totalStudentPages = Math.ceil(filteredStudents.length / rowsPerPage) || 1;
  const paginatedStudents = filteredStudents.slice((studentPage - 1) * rowsPerPage, studentPage * rowsPerPage);

  // ACC Action Open
  const openAccModal = (group) => {
    setSelectedGroupForAcc(group);
    setPdfFileName(group.letterFile || `Surat_Pengantar_${group.name.replace(/\s+/g, "_")}.pdf`);
    setHasAccSignature(group.isSigned || false);
    setModalType("acc");
  };

  // Handle Eksekusi ACC Guru
  const handleExecuteAcc = (e) => {
    e.preventDefault();
    if (!hasAccSignature && signatureMethod === "canvas") {
      alert("Harap bubuhkan tanda tangan di canvas terlebih dahulu sebelum menyetujui.");
      return;
    }

    const updatedGroups = groups.map((g) => {
      if (g.id === selectedGroupForAcc.id) {
        return {
          ...g,
          status: "accept",
          isSigned: true,
          letterFile: pdfFileName || `Surat_Pengantar_${g.name.replace(/\s+/g, "_")}.pdf`,
          signedAt: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) + " WIB"
        };
      }
      return g;
    });

    setGroups(updatedGroups);
    setModalType(null);
    setAccSuccessMessage(`Surat PKL untuk kelompok "${selectedGroupForAcc.name}" berhasil di-ACC dan ditandatangani.`);
    setTimeout(() => setAccSuccessMessage(""), 4000);
  };

  // Canvas Handlers di Modal ACC
  const startAccDrawing = (e) => {
    const canvas = accCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    setIsAccDrawing(true);
    setHasAccSignature(true);
  };

  const drawAcc = (e) => {
    if (!isAccDrawing) return;
    const canvas = accCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.stroke();
  };

  const stopAccDrawing = () => setIsAccDrawing(false);

  const clearAccCanvas = () => {
    const canvas = accCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasAccSignature(false);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPdfFileName(file.name);
    }
  };

  // Handlers Hapus
  const handleDeleteStudent = (id) => {
    if (window.confirm("Hapus siswa ini dari daftar bimbingan Anda?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const handleDeleteTeacher = (id) => {
    if (window.confirm("Hapus data guru pendamping ini?")) {
      setTeachers(teachers.filter((t) => t.id !== id));
    }
  };

  const handleDeleteGroup = (id) => {
    if (window.confirm("Bubarkan kelompok magang ini?")) {
      setGroups(groups.filter((g) => g.id !== id));
    }
  };

  const openStudentModal = (student = null) => {
    setEditingItem(student);
    setFormData(
      student || {
        id: `S0${students.length + 1}`,
        nis: "",
        name: "",
        class_name: "XII RPL 1",
        email: "",
        group: "-",
        office: "-",
        status: "Aktif"
      }
    );
    setModalType("student");
  };

  const openTeacherModal = (teacher = null) => {
    setEditingItem(teacher);
    setFormData(
      teacher || {
        id: `T0${teachers.length + 1}`,
        nip: "",
        name: "",
        email: "",
        role: "Pembimbing Lapangan",
        groupsCount: 0,
        phone: ""
      }
    );
    setModalType("teacher");
  };

  const openGroupModal = (group = null) => {
    setEditingItem(group);
    setFormData(
      group || {
        id: `G0${groups.length + 1}`,
        name: "",
        leader: "",
        membersCount: 1,
        office: "",
        teacher: teachers[0]?.name || "",
        status: "requesting",
        letterFile: null,
        isSigned: false
      }
    );
    setModalType("group");
  };

  const handleSaveItem = (e) => {
    e.preventDefault();
    if (modalType === "student") {
      setStudents(editingItem ? students.map((s) => (s.id === editingItem.id ? formData : s)) : [...students, formData]);
    } else if (modalType === "teacher") {
      setTeachers(editingItem ? teachers.map((t) => (t.id === editingItem.id ? formData : t)) : [...teachers, formData]);
    } else if (modalType === "group") {
      setGroups(editingItem ? groups.map((g) => (g.id === editingItem.id ? formData : g)) : [...groups, formData]);
    }
    setModalType(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-16 antialiased selection:bg-accent/20 selection:text-accent">
      {/* Navigasi Atas */}
      <header className="sticky top-0 z-30 bg-surface/85 backdrop-blur-xl border-b border-border/70 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-accent to-blue-500 text-accent-foreground flex items-center justify-center font-bold text-lg shadow-sm shadow-accent/25">
              CK
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-foreground tracking-tight">Cakrawala</span>
                <span className="bg-accent/10 text-accent text-xs font-semibold px-2 py-0.5 rounded-full border border-accent/20">E-PKL</span>
              </div>
              <p className="text-xs text-muted hidden sm:block">Panel Kerja Pembimbing</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Link href="/admin" className="px-3 py-1.5 rounded-xl text-foreground/80 hover:text-foreground hover:bg-surface-secondary transition-colors hidden md:inline-block">
              Panel Admin
            </Link>
            <Link href="/student" className="px-3 py-1.5 rounded-xl text-foreground/80 hover:text-foreground hover:bg-surface-secondary transition-colors hidden md:inline-block">
              Akun Siswa
            </Link>
            <div className="h-6 w-px bg-border mx-1"></div>
            
            {/* Theme Switcher */}
            <ThemeToggle compact={true} />

            <div className="flex items-center gap-2 pl-2">
              <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center font-semibold text-sm shadow-2xs">
                G
              </div>
              <div className="hidden lg:block text-left text-xs">
                <div className="font-semibold text-foreground">Guru Pembimbing</div>
                <div className="text-muted">NIP 198504122010011002</div>
              </div>
            </div>
            <Link href="/" className="ml-2 px-3 py-1.5 rounded-xl text-danger hover:text-danger hover:bg-danger/10 transition-colors font-medium">
              Keluar
            </Link>
          </div>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {/* Notifikasi ACC Berhasil */}
        {accSuccessMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3 animate-in fade-in shadow-xs">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="text-sm">
              <span className="font-bold">Surat Telah Disetujui (ACC).</span> {accSuccessMessage}
            </div>
          </div>
        )}

        {/* Banner Utama */}
        <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-md mb-8 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Tahun Ajaran 2026/2027
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Pantau siswa PKL tanpa tumpukan berkas fisik.
              </h1>
              <p className="mt-2 text-slate-300 text-sm max-w-2xl leading-relaxed">
                Kelola penempatan magang, cek kehadiran harian, dan setujui (ACC) surat pengantar siswa langsung dari satu layar. Siswa dapat mengunduh berkas bertanda tangan digital Anda tanpa perlu bolak-balik ke ruang guru.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => {
                  const pending = groups.find(g => g.status === "requesting") || groups[0];
                  openAccModal(pending);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all cursor-pointer shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
                ACC Surat Pengantar ({groups.filter(g => g.status === "requesting").length})
              </button>
              <button
                onClick={() => setActiveTab("groups")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-medium text-sm border border-slate-700 transition-all cursor-pointer"
              >
                Daftar Kelompok &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* 4 Kartu Metrik */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {/* Kartu 1: Siswa Aktif */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Siswa Aktif di Industri</span>
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
                OK
              </div>
            </div>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-extrabold text-slate-900">
                {students.filter(s => s.status === "Aktif").length}
              </span>
              <span className="text-xs text-slate-500 font-medium">dari {students.length} siswa</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">Siswa yang sudah mulai magang dan terikat absensi harian.</p>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <button onClick={() => openStudentModal()} className="text-blue-600 hover:text-blue-800 font-semibold cursor-pointer">
                + Tambah Siswa
              </button>
              <button onClick={() => setActiveTab("students")} className="text-slate-400 hover:text-slate-600">
                Buka Tabel &rarr;
              </button>
            </div>
          </div>

          {/* Kartu 2: Menunggu ACC Surat Guru */}
          <div className="bg-white rounded-2xl p-5 border-2 border-amber-300 bg-amber-50/20 shadow-xs transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Menunggu ACC Guru</span>
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                !
              </div>
            </div>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-extrabold text-amber-700">
                {groups.filter(g => g.status === "requesting").length}
              </span>
              <span className="text-xs text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full font-bold">Butuh Tanda Tangan</span>
            </div>
            <p className="text-xs text-slate-600 mt-2">Kelompok magang yang berkasnya menunggu persetujuan dan tanda tangan Anda.</p>
            <div className="mt-4 pt-3 border-t border-amber-200/60 flex items-center justify-between text-xs">
              <button 
                onClick={() => {
                  const req = groups.find(g => g.status === "requesting") || groups[0];
                  openAccModal(req);
                }}
                className="text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer"
              >
                <span>ACC Sekarang</span> &rarr;
              </button>
              <button onClick={() => setActiveTab("groups")} className="text-slate-500 hover:text-slate-700">
                Lihat Berkas
              </button>
            </div>
          </div>

          {/* Kartu 3: Menunggu Balasan Kantor */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Menunggu Balasan Kantor</span>
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
                WAIT
              </div>
            </div>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-extrabold text-slate-900">
                {groups.filter(g => g.status === "applying").length}
              </span>
              <span className="text-xs text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full font-medium">Dalam Proses</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">Berkas sudah diserahkan ke instansi dan menunggu surat penerimaan.</p>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <button onClick={() => setActiveTab("groups")} className="text-blue-600 hover:text-blue-800 font-semibold cursor-pointer">
                Cek Mitra Kantor
              </button>
            </div>
          </div>

          {/* Kartu 4: Belum Mendapat Tempat */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Belum Dapat Tempat</span>
              <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-xs">
                0
              </div>
            </div>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-extrabold text-slate-900">
                {students.filter(s => s.status === "Belum PKL").length}
              </span>
              <span className="text-xs text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full font-medium">Butuh Bantuan</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">Siswa yang perlu diarahkan ke mitra industri sekolah.</p>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <button onClick={() => { setSearchTerm("Belum PKL"); setActiveTab("students"); }} className="text-blue-600 hover:text-blue-800 font-semibold cursor-pointer">
                Arahkan Siswa &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Tab & Tabel Kerja */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden mb-8">
          <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0">
              {[
                { id: "all", label: "Ringkasan Semua" },
                { id: "groups", label: `Kelompok & ACC Surat (${groups.length})` },
                { id: "students", label: `Data Siswa (${students.length})` },
                { id: "teachers", label: `Guru Pembimbing (${teachers.length})` },
                { id: "signatures", label: "Tanda Tangan Digital" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <input
                  type="text"
                  placeholder="Cari siswa, kelompok, kantor..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-all"
                />
                <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* TAB: KELOMPOK & FITUR ACC SURAT PKL */}
          {(activeTab === "all" || activeTab === "groups") && (
            <div className="p-5 sm:p-6 border-b border-slate-100 last:border-0">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Penempatan Kelompok & Otorisasi Surat PKL</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Periksa permohonan magang, unggah draf PDF bila ada, dan klik tombol ACC untuk menandatangani surat resmi.</p>
                </div>
                <button
                  onClick={() => openGroupModal()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  + Buat Kelompok Baru
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
                      <th className="py-3 px-4">Nama Kelompok</th>
                      <th className="py-3 px-4">Ketua & Anggota</th>
                      <th className="py-3 px-4">Instansi Kantor</th>
                      <th className="py-3 px-4">Dokumen PDF Surat</th>
                      <th className="py-3 px-4">Status Pengajuan</th>
                      <th className="py-3 px-4 text-right">Otorisasi / ACC</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {groups.map((group) => (
                      <tr key={group.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900">{group.name}</div>
                          <div className="text-[11px] font-mono text-slate-400">{group.letterNo}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-slate-800">{group.leader} (Ketua)</div>
                          <div className="text-[11px] text-slate-500">{group.membersCount} Siswa</div>
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-800">{group.office}</td>
                        <td className="py-3 px-4">
                          {group.letterFile ? (
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-mono">
                              <span className="text-rose-600 font-bold">PDF</span>
                              <span className="truncate max-w-[140px]">{group.letterFile}</span>
                            </div>
                          ) : (
                            <span className="text-xs text-slate-400 italic">Belum ada file PDF</span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              group.status === "accept"
                                ? "bg-emerald-100 text-emerald-800"
                                : group.status === "applying"
                                ? "bg-blue-100 text-blue-800"
                                : group.status === "requesting"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-rose-100 text-rose-800"
                            }`}
                          >
                            {group.status === "accept"
                              ? "Resmi Masuk / ACC"
                              : group.status === "applying"
                              ? "Menunggu Balasan Kantor"
                              : group.status === "requesting"
                              ? "Butuh Surat Guru (Menunggu ACC)"
                              : "Ditolak"}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5 justify-end">
                            {group.status === "requesting" ? (
                              <button
                                onClick={() => openAccModal(group)}
                                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-xs transition-all flex items-center gap-1.5 cursor-pointer animate-pulse"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                </svg>
                                <span>ACC & Tanda Tangani</span>
                              </button>
                            ) : (
                              <button
                                onClick={() => openAccModal(group)}
                                className="px-2.5 py-1 text-xs text-emerald-700 hover:bg-emerald-50 border border-emerald-300 font-semibold rounded-lg transition-colors cursor-pointer"
                              >
                                {group.isSigned ? "Lihat Surat ACC" : "Buka Surat"}
                              </button>
                            )}
                            <button
                              onClick={() => openGroupModal(group)}
                              className="px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 font-medium rounded-lg cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteGroup(group.id)}
                              className="px-2 py-1 text-xs text-rose-600 hover:bg-rose-50 font-medium rounded-lg cursor-pointer"
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: DATA SISWA */}
          {(activeTab === "all" || activeTab === "students") && (
            <div className="p-5 sm:p-6 border-b border-slate-100 last:border-0">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Rekap Presensi & Penempatan Siswa</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Pantau status kantor, kelompok, dan catatan kehadiran siswa secara berkala.</p>
                </div>
                <button
                  onClick={() => openStudentModal()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  + Tambah Siswa
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
                      <th className="py-3 px-4">NIS</th>
                      <th className="py-3 px-4">Nama Siswa</th>
                      <th className="py-3 px-4">Kelas</th>
                      <th className="py-3 px-4">Kelompok</th>
                      <th className="py-3 px-4">Instansi Kantor</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Tindakan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paginatedStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3 px-4 font-mono text-slate-600">{student.nis}</td>
                        <td className="py-3 px-4 font-semibold text-slate-900">
                          <div>{student.name}</div>
                          <div className="text-[11px] font-normal text-slate-400">{student.email}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-600">{student.class_name}</td>
                        <td className="py-3 px-4 text-slate-800 font-medium">{student.group}</td>
                        <td className="py-3 px-4 text-slate-600">{student.office}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              student.status === "Aktif"
                                ? "bg-emerald-100 text-emerald-800"
                                : student.status === "Menunggu"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {student.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={() => openStudentModal(student)}
                              className="px-2.5 py-1 text-xs text-blue-600 hover:text-blue-800 font-medium hover:bg-blue-50 rounded-lg cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteStudent(student.id)}
                              className="px-2.5 py-1 text-xs text-rose-600 hover:text-rose-800 font-medium hover:bg-rose-50 rounded-lg cursor-pointer"
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: GURU PEMBIMBING */}
          {(activeTab === "all" || activeTab === "teachers") && (
            <div className="p-5 sm:p-6 border-b border-slate-100 last:border-0">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Daftar Guru Pendamping</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Beban bimbingan per guru dan kontak darurat untuk koordinasi lapangan.</p>
                </div>
                <button
                  onClick={() => openTeacherModal()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  + Tambah Guru
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
                      <th className="py-3 px-4">NIP</th>
                      <th className="py-3 px-4">Nama Lengkap</th>
                      <th className="py-3 px-4">Tugas</th>
                      <th className="py-3 px-4">Beban Bimbingan</th>
                      <th className="py-3 px-4">Nomor HP</th>
                      <th className="py-3 px-4 text-right">Tindakan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {teachers.map((teacher) => (
                      <tr key={teacher.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3 px-4 font-mono text-slate-600">{teacher.nip}</td>
                        <td className="py-3 px-4 font-semibold text-slate-900">{teacher.name}</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                            {teacher.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-800">{teacher.groupsCount} Kelompok</td>
                        <td className="py-3 px-4 text-slate-600 font-mono text-xs">{teacher.phone}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => openTeacherModal(teacher)}
                            className="px-2.5 py-1 text-xs text-blue-600 hover:text-blue-800 font-medium hover:bg-blue-50 rounded-lg cursor-pointer"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* MODAL: ACC SURAT PKL DENGAN UPLOAD PDF & TANDA TANGAN DIGITAL */}
      {modalType === "acc" && selectedGroupForAcc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-1">
                  Persetujuan & ACC Surat
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Pengesahan Surat Pengantar PKL
                </h3>
              </div>
              <button
                onClick={() => setModalType(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Tutup modal"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleExecuteAcc} className="mt-4 space-y-5">
              {/* Ringkasan Kelompok Magang */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <span className="text-slate-500 block text-xs">Nama Kelompok</span>
                  <span className="font-bold text-slate-900">{selectedGroupForAcc.name}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Ketua Kelompok</span>
                  <span className="font-semibold text-slate-900">{selectedGroupForAcc.leader}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Instansi Tujuan</span>
                  <span className="font-semibold text-slate-900">{selectedGroupForAcc.office}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Nomor Surat</span>
                  <span className="font-mono text-slate-700">{selectedGroupForAcc.letterNo}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Jumlah Anggota</span>
                  <span className="font-medium text-slate-700">{selectedGroupForAcc.membersCount} Siswa</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Guru Pendamping</span>
                  <span className="font-medium text-slate-700">{selectedGroupForAcc.teacher}</span>
                </div>
              </div>

              {/* Bagian 1: Add / Unggah File Surat PDF */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  1. Berkas Surat Pengantar PKL (Format PDF)
                </label>
                
                <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-4 bg-slate-50/60 transition-colors">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-sm shrink-0">
                        PDF
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-semibold text-slate-900">
                          {pdfFileName || "Belum ada berkas PDF terpilih"}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Unggah berkas draf dari tata usaha atau gunakan draf otomatis sistem.
                        </div>
                      </div>
                    </div>

                    <label className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 rounded-xl text-xs font-semibold cursor-pointer shadow-xs whitespace-nowrap transition-colors">
                      Pilih File PDF
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Bagian 2: Lembar Pratinjau Surat Resmi */}
              <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-xs">
                <div className="text-center pb-3 border-b border-slate-200 mb-3">
                  <div className="text-xs font-bold uppercase tracking-wide text-slate-800">SMK NEGERI INDONESIA &bull; PROGRAM KEAHLIAN TEKNOLOGI</div>
                  <div className="text-[10px] text-slate-500">SURAT PENGANTAR PRAKTIK KERJA LAPANGAN (PKL) TAHUN 2026/2027</div>
                  <div className="text-[11px] font-mono text-slate-700 mt-1">Nomor: {selectedGroupForAcc.letterNo}</div>
                </div>

                <div className="text-xs text-slate-700 space-y-2 leading-relaxed">
                  <p>
                    Dengan hormat, melalui surat ini sekolah menerangkan bahwa kelompok <strong>{selectedGroupForAcc.name}</strong> yang diketuai oleh <strong>{selectedGroupForAcc.leader}</strong> ({selectedGroupForAcc.membersCount} siswa) resmi diizinkan melaksanakan Praktik Kerja Lapangan pada <strong>{selectedGroupForAcc.office}</strong>.
                  </p>
                  <p>
                    Segala ketentuan disiplin dan presensi harian siswa dipantau langsung oleh guru pembimbing melalui sistem terintegrasi Cakrawala E-PKL.
                  </p>
                </div>

                {/* Kolom Tanda Tangan Pembimbing */}
                <div className="mt-4 pt-3 border-t border-dashed border-slate-200 flex justify-end">
                  <div className="w-56 text-center text-xs">
                    <div className="text-slate-500">Semarang, {new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</div>
                    <div className="font-semibold text-slate-800 mt-0.5">Guru Pembimbing Lapangan</div>

                    {/* Area Tanda Tangan Interaktif / Live Preview */}
                    <div className="h-16 my-1.5 flex items-center justify-center border border-slate-200 rounded-lg bg-slate-50/60 overflow-hidden relative">
                      {hasAccSignature ? (
                        <div className="text-center">
                          <span className="text-emerald-700 font-serif italic font-bold text-sm">
                            {signatureMethod === "canvas" ? "Tanda Tangan Tersimpan" : "Stempel QR Valid"}
                          </span>
                          <div className="text-[9px] font-mono text-slate-400">Terverifikasi Digital</div>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-[11px] italic">
                          Menunggu goresan tanda tangan di bawah...
                        </span>
                      )}
                    </div>

                    <div className="font-bold text-slate-900 underline">{selectedGroupForAcc.teacher}</div>
                    <div className="text-[10px] text-slate-500 font-mono">NIP 198504122010011002</div>
                  </div>
                </div>
              </div>

              {/* Bagian 3: Metode Tanda Tangan Guru */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    2. Bubuhkan Tanda Tangan Digital Guru
                  </label>
                  <div className="flex gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setSignatureMethod("canvas")}
                      className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${signatureMethod === "canvas" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"}`}
                    >
                      Canvas Layar
                    </button>
                    <button
                      type="button"
                      onClick={() => { setSignatureMethod("qr"); setHasAccSignature(true); }}
                      className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${signatureMethod === "qr" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"}`}
                    >
                      Stempel QR Code
                    </button>
                  </div>
                </div>

                {signatureMethod === "canvas" ? (
                  <div className="border-2 border-dashed border-slate-300 rounded-2xl p-2 bg-slate-50 relative">
                    <canvas
                      ref={accCanvasRef}
                      width={480}
                      height={120}
                      onMouseDown={startAccDrawing}
                      onMouseMove={drawAcc}
                      onMouseUp={stopAccDrawing}
                      onMouseLeave={stopAccDrawing}
                      className="w-full h-28 bg-white rounded-xl cursor-crosshair touch-none border border-slate-200"
                    />
                    {!hasAccSignature && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-slate-400 text-xs">
                        Goreskan tanda tangan Anda di sini
                      </div>
                    )}
                    <div className="flex justify-between items-center mt-2 px-1">
                      <span className="text-[11px] text-slate-500">Tanda tangan ini akan otomatis dicetak pada berkas PDF resmi siswa.</span>
                      <button
                        type="button"
                        onClick={clearAccCanvas}
                        className="text-xs text-rose-600 hover:text-rose-800 font-semibold cursor-pointer"
                      >
                        Hapus Goresan
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="border border-slate-200 rounded-xl p-3 bg-emerald-50 text-emerald-900 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                      QR
                    </div>
                    <div className="text-xs">
                      <div className="font-bold">Stempel Digital Resmi Cakrawala Aktif</div>
                      <div className="text-emerald-700">QR code terenkripsi dengan ID CK-SIGN-{selectedGroupForAcc.id}-2026 akan disematkan ke PDF.</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Tombol Simpan & Eksekusi ACC */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium text-xs sm:text-sm cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ACC & Terbitkan Surat PKL</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tambah/Edit Siswa */}
      {modalType === "student" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              {editingItem ? "Ubah Data Siswa" : "Tambah Siswa Bimbingan"}
            </h3>
            <p className="text-xs text-slate-500 mb-4">Pastikan NIS dan kelas sesuai data pokok sekolah.</p>

            <form onSubmit={handleSaveItem} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block text-slate-700 font-medium mb-1">NIS (Nomor Induk Siswa)</label>
                <input
                  type="text"
                  required
                  value={formData.nis || ""}
                  onChange={(e) => setFormData({ ...formData, nis: e.target.value })}
                  placeholder="Contoh: 20241008"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={formData.name || ""}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nama siswa"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Kelas</label>
                  <select
                    value={formData.class_name || "XII RPL 1"}
                    onChange={(e) => setFormData({ ...formData, class_name: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                  >
                    <option value="XII RPL 1">XII RPL 1</option>
                    <option value="XII RPL 2">XII RPL 2</option>
                    <option value="XII TKJ 1">XII TKJ 1</option>
                    <option value="XII TKJ 2">XII TKJ 2</option>
                    <option value="XII DKV 1">XII DKV 1</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Status Lapangan</label>
                  <select
                    value={formData.status || "Aktif"}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Menunggu">Menunggu</option>
                    <option value="Belum PKL">Belum PKL</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Instansi Kantor</label>
                <input
                  type="text"
                  value={formData.office || ""}
                  onChange={(e) => setFormData({ ...formData, office: e.target.value })}
                  placeholder="Nama kantor tujuan"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
                >
                  Simpan Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Guru */}
      {modalType === "teacher" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              {editingItem ? "Ubah Data Guru" : "Tambah Guru Pembimbing"}
            </h3>
            <p className="text-xs text-slate-500 mb-4">Masukkan data pengajar pendamping siswa magang.</p>

            <form onSubmit={handleSaveItem} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block text-slate-700 font-medium mb-1">NIP</label>
                <input
                  type="text"
                  required
                  value={formData.nip || ""}
                  onChange={(e) => setFormData({ ...formData, nip: e.target.value })}
                  placeholder="Contoh: 198504122010011002"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  value={formData.name || ""}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nama lengkap pengajar"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Email Sekolah</label>
                <input
                  type="email"
                  required
                  value={formData.email || ""}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="guru@smk.sch.id"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Tugas Utama</label>
                <select
                  value={formData.role || "Pembimbing Lapangan"}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                >
                  <option value="Koordinator PKL">Koordinator PKL</option>
                  <option value="Pembimbing Lapangan">Pembimbing Lapangan</option>
                  <option value="Ketua Jurusan">Ketua Jurusan</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
                >
                  Simpan Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Kelompok Biasa */}
      {modalType === "group" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              {editingItem ? "Ubah Kelompok Magang" : "Buat Kelompok Baru"}
            </h3>
            <p className="text-xs text-slate-500 mb-4">Satukan siswa yang mengajukan permohonan ke instansi yang sama.</p>

            <form onSubmit={handleSaveItem} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block text-slate-700 font-medium mb-1">Nama Kelompok</label>
                <input
                  type="text"
                  required
                  value={formData.name || ""}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Contoh: Alpha Dev"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Ketua Kelompok</label>
                <input
                  type="text"
                  required
                  value={formData.leader || ""}
                  onChange={(e) => setFormData({ ...formData, leader: e.target.value })}
                  placeholder="Nama siswa ketua"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Instansi Kantor</label>
                <input
                  type="text"
                  required
                  value={formData.office || ""}
                  onChange={(e) => setFormData({ ...formData, office: e.target.value })}
                  placeholder="Nama perusahaan"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Status Berkas</label>
                <select
                  value={formData.status || "requesting"}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                >
                  <option value="requesting">Butuh Surat Guru (Menunggu ACC)</option>
                  <option value="applying">Menunggu Balasan Kantor</option>
                  <option value="accept">Resmi Masuk / ACC</option>
                  <option value="rejected">Ditolak Instansi</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
                >
                  Simpan Kelompok
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
