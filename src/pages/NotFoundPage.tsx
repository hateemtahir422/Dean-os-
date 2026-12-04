import React, { useEffect } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { Link, updatePageMeta } from '../utils/router';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    updatePageMeta(
      'Page Not Found (404) | TechSSP',
      'The requested page could not be found on TechSSP.',
      true
    );
  }, []);

  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
      <div className="rounded-3xl bg-white border border-[#EBE4D8] p-8 sm:p-12 shadow-xs space-y-6">
        <div className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-[#FAF6F0] border border-[#E8DEC9] text-xs font-bold uppercase tracking-wider text-[#5B7F6B]">
          Error 404
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-800 tracking-tight">
          Page not found
        </h1>

        <p className="text-sm sm:text-base text-stone-600 max-w-md mx-auto leading-relaxed">
          The page you are looking for does not exist on TechSSP or may have been removed.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#4A7C59] hover:bg-[#3D684A] text-white text-sm font-bold shadow-xs transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Homepage</span>
          </Link>

          <Link
            to="/resources"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#FAF8F5] hover:bg-stone-100 text-stone-700 text-sm font-semibold border border-[#EBE4D8] transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#4A7C59]" />
            <span>Browse Resources</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
