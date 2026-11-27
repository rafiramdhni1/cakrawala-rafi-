"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CreateGroupPage() {
  const router = useRouter();
  const [groupName, setGroupName] = useState("");
  const [officeId, setOfficeId] = useState("");
  const [selectedMembers, setSelectedMembers] = useState(["20261001 (Anda - Ketua)"]);
  const [memberInput, setMemberInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const MAX_MEMBERS = 4;

  const [officesList, setOfficesList] = useState([
    { id: "off-1", name: "PT Cyber Solusi Nusantara", address: "Jl. Sudirman No. 45, Bandung", field: "Network & IT Infrastructure", isVerified: true },
    { id: "off-2", name: "CV Jaringan Nusantara Gemilang", address: "Jl. Asia Afrika No. 12, Bandung", field: "ISP & Fiber Optic", isVerified: true },
    { id: "off-3", name: "Telkom Akses Regional Jabar", address: "Jl. Lembong No. 7, Bandung", field: "Telecommunication", isVerified: true }
  ]);

  // Modal / Form state for adding new unverified office
  const [showNewOfficeModal, setShowNewOfficeModal] = useState(false);
  const [newOffice, setNewOffice] = useState({
    name: "",
    address: "",
    field: "Teknik Jaringan Komputer & Telekomunikasi",
    phone: "",
    email: "",
    website: "",
    quota: 4
  });

  const handleAddMember = () => {
    setErrorMsg("");
    const trimmed = memberInput.trim();
    if (!trimmed) return;

    if (selectedMembers.length >= MAX_MEMBERS) {
      setErrorMsg(`Maksimal anggota kelompok adalah ${MAX_MEMBERS} siswa!`);
      return;
    }

    if (selectedMembers.includes(trimmed)) {
      setErrorMsg("NIS / Siswa tersebut sudah ada dalam daftar anggota!");
      return;
    }

    setSelectedMembers([...selectedMembers, trimmed]);
    setMemberInput("");
  };

  const handleRemoveMember = (idx) => {
    if (idx === 0) {
      setErrorMsg("Ketua kelompok tidak dapat dihapus!");
      return;
    }
    setErrorMsg("");
    setSelectedMembers(selectedMembers.filter((_, i) => i !== idx));
  };

  const handleSaveNewOffice = (e) => {
    e.preventDefault();
    if (!newOffice.name.trim() || !newOffice.address.trim()) {
      alert("Nama dan alamat kantor wajib diisi!");
      return;
    }

    const createdOffice = {
      id: `off-custom-${Date.now()}`,
      name: newOffice.name.trim(),
      address: newOffice.address.trim(),
      field: newOffice.field.trim(),
      isVerified: false
    };

    setOfficesList((prev) => [createdOffice, ...prev]);
    setOfficeId(createdOffice.id);
    setShowNewOfficeModal(false);
    setNewOffice({
      name: "",
      address: "",
      field: "Teknik Jaringan Komputer & Telekomunikasi",
      phone: "",
      email: "",
      website: "",
      quota: 4
    });
  };

  const handleSubmitGroup = (e) => {
    e.preventDefault();
    if (!groupName.trim()) {
      setErrorMsg("Nama kelompok wajib diisi!");
      return;
    }
    if (!officeId) {
      setErrorMsg("Silakan pilih kantor atau ajukan kantor baru terlebih dahulu!");
      return;
    }

    // Persist temporary state into sessionStorage for seamless demo
    const chosenOffice = officesList.find((o) => o.id === officeId);
    const newGroupData = {
      name: groupName,
      status: "requesting",
      office: `${chosenOffice?.name} (${chosenOffice?.address})`,
      officeIsVerified: chosenOffice?.isVerified ?? true,
      teacher: "Menunggu Penugasan Guru Pembimbing",
      members: selectedMembers.map((m, i) => ({
        name: i === 0 ? "Ahmad Rizki Pratama (Ketua)" : `Siswa TKJ (NIS: ${m})`,
        nis: i === 0 ? "20261001" : m,
        isLeader: i === 0
      })),
      requestLetterKey: null,
      acceptanceDocumentKey: null,
      rejectionReason: null
    };

    if (typeof window !== "undefined") {
      sessionStorage.setItem("cakrawala_student_group", JSON.stringify(newGroupData));
    }

    alert("Kelompok PKL berhasil diajukan dengan status 'requesting'! Menunggu surat pengantar dari guru.");
    router.push("/student/group");
  };

  const selectedOfficeObj = officesList.find((o) => o.id === officeId);

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-3xl mx-auto pb-12">
      <div className="flex items-center gap-4">
        <Link 
          href="/student/group"
          className="p-2.5 bg-surface border border-border rounded-xl hover:bg-surface-secondary transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Buat Kelompok PKL Baru</h2>
          <p className="text-muted text-sm">Tentukan nama kelompok, pilih atau ajukan kantor DUDI baru, dan daftarkan anggota tim.</p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-danger/10 text-danger border border-danger/20 rounded-2xl text-sm flex items-center justify-between">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg("")} className="font-bold text-xs hover:underline">Tutup</button>
        </div>
      )}

      <form onSubmit={handleSubmitGroup} className="bg-surface border border-border rounded-3xl p-8 shadow-surface space-y-6">
        {/* Nama Kelompok */}
        <div>
          <label className="block text-sm font-semibold mb-2">Nama Kelompok PKL <span className="text-danger">*</span></label>
          <input 
            type="text"
            required
            placeholder="Contoh: Kelompok FiberNet Cyber - PT Telkom"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            className="w-full px-4 py-3 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent text-sm"
          />
        </div>

        {/* Pemilihan Kantor DUDI & Ajukan Kantor Baru */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold">Pilih Kantor / Instansi DUDI <span className="text-danger">*</span></label>
            <button
              type="button"
              onClick={() => setShowNewOfficeModal(true)}
              className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Kantor Tidak Ada? Daftarkan Baru</span>
            </button>
          </div>
          <select 
            required
            value={officeId}
            onChange={(e) => setOfficeId(e.target.value)}
            className="w-full px-4 py-3 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent text-sm"
          >
            <option value="">-- Pilih Tempat PKL --</option>
            {officesList.map((off) => (
              <option key={off.id} value={off.id}>
                {off.name} {off.isVerified ? "(Terverifikasi)" : "(Menunggu Verifikasi Guru)"} — {off.address}
              </option>
            ))}
          </select>

          {selectedOfficeObj && !selectedOfficeObj.isVerified && (
            <div className="mt-2 p-3 bg-warning/10 text-warning border border-warning/20 rounded-xl text-xs flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>
                <strong>Catatan:</strong> Kantor ini baru diajukan oleh siswa dan berstatus belum diverifikasi. Guru pembimbing akan memverifikasi legalitas kantor saat meninjau pengajuan kelompok.
              </span>
            </div>
          )}
        </div>

        {/* Anggota Kelompok */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold">
              Anggota Kelompok ({selectedMembers.length}/{MAX_MEMBERS} Siswa)
            </label>
            <span className="text-xs text-muted">Maks. {MAX_MEMBERS} siswa termasuk Ketua</span>
          </div>

          <div className="space-y-2 mb-3">
            {selectedMembers.map((member, idx) => (
              <div 
                key={idx} 
                className="flex items-center justify-between p-3.5 bg-surface-secondary/70 border border-border rounded-xl text-sm"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                    idx === 0 ? "bg-accent text-accent-foreground" : "bg-surface-tertiary text-muted"
                  }`}>
                    {idx + 1}
                  </div>
                  <span className="font-medium">{member}</span>
                </div>
                {idx > 0 && (
                  <button 
                    type="button"
                    onClick={() => handleRemoveMember(idx)}
                    className="text-xs font-semibold text-danger hover:underline px-2 py-1"
                  >
                    Hapus
                  </button>
                )}
              </div>
            ))}
          </div>

          {selectedMembers.length < MAX_MEMBERS && (
            <div className="flex gap-2">
              <input 
                type="text"
                placeholder="Masukkan NIS Teman (Contoh: 20261015)"
                value={memberInput}
                onChange={(e) => setMemberInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddMember();
                  }
                }}
                className="flex-1 px-4 py-2.5 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
              <button 
                type="button"
                onClick={handleAddMember}
                className="px-5 py-2.5 bg-surface-secondary hover:bg-surface-tertiary border border-border font-medium text-sm rounded-xl transition-all"
              >
                + Tambahkan
              </button>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-separator flex justify-end gap-3">
          <Link
            href="/student/group"
            className="px-6 py-3 bg-surface-secondary border border-border rounded-xl font-medium text-sm hover:bg-surface-tertiary transition-all"
          >
            Batal
          </Link>
          <button
            type="submit"
            className="px-6 py-3 bg-accent text-accent-foreground rounded-xl font-medium text-sm shadow-surface hover:bg-accent/90 transition-all flex items-center gap-2"
          >
            <span>Ajukan Kelompok PKL</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </form>

      {/* Modal / Overlay: Daftarkan Kantor Baru */}
      {showNewOfficeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold">Daftarkan Kantor / DUDI Baru</h3>
                <p className="text-xs text-muted mt-1">
                  Jika instansi tujuan Anda belum ada di sistem, daftarkan data kantor di sini.
                </p>
              </div>
              <button 
                onClick={() => setShowNewOfficeModal(false)}
                className="w-8 h-8 rounded-full bg-surface-secondary text-muted hover:text-foreground flex items-center justify-center transition-colors"
                aria-label="Tutup modal"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-3 bg-accent/5 border border-accent/20 rounded-xl text-xs text-muted">
              <strong>Aturan Sistem:</strong> Kantor yang didaftarkan siswa akan otomatis berstatus <em>Belum Terverifikasi</em> sampai diperiksa dan disetujui secara resmi oleh Guru Pembimbing PKL.
            </div>

            <form onSubmit={handleSaveNewOffice} className="space-y-4 text-sm">
              <div>
                <label className="block font-semibold mb-1 text-xs">Nama Perusahaan / Kantor <span className="text-danger">*</span></label>
                <input 
                  type="text"
                  required
                  placeholder="PT Cakrawala Teknologi Digital"
                  value={newOffice.name}
                  onChange={(e) => setNewOffice({ ...newOffice, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-xs">Alamat Lengkap Kantor <span className="text-danger">*</span></label>
                <textarea 
                  rows={2}
                  required
                  placeholder="Jl. Merdeka No. 45, Coblong, Kota Bandung"
                  value={newOffice.address}
                  onChange={(e) => setNewOffice({ ...newOffice, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-xs">Bidang Industri / Usaha</label>
                  <input 
                    type="text"
                    placeholder="Contoh: Network & ISP"
                    value={newOffice.field}
                    onChange={(e) => setNewOffice({ ...newOffice, field: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-xs">Nomor Telepon / Kontak</label>
                  <input 
                    type="text"
                    placeholder="+62 812-3456-7890"
                    value={newOffice.phone}
                    onChange={(e) => setNewOffice({ ...newOffice, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-xs">Email Kantor</label>
                  <input 
                    type="email"
                    placeholder="hrd@kantor.com"
                    value={newOffice.email}
                    onChange={(e) => setNewOffice({ ...newOffice, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-xs">Website Resmi</label>
                  <input 
                    type="url"
                    placeholder="https://kantor.com"
                    value={newOffice.website}
                    onChange={(e) => setNewOffice({ ...newOffice, website: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-field text-field-foreground border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-separator">
                <button
                  type="button"
                  onClick={() => setShowNewOfficeModal(false)}
                  className="px-4 py-2 bg-surface-secondary border border-border rounded-xl text-xs font-semibold hover:bg-surface-tertiary"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-accent text-accent-foreground rounded-xl text-xs font-semibold shadow-surface hover:bg-accent/90"
                >
                  Simpan Kantor Baru
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
