'use client';

import { AdminPanel } from '@/components/admin/AdminPanel';
import { useHandbook } from '@/hooks/useHandbook';
import Link from 'next/link';
import { Eye } from 'lucide-react';

export default function AdminPage() {
  const { currentHandbook, saveHandbook, isLoading } = useHandbook();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl font-bold text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!currentHandbook) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">No Handbook Selected</h1>
          <p className="text-gray-600">Please create or select a handbook to edit.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Preview Link */}
      <Link
        href="/"
        className="fixed top-4 right-4 z-50 bg-ranger-dark-500 hover:bg-ranger-dark-400 text-ranger-gold-200 px-4 py-2 rounded font-bold font-military shadow-lg transition-colors flex items-center gap-2"
      >
        <Eye size={16} />
        VIEW HANDBOOK
      </Link>

      {/* Admin Panel */}
      <AdminPanel />
    </div>
  );
}
