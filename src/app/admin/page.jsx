"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview"); // 'overview', 'offices', 'students', 'teachers', 'groups', 'attendances'
  const [searchTerm, setSearchTerm] = useState("");

  // Data Mitra Kantor (Sesuai skema offices.js)
  const [offices, setOffices] = useState([
    { id: "O01", name: "PT Telkom Indonesia", address: "Jl. Pahlawan No. 10, Semarang", field: "Telekomunikasi & Jaringan", phone: "024-8412345", email: "pkl@telkom.co.id", quota: 8, is_verified: true },
    { id: "O02", name: "Diskominfo Provinsi", address: "Jl. Pemuda No. 45, Semarang", field: "Pemerintahan & Layanan Publik", phone: "024-3511222", email: "diskominfo@prov.go.id", quota: 6, is_verified: true },
    { id: "O03", name: "CV Inovasi Digital", address: "Kawasan Industri Candi Blok A-12", field: "Pengembangan Perangkat Lunak", phone: "0811-2233-4455", email: "hr@inovasidigital.id", quota: 4, is_verified: true },
    { id: "O04", name: "Studio Animasi Nusantara", address: "Ruko Mataram Square No. 3", field: "Multimedia & Desain Grafis", phone: "0812-9988-7766", email: "studio@animasinusantara.com", quota: 3, is_verified: true },
    { id: "O05", name: "Bengkel Sentosa Motor", address: "Jl. Brigjen Sudiarto No. 108", field: "Otomotif & Permesinan", phone: "024-6712399", email: "sentosa.motor@gmail.com", quota: 4, is_verified: false },
    { id: "O06", name: "Nusa Network Solution", address: "Jl. Veteran No. 14, Semarang", field: "Infrastruktur IT & Server", phone: "0813-4455-6677", email: "admin@nusanet.id", quota: 5, is_verified: false }
  ]);

  // Data Siswa PKL (Sesuai skema users.js)
  const [students, setStudents] = useState([
    { id: "S01", nis: "20241001", name: "Budi Santoso", class_name: "XII RPL 1", email: "budi.santoso@smk.sch.id", group: "Alpha Dev", office: "PT Telkom Indonesia", status: "Aktif" },
    { id: "S02", nis: "20241002", name: "Siti Rahmawati", class_name: "XII RPL 1", email: "siti.rahma@smk.sch.id", group: "Alpha Dev", office: "PT Telkom Indonesia", status: "Aktif" },
    { id: "S03", nis: "20241003", name: "Ahmad Fauzi", class_name: "XII TKJ 2", email: "ahmad.f@smk.sch.id", group: "Cyber Ops", office: "Diskominfo Provinsi", status: "Aktif" },
    { id: "S04", nis: "20241004", name: "Dewi Lestari", class_name: "XII TKJ 2", email: "dewi.l@smk.sch.id", group: "Cyber Ops", office: "Diskominfo Provinsi", status: "Menunggu" },
    { id: "S05", nis: "20241005", name: "Rizky Pratama", class_name: "XII RPL 2", email: "rizky.p@smk.sch.id", group: "Pixel Studio", office: "CV Inovasi Digital", status: "Aktif" },
    { id: "S06", nis: "20241006", name: "Nabila Az-Zahra", class_name: "XII DKV 1", email: "nabila.a@smk.sch.id", group: "Creative Hub", office: "Studio Animasi Nusantara", status: "Aktif" },
    { id: "S07", nis: "20241007", name: "Fajar Nugraha", class_name: "XII RPL 2", email: "fajar.n@smk.sch.id", group: "-", office: "-", status: "Belum PKL" }
  ]);

  // Data Guru Pembimbing
  const [teachers, setTeachers] = useState([
    { id: "T01", nip: "198504122010011002", name: "Drs. Hendro Wibowo, M.Kom", email: "hendro.wibowo@guru.smk.sch.id", role: "Koordinator PKL", groupsCount: 4, phone: "0812-3456-7890" },
    { id: "T02", nip: "198909152014022003", name: "Sri Wahyuni, S.Pd", email: "sri.wahyuni@guru.smk.sch.id", role: "Pembimbing Lapangan", groupsCount: 3, phone: "0812-9876-5432" },
    { id: "T03", nip: "199201202018011004", name: "Arief Wicaksono, M.T", email: "arief.w@guru.smk.sch.id", role: "Pembimbing Lapangan", groupsCount: 5, phone: "0813-7788-9900" }
  ]);

  // Data Kelompok PKL (Sesuai skema groups.js)
  const [groups, setGroups] = useState([
    { id: "G01", name: "Alpha Dev", leader: "Budi Santoso", membersCount: 4, office: "PT Telkom Indonesia", teacher: "Drs. Hendro Wibowo, M.Kom", status: "accept" },
    { id: "G02", name: "Cyber Ops", leader: "Ahmad Fauzi", membersCount: 3, office: "Diskominfo Provinsi", teacher: "Sri Wahyuni, S.Pd", status: "applying" },
    { id: "G03", name: "Pixel Studio", leader: "Rizky Pratama", membersCount: 2, office: "CV Inovasi Digital", teacher: "Arief Wicaksono, M.T", status: "accept" },
    { id: "G04", name: "Creative Hub", leader: "Nabila Az-Zahra", membersCount: 3, office: "Studio Animasi Nusantara", teacher: "Sri Wahyuni, S.Pd", status: "requesting" }
  ]);

  // Data Rekap Presensi (Sesuai skema attendances.js)
  const [attendances, setAttendances] = useState([
    { id: "A01", studentName: "Budi Santoso", class_name: "XII RPL 1", date: "23 Nov 2026", time: "07:25 WIB", status: "present", notes: "Hadir tepat waktu di kantor", location: "-6.9924, 110.4201 (Radius aman)" },
    { id: "A02", studentName: "Siti Rahmawati", class_name: "XII RPL 1", date: "23 Nov 2026", time: "07:28 WIB", status: "present", notes: "Hadir tepat waktu di kantor", location: "-6.9925, 110.4200 (Radius aman)" },
    { id: "A03", studentName: "Ahmad Fauzi", class_name: "XII TKJ 2", date: "23 Nov 2026", time: "07:35 WIB", status: "present", notes: "Hadir di ruang server", location: "-6.9811, 110.4122 (Radius aman)" },
    { id: "A04", studentName: "Dewi Lestari", class_name: "XII TKJ 2", date: "23 Nov 2026", time: "08:10 WIB", status: "sick", notes: "Sakit demam sejak semalam, surat dokter terlampir di akun.", location: "Rumah siswa" },
    { id: "A05", studentName: "Rizky Pratama", class_name: "XII RPL 2", date: "23 Nov 2026", time: "07:40 WIB", status: "permission", notes: "Izin menghadiri pemakaman keluarga kandung, izin disetujui pembimbing.", location: "Luar area kantor" }
  ]);

  // Modal State
  const [modalType, setModalType] = useState(null); // 'office', 'student', 'teacher', 'group'
  const [editingItem, setEditingItem] = useState(null);
  const [officeForm, setOfficeForm] = useState({ name: "", address: "", field: "", phone: "", email: "", quota: 4 });

  // Aksi Verifikasi Kantor Cepat
  const handleVerifyOffice = (id) => {
    setOffices(offices.map((o) => (o.id === id ? { ...o, is_verified: true } : o)));
  };

  const handleDeleteOffice = (id) => {
    if (window.confirm("Hapus mitra industri ini dari sistem master data?")) {
      setOffices(offices.filter((o) => o.id !== id));
    }
  };

  const openOfficeModal = (office = null) => {
    setEditingItem(office);
    if (office) {
      setOfficeForm(office);
    } else {
      setOfficeForm({
        name: "",
        address: "",
        field: "Teknologi Informasi",
        phone: "",
        email: "",
        quota: 4
      });
    }
    setModalType("office");
  };

  const handleSaveOffice = (e) => {
    e.preventDefault();
    if (editingItem) {
      setOffices(offices.map((o) => (o.id === editingItem.id ? { ...o, ...officeForm } : o)));
    } else {
      const newOffice = {
        id: `O0${offices.length + 1}`,
        ...officeForm,
        is_verified: true
      };
      setOffices([...offices, newOffice]);
    }
    setModalType(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Utama Admin */}
      <div className="bg-surface rounded-3xl p-6 sm:p-7 border border-border/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold mb-2 border border-purple-500/20">
            Pusat Kendali Sistem PKL
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
            Dashboard Administrator E-PKL
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1 max-w-2xl leading-relaxed">
            Kelola master data instansi, verifikasi usulan kantor baru dari siswa, awasi distribusi kelompok bimbingan, dan rekap absensi harian seluruh jurusan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => openOfficeModal()}
            className="px-4 py-2.5 min-h-[44px] bg-accent hover:bg-accent/90 active:scale-[0.98] text-accent-foreground text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-all cursor-pointer"
          >
            + Tambah Mitra Industri
          </button>
          <Link
            href="/admin/settings"
            className="px-4 py-2.5 min-h-[44px] inline-flex items-center bg-surface-secondary hover:bg-surface-tertiary text-foreground text-xs sm:text-sm font-semibold rounded-xl border border-border/80 transition-all active:scale-[0.98]"
          >
            Pengaturan Sistem
          </Link>
        </div>
      </div>

      {/* 5 Kartu Metrik Operasional */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Siswa */}
        <div className="bg-surface p-4 sm:p-5 rounded-2xl border border-border/80 shadow-xs">
          <div className="text-xs font-semibold text-muted uppercase tracking-wider">Total Siswa</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-foreground mt-2">{students.length}</div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
            {students.filter(s => s.status === "Aktif").length} aktif di industri
          </div>
        </div>

        {/* Guru */}
        <div className="bg-surface p-4 sm:p-5 rounded-2xl border border-border/80 shadow-xs">
          <div className="text-xs font-semibold text-muted uppercase tracking-wider">Guru Pembimbing</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-foreground mt-2">{teachers.length}</div>
          <div className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-1">
            Membimbing {groups.length} kelompok
          </div>
        </div>

        {/* Mitra Industri */}
        <div className="bg-surface p-4 sm:p-5 rounded-2xl border border-border/80 shadow-xs">
          <div className="text-xs font-semibold text-muted uppercase tracking-wider">Mitra Industri</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-foreground mt-2">{offices.length}</div>
          <div className="text-[11px] text-purple-600 dark:text-purple-400 font-medium mt-1">
            {offices.filter(o => o.is_verified).length} kantor terverifikasi
          </div>
        </div>

        {/* Usulan Menunggu */}
        <div className="bg-surface p-4 sm:p-5 rounded-2xl border border-border/80 shadow-xs">
          <div className="text-xs font-semibold text-muted uppercase tracking-wider">Usulan Butuh Cek</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 mt-2">
            {offices.filter(o => !o.is_verified).length}
          </div>
          <div className="text-[11px] text-amber-700 dark:text-amber-400 font-medium mt-1">Kantor baru dari siswa</div>
        </div>

        {/* Presensi Hari Ini */}
        <div className="bg-surface p-4 sm:p-5 rounded-2xl border border-border/80 shadow-xs">
          <div className="text-xs font-semibold text-muted uppercase tracking-wider">Kehadiran Hari Ini</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-2">
            {attendances.filter(a => a.status === "present").length}
          </div>
          <div className="text-[11px] text-muted font-medium mt-1">
            {attendances.filter(a => a.status !== "present").length} sakit / izin
          </div>
        </div>
      </div>

      {/* Navigasi Tab & Pencarian */}
      <div className="bg-surface rounded-3xl border border-border/80 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {[
              { id: "overview", label: "Ringkasan Tindakan" },
              { id: "offices", label: `Mitra Industri (${offices.length})` },
              { id: "students", label: `Data Siswa (${students.length})` },
              { id: "teachers", label: `Guru Pendamping (${teachers.length})` },
              { id: "groups", label: `Kelompok PKL (${groups.length})` },
              { id: "attendances", label: "Monitoring Presensi" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-64 relative">
            <input
              type="text"
              placeholder="Cari data..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* TAB 1: RINGKASAN TINDAKAN */}
        {activeTab === "overview" && (
          <div className="p-5 sm:p-6 space-y-6">
            {/* Box 1: Kantor Mitra Baru Menunggu Verifikasi */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Mitra Industri Baru Butuh Validasi</h2>
                  <p className="text-xs text-slate-500">Periksa izin usaha dan kelaikan kantor yang didaftarkan mandiri oleh siswa.</p>
                </div>
                <span className="text-xs bg-amber-100 text-amber-800 font-semibold px-2.5 py-1 rounded-full">
                  {offices.filter(o => !o.is_verified).length} Menunggu
                </span>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Nama Perusahaan</th>
                      <th className="py-3 px-4">Bidang Industri</th>
                      <th className="py-3 px-4">Alamat</th>
                      <th className="py-3 px-4">Kontak</th>
                      <th className="py-3 px-4 text-right">Keputusan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {offices.filter(o => !o.is_verified).length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-slate-400">
                          Semua mitra industri telah diverifikasi resmi.
                        </td>
                      </tr>
                    ) : (
                      offices.filter(o => !o.is_verified).map((office) => (
                        <tr key={office.id} className="hover:bg-slate-50/70">
                          <td className="py-3 px-4 font-bold text-slate-900">{office.name}</td>
                          <td className="py-3 px-4 text-slate-600">{office.field}</td>
                          <td className="py-3 px-4 text-slate-600 text-xs">{office.address}</td>
                          <td className="py-3 px-4 font-mono text-xs">{office.phone}</td>
                          <td className="py-3 px-4 text-right space-x-1.5">
                            <button
                              onClick={() => handleVerifyOffice(office.id)}
                              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              Verifikasi
                            </button>
                            <button
                              onClick={() => handleDeleteOffice(office.id)}
                              className="px-2.5 py-1 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-medium cursor-pointer"
                            >
                              Tolak
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Box 2: Log Presensi Hari Ini */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Catatan Kehadiran Terbaru</h2>
                  <p className="text-xs text-slate-500">Rekap waktu masuk siswa beserta titik koordinat GPS.</p>
                </div>
                <button onClick={() => setActiveTab("attendances")} className="text-xs text-blue-600 hover:text-blue-800 font-semibold cursor-pointer">
                  Lihat Seluruhnya &rarr;
                </button>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Nama Siswa</th>
                      <th className="py-3 px-4">Waktu Presensi</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Keterangan / Alasan</th>
                      <th className="py-3 px-4">Koordinat Lokasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {attendances.slice(0, 4).map((att) => (
                      <tr key={att.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4 font-semibold text-slate-900">
                          {att.studentName}
                          <span className="ml-2 text-[11px] font-normal text-slate-400">{att.class_name}</span>
                        </td>
                        <td className="py-3 px-4 text-slate-600 font-mono text-xs">{att.time}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                              att.status === "present"
                                ? "bg-emerald-100 text-emerald-800"
                                : att.status === "sick"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {att.status === "present" ? "Hadir" : att.status === "sick" ? "Sakit" : "Izin"}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-600 text-xs">{att.notes}</td>
                        <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{att.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MASTER MITRA INDUSTRI (OFFICES) */}
        {activeTab === "offices" && (
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Master Data Mitra Industri</h2>
                <p className="text-xs text-slate-500">Daftar instansi, kuota penerimaan magang, dan kontak penanggung jawab kantor.</p>
              </div>
              <button
                onClick={() => openOfficeModal()}
                className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer"
              >
                + Tambah Kantor Mitra
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
                    <th className="py-3 px-4">Nama Perusahaan</th>
                    <th className="py-3 px-4">Bidang Usaha</th>
                    <th className="py-3 px-4">Alamat Kantor</th>
                    <th className="py-3 px-4">Kontak & Email</th>
                    <th className="py-3 px-4">Kuota Siswa</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Tindakan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {offices.map((office) => (
                    <tr key={office.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-bold text-slate-900">{office.name}</td>
                      <td className="py-3 px-4 text-slate-600">{office.field}</td>
                      <td className="py-3 px-4 text-slate-600 text-xs max-w-xs">{office.address}</td>
                      <td className="py-3 px-4">
                        <div className="font-mono text-xs text-slate-700">{office.phone}</div>
                        <div className="text-[11px] text-slate-400">{office.email}</div>
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-800">{office.quota} Orang</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            office.is_verified
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {office.is_verified ? "Terverifikasi" : "Belum Verifikasi"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1">
                        {!office.is_verified && (
                          <button
                            onClick={() => handleVerifyOffice(office.id)}
                            className="px-2 py-1 text-xs text-emerald-700 hover:bg-emerald-50 font-semibold rounded cursor-pointer"
                          >
                            Setujui
                          </button>
                        )}
                        <button
                          onClick={() => openOfficeModal(office)}
                          className="px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 font-medium rounded cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteOffice(office.id)}
                          className="px-2 py-1 text-xs text-rose-600 hover:bg-rose-50 font-medium rounded cursor-pointer"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: DATA SISWA */}
        {activeTab === "students" && (
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Master Data Siswa PKL</h2>
                <p className="text-xs text-slate-500">Seluruh siswa tingkat akhir peserta program Praktik Kerja Lapangan.</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
                    <th className="py-3 px-4">NIS</th>
                    <th className="py-3 px-4">Nama Siswa</th>
                    <th className="py-3 px-4">Kelas</th>
                    <th className="py-3 px-4">Kelompok PKL</th>
                    <th className="py-3 px-4">Mitra Kantor</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono text-slate-600">{student.nis}</td>
                      <td className="py-3 px-4 font-semibold text-slate-900">{student.name}</td>
                      <td className="py-3 px-4 text-slate-600">{student.class_name}</td>
                      <td className="py-3 px-4 font-medium text-slate-800">{student.group}</td>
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: GURU PENDAMPING */}
        {activeTab === "teachers" && (
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Guru Pembimbing & Koordinator</h2>
                <p className="text-xs text-slate-500">Daftar tenaga pendidik yang bertugas memonitoring siswa magang.</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
                    <th className="py-3 px-4">NIP</th>
                    <th className="py-3 px-4">Nama Lengkap</th>
                    <th className="py-3 px-4">Peran</th>
                    <th className="py-3 px-4">Beban Bimbingan</th>
                    <th className="py-3 px-4">Email & Kontak</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {teachers.map((teacher) => (
                    <tr key={teacher.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono text-slate-600">{teacher.nip}</td>
                      <td className="py-3 px-4 font-semibold text-slate-900">{teacher.name}</td>
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-200">
                          {teacher.role}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-800">{teacher.groupsCount} Kelompok</td>
                      <td className="py-3 px-4">
                        <div className="text-slate-700">{teacher.email}</div>
                        <div className="text-slate-400 font-mono text-xs">{teacher.phone}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: KELOMPOK PKL */}
        {activeTab === "groups" && (
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Distribusi Kelompok Magang</h2>
                <p className="text-xs text-slate-500">Kelompok siswa yang ditempatkan di kantor mitra.</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
                    <th className="py-3 px-4">Nama Kelompok</th>
                    <th className="py-3 px-4">Ketua Kelompok</th>
                    <th className="py-3 px-4">Jumlah Anggota</th>
                    <th className="py-3 px-4">Kantor Tujuan</th>
                    <th className="py-3 px-4">Guru Pembimbing</th>
                    <th className="py-3 px-4">Status Alur</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {groups.map((group) => (
                    <tr key={group.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-bold text-slate-900">{group.name}</td>
                      <td className="py-3 px-4 text-slate-700">{group.leader}</td>
                      <td className="py-3 px-4 text-slate-600">{group.membersCount} Siswa</td>
                      <td className="py-3 px-4 font-semibold text-slate-800">{group.office}</td>
                      <td className="py-3 px-4 text-slate-600 text-xs">{group.teacher}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            group.status === "accept"
                              ? "bg-emerald-100 text-emerald-800"
                              : group.status === "applying"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {group.status === "accept" ? "Resmi Diterima" : group.status === "applying" ? "Proses Pengajuan" : "Menunggu Surat Guru"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: MONITORING PRESENSI */}
        {activeTab === "attendances" && (
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Rekap Presensi Harian Siswa</h2>
                <p className="text-xs text-slate-500">Pantau kepatuhan jam masuk dan catatan izin magang secara langsung.</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
                    <th className="py-3 px-4">Nama Siswa</th>
                    <th className="py-3 px-4">Kelas</th>
                    <th className="py-3 px-4">Tanggal & Jam</th>
                    <th className="py-3 px-4">Status Presensi</th>
                    <th className="py-3 px-4">Catatan / Keterangan</th>
                    <th className="py-3 px-4">Titik GPS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {attendances.map((att) => (
                    <tr key={att.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-bold text-slate-900">{att.studentName}</td>
                      <td className="py-3 px-4 text-slate-600">{att.class_name}</td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-700">{att.date} - {att.time}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            att.status === "present"
                              ? "bg-emerald-100 text-emerald-800"
                              : att.status === "sick"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {att.status === "present" ? "Hadir" : att.status === "sick" ? "Sakit" : "Izin"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600 text-xs max-w-xs">{att.notes}</td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{att.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Modal Tambah/Edit Kantor Mitra */}
      {modalType === "office" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              {editingItem ? "Ubah Data Mitra Industri" : "Tambah Mitra Industri Baru"}
            </h3>
            <p className="text-xs text-slate-500 mb-4">Pastikan data kantor dan nomor kontak dapat dihubungi untuk monitoring.</p>

            <form onSubmit={handleSaveOffice} className="space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="block text-slate-700 font-medium mb-1">Nama Perusahaan / Instansi</label>
                <input
                  type="text"
                  required
                  value={officeForm.name}
                  onChange={(e) => setOfficeForm({ ...officeForm, name: e.target.value })}
                  placeholder="Contoh: PT Telkom Indonesia"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Bidang Industri</label>
                  <input
                    type="text"
                    required
                    value={officeForm.field}
                    onChange={(e) => setOfficeForm({ ...officeForm, field: e.target.value })}
                    placeholder="Contoh: Perangkat Lunak"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Batas Kuota Siswa</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={officeForm.quota}
                    onChange={(e) => setOfficeForm({ ...officeForm, quota: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Alamat Kantor</label>
                <textarea
                  rows="2"
                  required
                  value={officeForm.address}
                  onChange={(e) => setOfficeForm({ ...officeForm, address: e.target.value })}
                  placeholder="Alamat lengkap lokasi PKL"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Nomor Telepon</label>
                  <input
                    type="text"
                    value={officeForm.phone}
                    onChange={(e) => setOfficeForm({ ...officeForm, phone: e.target.value })}
                    placeholder="024-xxx / 08xx"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Email Kantor</label>
                  <input
                    type="email"
                    value={officeForm.email}
                    onChange={(e) => setOfficeForm({ ...officeForm, email: e.target.value })}
                    placeholder="hrd@kantor.com"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800"
                  />
                </div>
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
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
                >
                  Simpan Mitra
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
