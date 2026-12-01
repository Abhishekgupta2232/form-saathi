import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';

/**
 * Reusable Share Section below Download buttons
 * Supports direct native file sharing on mobile (Web Share API)
 * and clean app-specific fallbacks for WhatsApp, Telegram, Instagram, and Email on desktop.
 */
export default function ShareBar({ blob = null, fileName = 'document', title = 'FormSaathi Document' }) {
  const [statusMsg, setStatusMsg] = useState('');

  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://formsaathi.vercel.app';
  const shareText = `Prepared using FormSaathi (${title}) - Free Exam Photo, Signature & PDF Toolkit: ${siteUrl}`;

  const triggerToast = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  // Try native file share first (works on Android/iOS Chrome & Safari for WhatsApp, Telegram, Instagram, Mail)
  const tryNativeFileShare = async () => {
    if (!blob || typeof navigator === 'undefined' || !navigator.canShare) return false;
    try {
      const file = new File([blob], fileName, { type: blob.type || 'application/octet-stream' });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: title,
          text: shareText
        });
        return true;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return true; // User closed share sheet manually
    }
    return false;
  };

  const handleShare = async (platform) => {
    // Attempt direct file attachment via mobile OS share sheet first
    const sharedDirectly = await tryNativeFileShare();
    if (sharedDirectly) return;

    // Desktop / Fallback actions
    if (platform === 'whatsapp') {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener,noreferrer');
    } else if (platform === 'telegram') {
      window.open(
        `https://t.me/share/url?url=${encodeURIComponent(siteUrl)}&text=${encodeURIComponent(`Prepared ${title} on FormSaathi`)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else if (platform === 'instagram') {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
      }
      triggerToast('Link copied! Open Instagram DM to send your downloaded file.');
      window.open('https://www.instagram.com/direct/inbox/', '_blank', 'noopener,noreferrer');
    } else if (platform === 'mail') {
      const subject = encodeURIComponent(`${title} - FormSaathi`);
      const body = encodeURIComponent(`Hi,\n\nHere is my ${title} prepared via FormSaathi (${siteUrl}).\n(Please attach the downloaded file: ${fileName})`);
      window.location.href = `mailto:?subject=${subject}&body=${body}`;
    }
  };

  return (
    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/90 p-3.5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
          <Share2 className="h-3.5 w-3.5 text-blue-600" /> Share File or Tool
        </span>
        {statusMsg && (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <Check className="h-3 w-3" /> {statusMsg}
          </span>
        )}
      </div>

      <div className="mt-2.5 grid grid-cols-4 gap-2">
        {/* WhatsApp */}
        <button
          type="button"
          onClick={() => handleShare('whatsapp')}
          className="flex flex-col items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white py-2 text-[11px] font-semibold text-slate-700 transition hover:border-emerald-400 hover:bg-emerald-50/50 hover:text-emerald-700"
        >
          <svg className="h-5 w-5" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#25D366" />
            <path
              d="M22.9 19.3c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.3-.2-.3 0-.5.1-.7.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"
              fill="#fff"
            />
          </svg>
          <span>WhatsApp</span>
        </button>

        {/* Telegram */}
        <button
          type="button"
          onClick={() => handleShare('telegram')}
          className="flex flex-col items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white py-2 text-[11px] font-semibold text-slate-700 transition hover:border-sky-400 hover:bg-sky-50/50 hover:text-sky-700"
        >
          <svg className="h-5 w-5" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#229ED9" />
            <path
              d="M23.2 9.8L7.4 15.9c-1.1.4-1.1 1-.2 1.3l4 1.3 9.4-5.9c.4-.3.8-.1.5.2l-7.6 6.8-.3 4.2c.4 0 .6-.2.8-.4l1.9-1.9 4 3c.7.4 1.3.2 1.5-.7l2.6-12.4c.3-1.1-.4-1.6-1.2-1.3z"
              fill="#fff"
            />
          </svg>
          <span>Telegram</span>
        </button>

        {/* Instagram */}
        <button
          type="button"
          onClick={() => handleShare('instagram')}
          className="flex flex-col items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white py-2 text-[11px] font-semibold text-slate-700 transition hover:border-pink-400 hover:bg-pink-50/50 hover:text-pink-700"
        >
          <svg className="h-5 w-5" viewBox="0 0 32 32" fill="none">
            <defs>
              <linearGradient id="igGrad" x1="0" y1="32" x2="32" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F58529" />
                <stop offset="50%" stopColor="#DD2A7B" />
                <stop offset="100%" stopColor="#8134AF" />
              </linearGradient>
            </defs>
            <rect width="32" height="32" rx="16" fill="url(#igGrad)" />
            <rect x="8.5" y="8.5" width="15" height="15" rx="4.2" stroke="#fff" strokeWidth="2" />
            <circle cx="16" cy="16" r="3.6" stroke="#fff" strokeWidth="2" />
            <circle cx="20.6" cy="11.4" r="1" fill="#fff" />
          </svg>
          <span>Instagram</span>
        </button>

        {/* Mail */}
        <button
          type="button"
          onClick={() => handleShare('mail')}
          className="flex flex-col items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white py-2 text-[11px] font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700"
        >
          <svg className="h-5 w-5" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#EA4335" />
            <path
              d="M8.5 11.5C8.5 10.7 9.2 10 10 10h12c.8 0 1.5.7 1.5 1.5v9c0 .8-.7 1.5-1.5 1.5H10c-.8 0-1.5-.7-1.5-1.5v-9zm1.8.4L16 16.2l5.7-4.3H10.3zm11.2 8.1v-6.2l-5.5 4.1-5.5-4.1V20h11z"
              fill="#fff"
            />
          </svg>
          <span>Mail</span>
        </button>
      </div>
    </div>
  );
}