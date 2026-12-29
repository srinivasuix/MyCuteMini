import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Info,
  PawPrint,
  X,
} from 'lucide-react';
import {
  CUSTOM_SPEC_OPTION,
  PRODUCTS,
  formatInr,
  type ProductCategoryId,
} from '../data/products';
import { OCCASIONS, STUDIO_INFO } from '../data/siteContent';
import './CommissionBuilder.css';
import './CommissionModal.css';

interface CommissionModalProps {
  isOpen: boolean;
  selectedCategoryId: ProductCategoryId | '';
  onCategoryChange: (id: ProductCategoryId | '') => void;
  onClose: () => void;
}

const CUTOUT_BY_CATEGORY: Partial<Record<ProductCategoryId, string>> = {
  'couple-mini': '/assets/cutouts/couple-mini.png',
  'single-mini': '/assets/cutouts/single-mini.png',
  'family-mini': '/assets/cutouts/family-mini.png',
  bobbleheads: '/assets/cutouts/bobbleheads.png',
};

const STEPS = [
  { num: 1, label: 'Choose mini' },
  { num: 2, label: 'Details & timing' },
  { num: 3, label: 'Review & send' },
] as const;

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isWithinTenWeeks(dateStr: string): boolean {
  if (!dateStr) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  const diffDays = (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays < 70;
}

export function CommissionModal({
  isOpen,
  selectedCategoryId,
  onCategoryChange,
  onClose,
}: CommissionModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(() =>
    selectedCategoryId ? 2 : 1
  );
  const [rawConfiguration, setRawConfiguration] = useState<string>('');
  const [occasion, setOccasion] = useState<string>('');
  const [desiredDate, setDesiredDate] = useState<string>('');
  const [country, setCountry] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [categoryError, setCategoryError] = useState<string>('');
  const [configError, setConfigError] = useState<string>('');
  const [dateError, setDateError] = useState<string>('');
  const [copyStatus, setCopyStatus] = useState<string>('');

  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const firstCategoryBtnRef = useRef<HTMLButtonElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  const idPrefix = useId();
  const todayIso = getTodayIso();

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedCategoryId) ?? null;

  const configuration = selectedProduct
    ? selectedProduct.options.includes(rawConfiguration)
      ? rawConfiguration
      : selectedProduct.options[0]
    : '';

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDateChange = (value: string) => {
    setDesiredDate(value);
    if (value && value < todayIso) {
      setDateError('Please choose today or a future date, or leave this blank.');
    } else {
      setDateError('');
    }
  };

  const handleNextFromStep1 = () => {
    if (!selectedProduct) {
      setCategoryError('Please choose a miniature category.');
      firstCategoryBtnRef.current?.focus();
      return;
    }
    if (!configuration) {
      setConfigError('Please select a size or configuration.');
      return;
    }
    setCategoryError('');
    setConfigError('');
    setStep(2);
  };

  const handleNextFromStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (desiredDate && desiredDate < todayIso) {
      setDateError('Please choose today or a future date, or leave this blank.');
      dateRef.current?.focus();
      return;
    }
    setDateError('');
    setCopyStatus('');
    setStep(3);
  };

  const buildEnquiryText = (): string => {
    const categoryLabel = selectedProduct ? selectedProduct.name : 'Not selected';
    const configLabel = configuration || 'To be discussed';
    const parts = [
      `Hi MyCuteMini! I’m interested in a ${categoryLabel}.`,
      `Configuration: ${configLabel}.`,
    ];
    if (occasion) parts.push(`Occasion: ${occasion}.`);
    if (desiredDate) parts.push(`Requested date: ${desiredDate}.`);
    if (country.trim()) parts.push(`Delivery country: ${country.trim()}.`);
    if (notes.trim()) parts.push(`Notes: ${notes.trim()}.`);
    parts.push(
      'Could you confirm the final cost, photo requirements and availability?'
    );
    return parts.join(' ');
  };

  const enquiryText = buildEnquiryText();
  const whatsappHref = `${STUDIO_INFO.whatsappUrl}?text=${encodeURIComponent(enquiryText)}`;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(enquiryText);
        setCopyStatus('Enquiry copied to clipboard.');
      } else {
        setCopyStatus(
          'Clipboard unavailable. Please select and copy the text above.'
        );
      }
    } catch {
      setCopyStatus('Copy failed. Please select and copy the text above.');
    }
  };

  const showNearDateNote = !dateError && isWithinTenWeeks(desiredDate);
  const selectedCutout = selectedProduct
    ? CUTOUT_BY_CATEGORY[selectedProduct.id]
    : undefined;

  return (
    <div className="commission-backdrop" onClick={onClose}>
      <div
        ref={modalRef}
        className="commission-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="commission-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="commission-modal__topbar">
          <div>
            <h2 id="commission-modal-title" className="commission-modal__title">
              Guided miniature commission
            </h2>
            <p className="commission-modal__subtitle">
              Prepare your bespoke enquiry in three quick steps.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="commission-modal__close"
            aria-label="Close commission builder"
            onClick={onClose}
          >
            <X size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Step Progress Indicator */}
        <nav className="commission-steps" aria-label="Commission steps">
          {STEPS.map((s) => {
            const isCurrent = s.num === step;
            const isCompleted = s.num < step;
            const canJump =
              s.num === 1 || (s.num === 2 && Boolean(selectedProduct)) || (s.num === 3 && Boolean(selectedProduct) && !dateError);

            return (
              <button
                key={s.num}
                type="button"
                className={`commission-step ${isCurrent ? 'is-current' : ''} ${isCompleted ? 'is-completed' : ''}`}
                aria-current={isCurrent ? 'step' : undefined}
                disabled={!canJump}
                onClick={() => {
                  if (canJump) setStep(s.num);
                }}
              >
                <span className="commission-step__num tabular-nums">
                  {isCompleted ? <Check size={14} strokeWidth={1.5} /> : s.num}
                </span>
                <span className="commission-step__label">{s.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="commission-modal__body">
          <div className="commission-modal__main">
            {step === 1 && (
              <div className="commission-pane">
                <fieldset className="builder-fieldset">
                  <legend className="builder-label">
                    Choose category <span aria-hidden="true">*</span>
                  </legend>
                  <div className="config-category-grid" role="radiogroup">
                    {PRODUCTS.map((product, idx) => {
                      const isSelected = product.id === selectedCategoryId;
                      const cutout = CUTOUT_BY_CATEGORY[product.id];
                      return (
                        <button
                          key={product.id}
                          ref={idx === 0 ? firstCategoryBtnRef : undefined}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          className={`config-cat-card ${isSelected ? 'is-selected' : ''}`}
                          onClick={() => {
                            onCategoryChange(product.id);
                            setCategoryError('');
                            setConfigError('');
                          }}
                        >
                          <span className="config-cat-card__thumb" aria-hidden="true">
                            {cutout ? (
                              <img src={cutout} alt="" />
                            ) : (
                              <PawPrint size={20} strokeWidth={1.5} />
                            )}
                          </span>
                          <span className="config-cat-card__text">
                            <span className="config-cat-card__name">
                              {product.name}
                            </span>
                            <span className="config-cat-card__price tabular-nums">
                              From {formatInr(product.startingPriceInr)}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="builder-error" role="alert">
                    {categoryError}
                  </p>
                </fieldset>

                <fieldset className="builder-fieldset">
                  <legend className="builder-label">
                    Size or configuration <span aria-hidden="true">*</span>
                  </legend>
                  {!selectedProduct ? (
                    <p className="builder-hint">
                      Select a category above to choose available sizes.
                    </p>
                  ) : (
                    <div className="config-option-pills" role="radiogroup">
                      {selectedProduct.options.map((opt) => {
                        const isSelected = opt === configuration;
                        return (
                          <button
                            key={opt}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            className={`config-pill ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => {
                              setRawConfiguration(opt);
                              setConfigError('');
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  {configuration === CUSTOM_SPEC_OPTION && (
                    <p className="builder-hint">
                      Custom specifications require direct studio review and a
                      tailored quote.
                    </p>
                  )}
                  <p className="builder-error" role="alert">
                    {configError}
                  </p>
                </fieldset>

                <div className="commission-pane__footer">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={handleNextFromStep1}
                  >
                    Continue to details
                    <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <form
                className="commission-pane"
                onSubmit={handleNextFromStep2}
                noValidate
              >
                <div className="builder-row">
                  <div className="builder-field">
                    <label
                      htmlFor={`${idPrefix}-occasion`}
                      className="builder-label"
                    >
                      Occasion{' '}
                      <span className="builder-optional">(optional)</span>
                    </label>
                    <select
                      id={`${idPrefix}-occasion`}
                      name="occasion"
                      className="builder-control"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                    >
                      <option value="">Select an occasion</option>
                      {OCCASIONS.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="builder-field">
                    <label
                      htmlFor={`${idPrefix}-date`}
                      className="builder-label"
                    >
                      Desired delivery date{' '}
                      <span className="builder-optional">(optional)</span>
                    </label>
                    <input
                      ref={dateRef}
                      id={`${idPrefix}-date`}
                      name="desiredDate"
                      type="date"
                      min={todayIso}
                      className={`builder-control ${dateError ? 'builder-control--error' : ''}`}
                      value={desiredDate}
                      onChange={(e) => handleDateChange(e.target.value)}
                      aria-invalid={Boolean(dateError)}
                    />
                    {dateError && (
                      <p className="builder-error" role="alert">
                        {dateError}
                      </p>
                    )}
                    {showNearDateNote && (
                      <p className="builder-hint">
                        Published delivery guidance is 6–10 weeks; please confirm
                        availability for this date with the studio.
                      </p>
                    )}
                  </div>
                </div>

                <div className="builder-field">
                  <label
                    htmlFor={`${idPrefix}-country`}
                    className="builder-label"
                  >
                    Destination country{' '}
                    <span className="builder-optional">(optional)</span>
                  </label>
                  <input
                    id={`${idPrefix}-country`}
                    name="country"
                    type="text"
                    autoComplete="country-name"
                    placeholder="e.g. India, United Kingdom, Singapore"
                    className="builder-control"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                </div>

                <div className="builder-field">
                  <div className="builder-label-row">
                    <label
                      htmlFor={`${idPrefix}-notes`}
                      className="builder-label"
                    >
                      Custom requirements{' '}
                      <span className="builder-optional">(optional)</span>
                    </label>
                    <span className="builder-char-count tabular-nums">
                      {notes.length}/500
                    </span>
                  </div>
                  <textarea
                    id={`${idPrefix}-notes`}
                    name="notes"
                    rows={3}
                    maxLength={500}
                    placeholder="Outfit colours, pose ideas, accessories, or any detail for the studio."
                    className="builder-control builder-textarea"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div className="builder-photo-guide">
                  <Info size={18} strokeWidth={1.5} aria-hidden="true" />
                  <p>
                    Share a clear reference portrait and, if relevant, outfit or
                    pose photos directly with the studio when you message them.
                    No photos are uploaded on this preview.
                  </p>
                </div>

                <div className="commission-pane__footer commission-pane__footer--between">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => setStep(1)}
                  >
                    <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
                    Back
                  </button>
                  <button type="submit" className="btn btn--primary">
                    Review enquiry
                    <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="commission-pane">
                <p className="builder-review__demo-badge">
                  Demo: no message will be sent automatically
                </p>

                <div className="builder-field">
                  <label
                    htmlFor={`${idPrefix}-prepared`}
                    className="builder-label"
                  >
                    Prepared enquiry text
                  </label>
                  <textarea
                    id={`${idPrefix}-prepared`}
                    readOnly
                    rows={5}
                    className="builder-control builder-review__text"
                    value={enquiryText}
                    onFocus={(e) => e.currentTarget.select()}
                  />
                </div>

                <div className="builder-review__actions">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={handleCopy}
                  >
                    {copyStatus.includes('copied') ? (
                      <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
                    )}
                    Copy enquiry
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    Continue to official WhatsApp ({STUDIO_INFO.whatsappDisplay})
                    <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only">(opens in new tab)</span>
                  </a>
                </div>

                <p
                  className="builder-review__status"
                  role="status"
                  aria-live="polite"
                >
                  {copyStatus}
                </p>

                <div className="commission-pane__footer">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => setStep(2)}
                  >
                    <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
                    Edit details
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Persistent Order Summary */}
          <aside className="commission-summary" aria-label="Order summary">
            <div className="builder-summary__head">
              {selectedCutout && (
                <div className="builder-summary__preview" aria-hidden="true">
                  <img src={selectedCutout} alt="" />
                </div>
              )}
              <div>
                <h3 className="builder-summary__title">Order summary</h3>
                {selectedProduct && (
                  <p className="builder-summary__subtitle">
                    {selectedProduct.name} · {configuration}
                  </p>
                )}
              </div>
            </div>

            <dl className="builder-summary__list">
              <div className="builder-summary__row">
                <dt>Category</dt>
                <dd>{selectedProduct ? selectedProduct.name : 'Not selected'}</dd>
              </div>
              <div className="builder-summary__row">
                <dt>Configuration</dt>
                <dd>{configuration || 'Not selected'}</dd>
              </div>
              {occasion && (
                <div className="builder-summary__row">
                  <dt>Occasion</dt>
                  <dd>{occasion}</dd>
                </div>
              )}
              {desiredDate && (
                <div className="builder-summary__row">
                  <dt>Target date</dt>
                  <dd className="tabular-nums">{desiredDate}</dd>
                </div>
              )}
              {country.trim() && (
                <div className="builder-summary__row">
                  <dt>Destination</dt>
                  <dd>{country.trim()}</dd>
                </div>
              )}
            </dl>

            <div className="builder-summary__price-box">
              <p className="builder-summary__price-label">
                Published starting price
              </p>
              <p className="builder-summary__price tabular-nums">
                {selectedProduct
                  ? `From ${formatInr(selectedProduct.startingPriceInr)}`
                  : 'Select a category'}
              </p>
              <p className="builder-summary__disclaimer">
                Final price, size, date and accessories are subject to studio
                confirmation.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
