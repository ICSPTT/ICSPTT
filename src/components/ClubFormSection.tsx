import { FormEvent, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { LANG_META, Language } from '../data/yaldaTypes';
import { COOP_FORM_COPY } from '../data/yaldaProgramme';

const FORMSPREE_ENDPOINT = (
  import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined
)?.trim();

interface ClubFormSectionProps {
  lang: Language;
}

export function ClubFormSection({ lang }: ClubFormSectionProps) {
  const [applicantName, setApplicantName] = useState('');
  const [companySector, setCompanySector] = useState('');
  const [countryCityMarket, setCountryCityMarket] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [coopAreas, setCoopAreas] = useState<string[]>([]);
  const [prevCoopTarget, setPrevCoopTarget] = useState('');
  const [goodsSpecs, setGoodsSpecs] = useState('');
  const [supplyCapacity, setSupplyCapacity] = useState('');
  const [partnerProfile, setPartnerProfile] = useState('');
  const [services, setServices] = useState<string[]>([]);
  const [detailsPriority, setDetailsPriority] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleItem = (
    id: string,
    list: string[],
    setter: (next: string[]) => void
  ) => {
    setter(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !contactInfo.trim()) {
      setError(COOP_FORM_COPY.validationError[lang]);
      return;
    }

    if (honeypot) {
      setSubmitted(true);
      return;
    }

    if (!FORMSPREE_ENDPOINT) {
      setError(COOP_FORM_COPY.unconfiguredError[lang]);
      return;
    }

    const areaLabels = COOP_FORM_COPY.coopOptions
      .filter((opt) => coopAreas.includes(opt.id))
      .map((opt) => opt.en);
    const serviceLabels = COOP_FORM_COPY.serviceOptions
      .filter((opt) => services.includes(opt.id))
      .map((opt) => opt.en);

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          _subject: `Yalda 2026 Cooperation Request — ${applicantName.trim()}${
            companySector.trim() ? ` (${companySector.trim()})` : ''
          }`,
          language: `${LANG_META[lang].englishName} (${lang.toUpperCase()})`,
          applicant_name_and_position: applicantName.trim(),
          company_name_and_sector: companySector.trim(),
          country_city_principal_market: countryCityMarket.trim(),
          telephone_email_website: contactInfo.trim(),
          areas_of_cooperation: areaLabels.join(', '),
          previous_cooperation_and_target_province: prevCoopTarget.trim(),
          required_goods_specs_quantity_hs_code: goodsSpecs.trim(),
          supply_capacity_technology_licences: supplyCapacity.trim(),
          preferred_partner_timeline_value_barriers: partnerProfile.trim(),
          requested_service: serviceLabels.join(', '),
          request_details_and_priority: detailsPriority.trim(),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const serverMsg =
          data && Array.isArray(data.errors) && data.errors[0]?.message
            ? String(data.errors[0].message)
            : COOP_FORM_COPY.networkError[lang];
        setError(serverMsg);
        return;
      }

      setApplicantName('');
      setCompanySector('');
      setCountryCityMarket('');
      setContactInfo('');
      setCoopAreas([]);
      setPrevCoopTarget('');
      setGoodsSpecs('');
      setSupplyCapacity('');
      setPartnerProfile('');
      setServices([]);
      setDetailsPriority('');
      setSubmitted(true);
    } catch {
      setError(COOP_FORM_COPY.networkError[lang]);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setError('');
  };

  const inputClass =
    'w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#D8CFC0] text-sm text-[#1F2421] placeholder:text-[#868883] rounded-xs focus:border-[#29473E] transition-colors';

  return (
    <section
      id="cooperation"
      className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
    >
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-6">
        <div className="space-y-2.5">
          <h2 className="font-display text-3xl md:text-[2.45rem] font-bold text-[#7B1C24] leading-tight">
            {COOP_FORM_COPY.title[lang]}
          </h2>
          <p className="text-sm leading-relaxed text-[#454A46] max-w-[68ch]">
            {COOP_FORM_COPY.intro[lang]}
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#EFE6D5] border-s-2 border-[#B08D57] p-7 space-y-4">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#29473E] text-[#F6F1E7]">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#29473E]">
              {COOP_FORM_COPY.successTitle[lang]}
            </h3>
            <p className="text-sm leading-relaxed text-[#353A36] max-w-[58ch]">
              {COOP_FORM_COPY.successBody[lang]}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="font-ui min-h-[42px] px-5 bg-[#7B1C24] text-[#F6F1E7] text-xs font-semibold hover:bg-[#29473E] transition-colors rounded-xs"
            >
              {COOP_FORM_COPY.newSubmission[lang]}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Anti-spam honeypot */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#1F2421]">
                  {COOP_FORM_COPY.applicantName[lang]} *
                </span>
                <input
                  type="text"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#1F2421]">
                  {COOP_FORM_COPY.companySector[lang]}
                </span>
                <input
                  type="text"
                  value={companySector}
                  onChange={(e) => setCompanySector(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#1F2421]">
                  {COOP_FORM_COPY.countryCityMarket[lang]}
                </span>
                <input
                  type="text"
                  value={countryCityMarket}
                  onChange={(e) => setCountryCityMarket(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#1F2421]">
                  {COOP_FORM_COPY.contactInfo[lang]} *
                </span>
                <input
                  type="text"
                  dir="ltr"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            {/* Areas of cooperation (6 checkboxes matching Page 23) */}
            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-[#7B1C24]">
                {COOP_FORM_COPY.coopAreasHeading[lang]}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {COOP_FORM_COPY.coopOptions.map((opt) => {
                  const checked = coopAreas.includes(opt.id);
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-2.5 min-h-[44px] px-3 border rounded-xs cursor-pointer transition-colors text-xs sm:text-sm ${
                        checked
                          ? 'bg-[#29473E]/8 border-[#29473E] text-[#1F362F] font-semibold'
                          : 'bg-[#FFFFFF] border-[#D8CFC0] text-[#3B403C] hover:border-[#B08D57]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          toggleItem(opt.id, coopAreas, setCoopAreas)
                        }
                        className="w-4 h-4 accent-[#29473E] shrink-0"
                      />
                      <span>{opt[lang]}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4 pt-1">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#1F2421]">
                  {COOP_FORM_COPY.prevCoopTarget[lang]}
                </span>
                <input
                  type="text"
                  value={prevCoopTarget}
                  onChange={(e) => setPrevCoopTarget(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#1F2421]">
                  {COOP_FORM_COPY.goodsSpecs[lang]}
                </span>
                <textarea
                  rows={2}
                  value={goodsSpecs}
                  onChange={(e) => setGoodsSpecs(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#1F2421]">
                  {COOP_FORM_COPY.supplyCapacity[lang]}
                </span>
                <textarea
                  rows={2}
                  value={supplyCapacity}
                  onChange={(e) => setSupplyCapacity(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#1F2421]">
                  {COOP_FORM_COPY.partnerProfile[lang]}
                </span>
                <textarea
                  rows={2}
                  value={partnerProfile}
                  onChange={(e) => setPartnerProfile(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            {/* Requested service (3 checkboxes matching Page 23) */}
            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-[#7B1C24]">
                {COOP_FORM_COPY.requestedServiceHeading[lang]}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {COOP_FORM_COPY.serviceOptions.map((opt) => {
                  const checked = services.includes(opt.id);
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-2.5 min-h-[44px] px-3 border rounded-xs cursor-pointer transition-colors text-xs sm:text-sm ${
                        checked
                          ? 'bg-[#29473E]/8 border-[#29473E] text-[#1F362F] font-semibold'
                          : 'bg-[#FFFFFF] border-[#D8CFC0] text-[#3B403C] hover:border-[#B08D57]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          toggleItem(opt.id, services, setServices)
                        }
                        className="w-4 h-4 accent-[#29473E] shrink-0"
                      />
                      <span>{opt[lang]}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#1F2421]">
                {COOP_FORM_COPY.detailsPriority[lang]}
              </span>
              <textarea
                rows={2}
                value={detailsPriority}
                onChange={(e) => setDetailsPriority(e.target.value)}
                className={inputClass}
              />
            </label>

            <div className="bg-[#EFE6D5] border-s-2 border-[#B08D57] px-4 py-3 text-xs leading-relaxed text-[#353A36]">
              {COOP_FORM_COPY.consent[lang]}
            </div>

            {error && (
              <p role="alert" className="text-xs font-semibold text-[#7B1C24]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="font-ui min-h-[48px] px-8 bg-[#7B1C24] text-[#F6F1E7] text-sm font-semibold hover:bg-[#29473E] disabled:opacity-65 disabled:cursor-not-allowed transition-colors rounded-xs inline-flex items-center justify-center gap-2"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {isSubmitting
                  ? COOP_FORM_COPY.submitting[lang]
                  : COOP_FORM_COPY.submit[lang]}
              </span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
