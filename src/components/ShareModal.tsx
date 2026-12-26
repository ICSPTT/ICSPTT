import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Check, Copy, Share2, X } from 'lucide-react';
import { Language } from '../data/yaldaTypes';
import { EVENT_INFO, UTILITY_COPY } from '../data/yaldaProgramme';
import { copyToClipboard } from '../utils/vcard';

interface ShareModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  titleOverride?: string;
  hintOverride?: string;
  shareTitleOverride?: string;
  shareTextOverride?: string;
}

export function ShareModal({
  lang,
  isOpen,
  onClose,
  titleOverride,
  hintOverride,
  shareTitleOverride,
  shareTextOverride,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : EVENT_INFO.url;

  const modalTitle = titleOverride ?? UTILITY_COPY.shareTitle[lang];
  const modalHint = hintOverride ?? UTILITY_COPY.shareHint[lang];

  const handleCopy = async () => {
    const ok = await copyToClipboard(shareUrl);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title:
            shareTitleOverride ??
            `${EVENT_INFO.title[lang]} — ${EVENT_INFO.orgName[lang]}`,
          text: shareTextOverride ?? EVENT_INFO.subtitle[lang],
          url: shareUrl,
        });
      } catch {
        // User cancelled share
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={modalTitle}
    >
      <div
        className="absolute inset-0 bg-[#1F2421]/55 backdrop-blur-xs sheet-backdrop"
        onClick={onClose}
      />

      <div className="relative z-10 w-full md:max-w-sm bg-[#F6F1E7] border-t md:border border-[#D8CFC0] rounded-t-3xl md:rounded-lg overflow-hidden sheet-panel">
        <div className="h-[3px] w-full bg-[#7B1C24]" />
        <div className="md:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1 rounded-full bg-[#C2B6A3]" />
        </div>

        <div className="px-6 py-4 flex items-center justify-between border-b border-[#D8CFC0]">
          <h3 className="font-display text-lg font-bold text-[#7B1C24]">
            {modalTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] -me-2 flex items-center justify-center text-[#29473E] hover:text-[#7B1C24] transition-colors"
            aria-label={UTILITY_COPY.close[lang]}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6 flex flex-col items-center text-center space-y-5">
          <div className="p-4 bg-white border border-[#D8CFC0] rounded-xs">
            <QRCodeSVG
              value={shareUrl}
              size={184}
              bgColor="#FFFFFF"
              fgColor="#29473E"
              level="M"
            />
          </div>

          <p className="text-xs leading-relaxed text-[#565B57] max-w-[30ch]">
            {modalHint}
          </p>

          <div className="w-full space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleCopy}
              className="font-ui w-full min-h-[46px] px-4 inline-flex items-center justify-center gap-2 text-sm font-medium bg-[#29473E] text-[#F6F1E7] hover:bg-[#7B1C24] transition-colors rounded-xs"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{UTILITY_COPY.copied[lang]}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{UTILITY_COPY.copyLink[lang]}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleNativeShare}
              className="font-ui w-full min-h-[46px] px-4 inline-flex items-center justify-center gap-2 text-sm font-medium bg-transparent text-[#29473E] border border-[#C2B6A3] hover:border-[#29473E] transition-colors rounded-xs"
            >
              <Share2 className="w-4 h-4" />
              <span>{UTILITY_COPY.shareDevice[lang]}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
