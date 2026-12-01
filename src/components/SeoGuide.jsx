import React from 'react';
import { HelpCircle, CheckCircle2 } from 'lucide-react';

/**
 * Renders structured guide, steps, specification table, and FAQs below every tool
 * for strong Google SEO ranking and AdSense content compliance.
 */
export default function SeoGuide({ title, overview, steps = [], tableHeaders = [], tableRows = [], faqs = [] }) {
  return (
    <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{overview}</p>

      {steps.length > 0 && (
        <div className="mt-6">
          <h3 className="text-base font-bold text-slate-800">How to Use This Tool Step-by-Step:</h3>
          <ol className="mt-3 space-y-2.5">
            {steps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {tableHeaders.length > 0 && tableRows.length > 0 && (
        <div className="mt-8 overflow-x-auto">
          <h3 className="mb-3 text-base font-bold text-slate-800">Official Exam Specifications Reference:</h3>
          <table className="min-w-full divide-y divide-slate-200 rounded-xl border border-slate-200 text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                {tableHeaders.map((head, i) => (
                  <th key={i} className="px-4 py-3 font-semibold text-slate-800">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {tableRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/70">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-2.5 text-slate-700">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {faqs.length > 0 && (
        <div className="mt-8">
          <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-slate-800">
            <HelpCircle className="h-5 w-5 text-blue-600" />
            Frequently Asked Questions (FAQs)
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                <h4 className="text-sm font-bold text-slate-900">{faq.q}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}