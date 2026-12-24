import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';
import { Language } from '../data/yaldaGuests';
import { CLUB_FORM_COPY, toPersianDigits } from '../data/yaldaProgramme';

interface ClubFormSectionProps {
  lang: Language;
}

export function ClubFormSection({ lang }: ClubFormSectionProps) {
  const [repName, setRepName] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [sector, setSector] = useState('');
  const [contact, setContact] = useState('');
  const [coopTypes, setCoopTypes] = useState<string[]>([]);
  const [priorBiz, setPriorBiz] = useState('');
  const [targetMarket, setTargetMarket] = useState('');
  const [primaryNeed, setPrimaryNeed] = useState('');
  const [offering, setOffering] = useState('');
  const [partnerSought, setPartnerSought] = useState('');
  const [timeline, setTimeline] = useState('');
  const [constraints, setConstraints] = useState('');
  const [followUps, setFollowUps] = useState<string[]>([]);
  const [requestedAction, setRequestedAction] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleItem = (
    id: string,
    list: string[],
    setter: (next: string[]) => void
  ) => {
    setter(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!repName.trim() || !contact.trim()) {
      setError(CLUB_FORM_COPY.error[lang]);
      return;
    }
    setError('');
    try {
      window.localStorage.setItem(
        'ictt_yalda_club_draft',
        JSON.stringify({
          repName,
          company,
          location,
          sector,
          contact,
          coopTypes,
          priorBiz,
          targetMarket,
          primaryNeed,
          offering,
          partnerSought,
          timeline,
          constraints,
          followUps,
          requestedAction,
          submittedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setError('');
  };

  const inputClass =
    'w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#D8CFC0] text-sm text-[#1F2421] placeholder:text-[#868883] rounded-xs focus:border-[#29473E] transition-colors';

  const sectionBar = (num: number, title: string) => (
    <div className="flex items-stretch bg-[#E3E7E3] border border-[#CFD5CF]">
      <span className="inline-flex items-center justify-center w-9 bg-[#29473E] text-[#F6F1E7] text-xs font-bold tabular-nums shrink-0">
        {toPersianDigits(num, lang)}
      </span>
      <span className="px-3 py-2 text-xs sm:text-sm font-semibold text-[#1F362F]">
        {title.replace(/^[0-9۱-۵]+\s+/, '')}
      </span>
    </div>
  );

  return (
    <section
      id="club"
      className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
    >
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-6">
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#8C6E3B]">
            {CLUB_FORM_COPY.kicker[lang]}
          </p>
          <h2 className="font-display text-3xl md:text-[2.45rem] font-bold text-[#7B1C24] leading-tight">
            {CLUB_FORM_COPY.title[lang]}
          </h2>
          <p className="text-sm font-semibold text-[#29473E]">
            {CLUB_FORM_COPY.subtitle[lang]}
          </p>
          <p className="text-sm leading-relaxed text-[#454A46] max-w-[70ch]">
            {CLUB_FORM_COPY.intro[lang]}
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#EBE5D9] border-t-2 border-[#B08D57] p-8 space-y-4">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#29473E] text-[#F6F1E7]">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#29473E]">
              {CLUB_FORM_COPY.successTitle[lang]}
            </h3>
            <p className="text-sm leading-relaxed text-[#454A46] max-w-[58ch]">
              {CLUB_FORM_COPY.successBody[lang]}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[42px] px-5 bg-[#7B1C24] text-[#F6F1E7] text-xs font-semibold hover:bg-[#29473E] transition-colors rounded-xs"
            >
              {CLUB_FORM_COPY.newSubmission[lang]}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Section 1 */}
            <div className="space-y-3">
              {sectionBar(1, CLUB_FORM_COPY.sec1[lang])}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#3B403C]">
                    {CLUB_FORM_COPY.repName[lang]} *
                  </span>
                  <input
                    type="text"
                    value={repName}
                    onChange={(e) => setRepName(e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#3B403C]">
                    {CLUB_FORM_COPY.company[lang]}
                  </span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className={inputClass}
                  />
                </label>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#3B403C]">
                    {CLUB_FORM_COPY.location[lang]}
                  </span>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#3B403C]">
                    {CLUB_FORM_COPY.sector[lang]}
                  </span>
                  <input
                    type="text"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#3B403C]">
                    {CLUB_FORM_COPY.contact[lang]} *
                  </span>
                  <input
                    type="text"
                    dir="ltr"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className={inputClass}
                  />
                </label>
              </div>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              {sectionBar(2, CLUB_FORM_COPY.sec2[lang])}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {CLUB_FORM_COPY.coopOptions.map((opt) => {
                  const checked = coopTypes.includes(opt.id);
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-2.5 min-h-[44px] px-3 border rounded-xs cursor-pointer transition-colors text-xs sm:text-sm ${
                        checked
                          ? 'bg-[#29473E]/8 border-[#29473E] text-[#1F362F] font-medium'
                          : 'bg-[#FFFFFF] border-[#D8CFC0] text-[#3B403C] hover:border-[#B08D57]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(opt.id, coopTypes, setCoopTypes)}
                        className="w-4 h-4 accent-[#29473E] shrink-0"
                      />
                      <span>{opt[lang]}</span>
                    </label>
                  );
                })}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#3B403C]">
                    {CLUB_FORM_COPY.priorBiz[lang]}
                  </span>
                  <input
                    type="text"
                    value={priorBiz}
                    onChange={(e) => setPriorBiz(e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#3B403C]">
                    {CLUB_FORM_COPY.targetMarket[lang]}
                  </span>
                  <input
                    type="text"
                    value={targetMarket}
                    onChange={(e) => setTargetMarket(e.target.value)}
                    className={inputClass}
                  />
                </label>
              </div>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              {sectionBar(3, CLUB_FORM_COPY.sec3[lang])}
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#3B403C]">
                  {CLUB_FORM_COPY.primaryNeed[lang]}
                </span>
                <textarea
                  rows={2}
                  value={primaryNeed}
                  onChange={(e) => setPrimaryNeed(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#3B403C]">
                  {CLUB_FORM_COPY.offering[lang]}
                </span>
                <textarea
                  rows={2}
                  value={offering}
                  onChange={(e) => setOffering(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              {sectionBar(4, CLUB_FORM_COPY.sec4[lang])}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#3B403C]">
                    {CLUB_FORM_COPY.partnerSought[lang]}
                  </span>
                  <input
                    type="text"
                    value={partnerSought}
                    onChange={(e) => setPartnerSought(e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#3B403C]">
                    {CLUB_FORM_COPY.timeline[lang]}
                  </span>
                  <input
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className={inputClass}
                  />
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#3B403C]">
                  {CLUB_FORM_COPY.constraints[lang]}
                </span>
                <textarea
                  rows={2}
                  value={constraints}
                  onChange={(e) => setConstraints(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            {/* Section 5 */}
            <div className="space-y-3">
              {sectionBar(5, CLUB_FORM_COPY.sec5[lang])}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {CLUB_FORM_COPY.followUpOptions.map((opt) => {
                  const checked = followUps.includes(opt.id);
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-2.5 min-h-[44px] px-3 border rounded-xs cursor-pointer transition-colors text-xs sm:text-sm ${
                        checked
                          ? 'bg-[#29473E]/8 border-[#29473E] text-[#1F362F] font-medium'
                          : 'bg-[#FFFFFF] border-[#D8CFC0] text-[#3B403C] hover:border-[#B08D57]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(opt.id, followUps, setFollowUps)}
                        className="w-4 h-4 accent-[#29473E] shrink-0"
                      />
                      <span>{opt[lang]}</span>
                    </label>
                  );
                })}
              </div>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#3B403C]">
                  {CLUB_FORM_COPY.requestedAction[lang]}
                </span>
                <textarea
                  rows={2}
                  value={requestedAction}
                  onChange={(e) => setRequestedAction(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <p className="text-[11px] leading-relaxed text-[#565B57]">
              {CLUB_FORM_COPY.consent[lang]}
            </p>

            {error && (
              <p role="alert" className="text-xs font-semibold text-[#7B1C24]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="min-h-[48px] px-8 bg-[#7B1C24] text-[#F6F1E7] text-sm font-semibold hover:bg-[#29473E] transition-colors rounded-xs"
            >
              {CLUB_FORM_COPY.submit[lang]}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
