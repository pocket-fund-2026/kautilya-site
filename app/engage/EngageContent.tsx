'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';

const MIN_NAME_LENGTH = 2;

const COUNTRY_CODES = [
  { code: '+91', label: 'IN +91', digits: 10 },
  { code: '+1', label: 'US +1' },
  { code: '+44', label: 'UK +44' },
  { code: '+971', label: 'AE +971' },
  { code: '+65', label: 'SG +65' },
  { code: '+852', label: 'HK +852' },
  { code: '+61', label: 'AU +61' },
  { code: '+49', label: 'DE +49' },
  { code: '+33', label: 'FR +33' },
  { code: '+81', label: 'JP +81' },
] as const;

type FormData = {
  name: string;
  firm: string;
  email: string;
  countryCode: string;
  phone: string;
  criteria: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function EngageContent() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    firm: '',
    email: '',
    countryCode: '+91',
    phone: '',
    criteria: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  // Visitors from sellindianbusiness.com (or ?intent=seller) are owners, not acquirers.
  const [seller, setSeller] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setSeller(q.get('utm_source') === 'sib' || q.get('intent') === 'seller');
  }, []);

  const validateForm = (data: FormData): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = data.name.trim();
    const trimmedEmail = data.email.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length < MIN_NAME_LENGTH) {
      nextErrors.name = `Name must be at least ${MIN_NAME_LENGTH} characters.`;
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (data.phone.trim()) {
      const digits = data.phone.replace(/\D/g, '');
      const countryEntry = COUNTRY_CODES.find((c) => c.code === data.countryCode);
      if (countryEntry && 'digits' in countryEntry && digits.length !== countryEntry.digits) {
        nextErrors.phone = `Phone number must be ${countryEntry.digits} digits for ${data.countryCode}.`;
      } else if (digits.length < 7) {
        nextErrors.phone = 'Please enter a valid phone number.';
      }
    }

    if (!data.criteria.trim()) {
      nextErrors.criteria = 'Please write a few lines so we can reply usefully.';
    }

    return nextErrors;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitState !== 'idle') {
      setSubmitState('idle');
      setSubmitMessage('');
    }

    setErrors((prev) => {
      if (!prev[name as keyof FormErrors]) return prev;
      const updatedData = { ...formData, [name]: value };
      const fieldError = validateForm(updatedData as FormData)[name as keyof FormData];
      return { ...prev, [name]: fieldError };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const nextErrors = validateForm(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmitState('idle');
    setSubmitMessage('');

    try {
      const response = await fetch('/api/engage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          firm: formData.firm || 'N/A',
          email: formData.email,
          phone: formData.phone.trim() ? `${formData.countryCode} ${formData.phone}` : 'N/A',
          acquisition_criteria: formData.criteria,
          seller,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setSubmitState('success');
      setSubmitMessage('Thank you. Your inquiry has been sent successfully.');
      setFormData({ name: '', firm: '', email: '', countryCode: '+91', phone: '', criteria: '' });
    } catch {
      setSubmitState('error');
      setSubmitMessage('Our form could not send this. Your details are still here.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="engage-page">
        <div className="engage-container engage-container--wide">

          <div className="engage-intake">
            <div className="section-eyebrow">Engage</div>
            <h1 className="section-title">{seller ? 'Would you talk to a buyer?' : 'Have an acquisition thesis?'}</h1>
            <p className="section-body">
              {seller
                ? 'Kautilya works for buyers, not sellers, so we do not run your sale or charge you. If you are open to an offer, tell us about your business.'
                : "Tell us what you're looking for. We'll tell you how we'd find it."}
            </p>
            {seller && <p className="section-body"><a href="/engage">Looking to buy a business instead?</a></p>}
            <form className="engage-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Name <span className="required">*</span></label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'engage-name-error' : undefined}
                    className={errors.name ? 'form-input-error' : undefined}
                  />
                  {errors.name && <p id="engage-name-error" className="form-error">{errors.name}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">{seller ? 'Business name' : 'Firm'}</label>
                  <input
                    type="text"
                    name="firm"
                    placeholder={seller ? 'Your business' : 'Your firm'}
                    value={formData.firm}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Email <span className="required">*</span></label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'engage-email-error' : undefined}
                    className={errors.email ? 'form-input-error' : undefined}
                  />
                  {errors.email && <p id="engage-email-error" className="form-error">{errors.email}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Phone (Optional)</label>
                  <div className="phone-input-row">
                    <select
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleInputChange}
                      className="phone-code-select"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>{c.label}</option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="98765 43210"
                      value={formData.phone}
                      onChange={handleInputChange}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'engage-phone-error' : undefined}
                      className={errors.phone ? 'form-input-error' : undefined}
                    />
                  </div>
                  {errors.phone && <p id="engage-phone-error" className="form-error">{errors.phone}</p>}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">{seller ? 'About your business' : 'Acquisition Criteria'} <span className="required">*</span></label>
                <textarea
                  name="criteria"
                  placeholder={seller ? 'What it does, city, years running, yearly sales, and why you would consider an offer' : 'Describe your thesis, target profile, sector focus, deal size, geography, or any other parameters...'}
                  value={formData.criteria}
                  onChange={handleInputChange}
                  aria-invalid={Boolean(errors.criteria)}
                  aria-describedby={errors.criteria ? 'engage-criteria-error' : undefined}
                  className={errors.criteria ? 'form-input-error' : undefined}
                />
                {errors.criteria && <p id="engage-criteria-error" className="form-error">{errors.criteria}</p>}
              </div>
              <button className="engage-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Submit'}
              </button>
              {submitState === 'success' && <p className="form-success">{submitMessage}</p>}
              {submitState === 'error' && (
                <p className="form-error form-error--submit">
                  {submitMessage}{' '}
                  <a
                    href={`mailto:DealDesk@kautilya.pe?subject=${encodeURIComponent(`${seller ? 'Seller enquiry' : 'Acquisition enquiry'}: ${formData.name}`)}&body=${encodeURIComponent(
                      `${formData.criteria}\n\n${formData.name}\n${formData.firm}\n${formData.email}\n${formData.phone ? `${formData.countryCode} ${formData.phone}` : ''}`,
                    )}`}
                    style={{ textDecoration: 'underline', fontWeight: 600 }}
                  >
                    Send it from your email instead
                  </a>
                </p>
              )}
            </form>
            <div className="engage-alt">
              <p>Prefer to reach out directly?</p>
              <a href="mailto:DealDesk@kautilya.pe">DealDesk@kautilya.pe →</a>
            </div>
          </div>

          <div className="engage-booking" aria-labelledby="engage-booking-title">
            <div className="engage-booking-head">
              <div className="section-eyebrow">Alternative</div>
              <h2 id="engage-booking-title" className="section-title">Book a Google Calendar Slot</h2>
              <p className="section-body">
                If you prefer, schedule directly. Choose any available slot and we will connect at that time.
              </p>
            </div>
            <div className="engage-booking-frame-wrap">
              <iframe
                src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ3zhT2l7xI252zj_DStrOKOoUqL8k6E3tir5TP6FT0USdQ6Eir4eXaGapArbOPli859MkPy9uUy?gv=true"
                title="Book a call with Kautilya"
                style={{ border: 0 }}
                width="100%"
                height="600"
                frameBorder="0"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          .engage-next-steps { width: 100%; max-width: 900px; margin: 72px auto 0; padding: 48px 24px 0; border-top: 1px solid var(--border, color-mix(in srgb, #0b485d 85%, #c6e8f2)); }
          .engage-next-steps-title { font-family: var(--font-fraunces), 'Fraunces', serif; font-size: 26px; font-weight: 400; color: var(--gold, #c6e8f2); margin-bottom: 28px; text-align: center; }
          .engage-next-steps-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
          .engage-next-step-num { font-family: var(--font-fraunces), 'Fraunces', serif; font-size: 32px; color: var(--gold, #c6e8f2); margin-bottom: 8px; }
          .engage-next-step-title { font-size: 15px; font-weight: 600; color: var(--text-primary, #f2f2f2); margin-bottom: 8px; }
          .engage-next-step-desc { font-size: 13px; line-height: 1.7; color: var(--text-secondary, #999); }
          @media (max-width: 768px) { .engage-next-steps-grid { grid-template-columns: 1fr; gap: 32px; } }
        `}} />
        {!seller && <div className="engage-next-steps">
          <h2 className="engage-next-steps-title">What Happens After You Submit</h2>
          <div className="engage-next-steps-grid">
            <div>
              <div className="engage-next-step-num">01</div>
              <div className="engage-next-step-title">Mandate Review</div>
              <p className="engage-next-step-desc">
                Kautilya reviews your acquisition criteria — sector, size, geography, and deal-breakers — and
                responds with an assessment of fit and the recommended next step.
              </p>
            </div>
            <div>
              <div className="engage-next-step-num">02</div>
              <div className="engage-next-step-title">Scoping Call</div>
              <p className="engage-next-step-desc">
                A short call to refine your acquisition thesis and confirm which engagement type fits: a
                full-service retainer, standalone due diligence, or a standalone market research deep-dive.
              </p>
            </div>
            <div>
              <div className="engage-next-step-num">03</div>
              <div className="engage-next-step-title">Engagement &amp; Pricing</div>
              <p className="engage-next-step-desc">
                A monthly retainer plus a success fee on close, sized to your mandate. We quote after the
                scoping call.
              </p>
            </div>
            <div>
              <div className="engage-next-step-num">04</div>
              <div className="engage-next-step-title">Sourcing Begins</div>
              <p className="engage-next-step-desc">
                Once terms are confirmed, Kautilya's analyst team starts off-market outreach against your
                mandate. Sourcing the right deal can take a few weeks to a few months depending on how
                specific your criteria are — the more precisely you define them, the faster the match.
              </p>
            </div>
          </div>
        </div>}
      </div>
    </div>
  );
}
