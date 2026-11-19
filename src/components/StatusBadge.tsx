import { CheckCircle2, Clock, AlertCircle, XCircle, FilePlus2 } from 'lucide-react';
import type { RegistrationStatusType } from '../types/ppdb';

interface StatusBadgeProps {
  status: RegistrationStatusType;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  switch (status) {
    case 'Diterima':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          Diterima
        </span>
      );
    case 'Menunggu Verifikasi':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          Menunggu Verifikasi
        </span>
      );
    case 'Perlu Perbaikan':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-800 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-md whitespace-nowrap">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          Perlu Perbaikan
        </span>
      );
    case 'Ditolak':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-md whitespace-nowrap">
          <XCircle className="w-3.5 h-3.5 shrink-0" />
          Ditolak
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-md whitespace-nowrap">
          <FilePlus2 className="w-3.5 h-3.5 shrink-0" />
          Pendaftaran Baru
        </span>
      );
  }
}
