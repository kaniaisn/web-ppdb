import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { RegistrationRecord, SiteSettings } from '../types/ppdb';

export function formatTimestampId(value: unknown): string {
  if (!value) return '-';
  let date: Date | null = null;
  if (typeof value === 'object' && value !== null && 'toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
    date = (value as { toDate: () => Date }).toDate();
  } else if (value instanceof Date) {
    date = value;
  } else if (typeof value === 'string' || typeof value === 'number') {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) date = parsed;
  }
  if (!date) return '-';
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function exportRegistrationsToExcel(records: RegistrationRecord[], settings: SiteSettings): void {
  const rows = records.map((item, idx) => ({
    No: idx + 1,
    'Nomor Pendaftaran': item.registrationNumber,
    Jenjang: item.jenjang,
    Status: item.status,
    'Nama Lengkap': item.namaLengkap,
    'Jenis Kelamin': item.jenisKelamin,
    'Tempat Lahir': item.tempatLahir,
    'Tanggal Lahir': item.tanggalLahir,
    'Asal Sekolah': item.asalSekolah || '-',
    'Alamat Calon': item.alamatCalon,
    'Nama Ayah': item.namaAyah,
    'Nama Ibu': item.namaIbu,
    'WhatsApp Ortu': item.noWhatsapp,
    'Email Ortu': item.emailOrtu || '-',
    'Alamat Ortu': item.alamatOrtu,
    'Catatan Panitia': item.catatanAdmin || '-',
    'Tanggal Daftar': formatTimestampId(item.createdAt),
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Pendaftar PPDB');
  const fileName = `PPDB_${settings.institutionName.replace(/[^a-zA-Z0-9]/g, '_')}_2027_2028.xlsx`;
  XLSX.writeFile(workbook, fileName);
}

export function exportRegistrationsToPdf(records: RegistrationRecord[], settings: SiteSettings): void {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

  doc.setFontSize(14);
  doc.setTextColor(13, 148, 136);
  doc.text(`${settings.institutionName.toUpperCase()} — ${settings.foundationName.toUpperCase()}`, 14, 15);

  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(`Laporan Data Pendaftar PPDB Tahun Ajaran ${settings.academicYear}`, 14, 22);

  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Dicetak pada: ${new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeStyle: 'short' }).format(new Date())} · Total Data: ${records.length} pendaftar`,
    14,
    28
  );

  autoTable(doc, {
    startY: 33,
    head: [[
      'No',
      'No. Pendaftaran',
      'Jenjang',
      'Nama Lengkap',
      'L/P',
      'TTL',
      'Nama Ayah / Ibu',
      'No. WhatsApp',
      'Status'
    ]],
    body: records.map((r, index) => [
      String(index + 1),
      r.registrationNumber,
      r.jenjang,
      r.namaLengkap,
      r.jenisKelamin === 'Laki-laki' ? 'L' : 'P',
      `${r.tempatLahir}, ${r.tanggalLahir}`,
      `${r.namaAyah} / ${r.namaIbu}`,
      r.noWhatsapp,
      r.status,
    ]),
    styles: { fontSize: 8, cellPadding: 2.5 },
    headStyles: { fillColor: [13, 148, 136], textColor: [255, 255, 255], fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
  });

  doc.save(`Laporan_PPDB_${settings.institutionName.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`);
}

export function generateReceiptPdf(record: {
  registrationNumber: string;
  jenjang: string;
  namaLengkap: string;
  jenisKelamin: string;
  tempatLahir: string;
  tanggalLahir: string;
  alamatCalon: string;
  asalSekolah: string;
  namaAyah: string;
  namaIbu: string;
  noWhatsapp: string;
  emailOrtu: string;
  status: string;
  submittedAtText: string;
}, settings: SiteSettings): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  doc.setFillColor(13, 148, 136);
  doc.rect(0, 0, 210, 34, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text(settings.institutionName.toUpperCase(), 16, 14);
  doc.setFontSize(10);
  doc.text(settings.foundationName.toUpperCase(), 16, 20);
  doc.setFontSize(9);
  doc.text(`BUKTI PENDAFTARAN PESERTA DIDIK BARU (PPDB) TA ${settings.academicYear}`, 16, 27);

  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(0.8);
  doc.line(16, 39, 194, 39);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(11);
  doc.text('NOMOR PENDAFTARAN:', 16, 48);
  doc.setFontSize(15);
  doc.setTextColor(13, 148, 136);
  doc.text(record.registrationNumber, 66, 48);

  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(`Status Saat Ini: ${record.status}`, 16, 55);
  doc.text(`Tanggal Pendaftaran: ${record.submittedAtText}`, 16, 61);

  autoTable(doc, {
    startY: 68,
    theme: 'grid',
    head: [['Keterangan', 'Data Pendaftar']],
    body: [
      ['Jenjang Pendidikan Pilihan', record.jenjang],
      ['Nama Lengkap Calon Santri', record.namaLengkap],
      ['Jenis Kelamin', record.jenisKelamin],
      ['Tempat, Tanggal Lahir', `${record.tempatLahir}, ${record.tanggalLahir}`],
      ['Asal Sekolah / Lembaga', record.asalSekolah || '-'],
      ['Alamat Lengkap', record.alamatCalon],
      ['Nama Ayah', record.namaAyah],
      ['Nama Ibu', record.namaIbu],
      ['Nomor WhatsApp Orang Tua', record.noWhatsapp],
      ['Email Orang Tua', record.emailOrtu || '-'],
      ['Kelengkapan Dokumen', 'Kartu Keluarga, Akta Kelahiran, KTP Orang Tua, Pas Foto (Terunggah)'],
    ],
    headStyles: { fillColor: [15, 118, 110], textColor: 255 },
    columnStyles: { 0: { cellWidth: 62, fontStyle: 'bold' } },
    styles: { fontSize: 9.5, cellPadding: 3 },
  });

  const finalY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY ?? 175;
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  doc.text('Catatan Penting:', 16, finalY + 12);
  doc.setFontSize(9);
  doc.text('1. Simpan bukti pendaftaran ini sebagai tanda sah pengajuan PPDB online.', 16, finalY + 18);
  doc.text('2. Pantau status verifikasi berkas secara berkala melalui menu Cek Status di website.', 16, finalY + 24);
  doc.text(`3. Informasi lebih lanjut hubungi Panitia PPDB via WhatsApp: ${settings.whatsappNumber}`, 16, finalY + 30);

  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(`${settings.institutionName} · ${settings.foundationName} · ${settings.address}`, 16, 282);

  doc.save(`Bukti_PPDB_${record.registrationNumber}.pdf`);
}
