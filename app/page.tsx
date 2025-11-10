'use client';

import { HandbookViewer } from '@/components/HandbookViewer';
import { useHandbook } from '@/hooks/useHandbook';
import Link from 'next/link';

export default function Home() {
  const { currentHandbook, isLoading } = useHandbook();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-xl font-bold text-ranger-gold-200">Loading Handbook...</div>
      </div>
    );
  }

  if (!currentHandbook) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ranger-gold-200 mb-4">No Handbook Available</h1>
          <p className="text-ranger-gold-300 mb-6">Create a handbook in the admin panel to get started.</p>
          <Link
            href="/admin"
            className="bg-ranger-gold-500 hover:bg-ranger-gold-600 text-ranger-dark-500 px-6 py-3 rounded font-bold font-military shadow-lg transition-colors"
          >
            GO TO ADMIN
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Admin Link */}
      <div className="fixed top-4 right-4 z-50">
        <Link
          href="/admin"
          className="bg-ranger-gold-500 hover:bg-ranger-gold-600 text-ranger-dark-500 px-4 py-2 rounded font-bold font-military shadow-lg transition-colors"
        >
          ADMIN
        </Link>
      </div>

      {/* Handbook Viewer */}
      <HandbookViewer handbook={currentHandbook} />
    </div>
  );
}
