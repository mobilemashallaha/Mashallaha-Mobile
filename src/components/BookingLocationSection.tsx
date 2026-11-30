import {useState, type FormEvent} from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
} from 'lucide-react';
import {MEHNDI_SERVICES, STUDIO_INFO} from '../data/studioData';

interface BookingLocationSectionProps {
  selectedServiceId: string;
  onServiceChange: (id: string) => void;
  designNote: string;
  onDesignNoteChange: (note: string) => void;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  eventDate: string;
  venueType: 'Studio Visit (Kahnuwan Rd, Batala)' | 'Home / Wedding Venue';
  guestCount: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  eventDate?: string;
}

export function BookingLocationSection({
  selectedServiceId,
  onServiceChange,
  designNote,
  onDesignNoteChange,
}: BookingLocationSectionProps) {
  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    eventDate: '',
    venueType: 'Studio Visit (Kahnuwan Rd, Batala)',
    guestCount: '1',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    referenceId: string;
    fullName: string;
    phone: string;
    eventDate: string;
    serviceTitle: string;
    venueType: string;
    guestCount: string;
    notes: string;
  } | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const selectedService =
    MEHNDI_SERVICES.find((s) => s.id === selectedServiceId) ?? MEHNDI_SERVICES[0];

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanDigits = form.phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!form.eventDate) {
      nextErrors.eventDate = 'Please select your preferred appointment or ceremony date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const code = `PMD-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedSummary({
      referenceId: code,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      eventDate: form.eventDate,
      serviceTitle: selectedService.title,
      venueType: form.venueType,
      guestCount: form.guestCount,
      notes: designNote.trim(),
    });
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <section id="visit" className="bg-[#07261E]/35 py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Appointment Request Form */}
          <div
            id="booking"
            className="flex flex-col justify-between rounded-xl border border-[#D8B25E]/25 bg-[#041B15] p-7 sm:p-9 lg:col-span-7"
          >
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#D8B25E]">
                Appointments &amp; Bridal Bookings
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold italic text-[#F4ECD8] sm:text-4xl">
                Reserve Your Mehndi Session
              </h2>
              <p className="mt-2 text-sm text-[#BEB59D]">
                Book at our Guru Ram Das Colony studio or request home and wedding palace
                service across Batala and Gurdaspur.
              </p>

              {submittedSummary ? (
                <div className="mt-7 rounded-xl border border-[#D8B25E]/40 bg-[#07261E] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#D8B25E]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs tracking-widest uppercase text-[#D8B25E] tabular-nums">
                        Booking Request Prepared · {submittedSummary.referenceId}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#F4ECD8]">
                        Thank you, {submittedSummary.fullName}
                      </h3>
                      <p className="mt-1 text-sm text-[#BEB59D]">
                        Your mehndi consultation details are ready. Visit our studio or
                        open Google Maps for directions.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#D8B25E]/15 pt-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#BEB59D]">Package</dt>
                      <dd className="mt-0.5 font-medium text-[#F4ECD8]">
                        {submittedSummary.serviceTitle}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#BEB59D]">Preferred Date</dt>
                      <dd className="mt-0.5 font-medium text-[#F4ECD8] tabular-nums">
                        {submittedSummary.eventDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#BEB59D]">Contact Number</dt>
                      <dd className="mt-0.5 font-medium text-[#F4ECD8] tabular-nums">
                        {submittedSummary.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#BEB59D]">Location Preference</dt>
                      <dd className="mt-0.5 font-medium text-[#F4ECD8]">
                        {submittedSummary.venueType} ({submittedSummary.guestCount}{' '}
                        {Number(submittedSummary.guestCount) === 1 ? 'person' : 'people'})
                      </dd>
                    </div>
                    {submittedSummary.notes && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#BEB59D]">Design Notes</dt>
                        <dd className="mt-0.5 text-[#F4ECD8]">{submittedSummary.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={STUDIO_INFO.mapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#D8B25E] px-4 py-2.5 text-xs font-medium text-[#041B15] transition-colors hover:bg-[#E8CA82]"
                    >
                      <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Get Directions on Google Maps</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="rounded-md border border-[#D8B25E]/35 px-4 py-2.5 text-xs font-medium text-[#E8CA82] transition-colors hover:border-[#D8B25E] cursor-pointer"
                    >
                      Edit Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-medium tracking-wide text-[#E8CA82]"
                      >
                        Full Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="e.g. Simranpreet Kaur"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({...form, fullName: e.target.value});
                          if (errors.fullName) setErrors({...errors, fullName: undefined});
                        }}
                        className="mt-1.5 w-full rounded-md border border-[#D8B25E]/25 bg-[#07261E] px-3.5 py-2.5 text-sm text-[#F4ECD8] placeholder:text-[#BEB59D]/55 focus:border-[#D8B25E] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-amber-300">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium tracking-wide text-[#E8CA82]"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({...form, phone: e.target.value});
                          if (errors.phone) setErrors({...errors, phone: undefined});
                        }}
                        className="mt-1.5 w-full rounded-md border border-[#D8B25E]/25 bg-[#07261E] px-3.5 py-2.5 text-sm text-[#F4ECD8] tabular-nums placeholder:text-[#BEB59D]/55 focus:border-[#D8B25E] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-amber-300">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-xs font-medium tracking-wide text-[#E8CA82]"
                      >
                        Mehndi Package
                      </label>
                      <select
                        id="booking-service"
                        value={selectedServiceId}
                        onChange={(e) => onServiceChange(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#D8B25E]/25 bg-[#07261E] px-3.5 py-2.5 text-sm text-[#F4ECD8] focus:border-[#D8B25E] focus:outline-none"
                      >
                        {MEHNDI_SERVICES.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.number}. {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-medium tracking-wide text-[#E8CA82]"
                      >
                        Event or Appointment Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={form.eventDate}
                        onChange={(e) => {
                          setForm({...form, eventDate: e.target.value});
                          if (errors.eventDate)
                            setErrors({...errors, eventDate: undefined});
                        }}
                        className="mt-1.5 w-full rounded-md border border-[#D8B25E]/25 bg-[#07261E] px-3.5 py-2.5 text-sm text-[#F4ECD8] tabular-nums focus:border-[#D8B25E] focus:outline-none"
                      />
                      {errors.eventDate && (
                        <p className="mt-1 text-xs text-amber-300">{errors.eventDate}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-venue"
                        className="block text-xs font-medium tracking-wide text-[#E8CA82]"
                      >
                        Service Location
                      </label>
                      <select
                        id="booking-venue"
                        value={form.venueType}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            venueType: e.target.value as BookingFormState['venueType'],
                          })
                        }
                        className="mt-1.5 w-full rounded-md border border-[#D8B25E]/25 bg-[#07261E] px-3.5 py-2.5 text-sm text-[#F4ECD8] focus:border-[#D8B25E] focus:outline-none"
                      >
                        <option value="Studio Visit (Kahnuwan Rd, Batala)">
                          Studio Visit (Kahnuwan Rd, Batala)
                        </option>
                        <option value="Home / Wedding Venue">
                          Home / Wedding Venue (Batala &amp; Gurdaspur)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-xs font-medium tracking-wide text-[#E8CA82]"
                      >
                        Hands / Guests
                      </label>
                      <input
                        id="booking-guests"
                        type="number"
                        min={1}
                        max={40}
                        value={form.guestCount}
                        onChange={(e) => setForm({...form, guestCount: e.target.value})}
                        className="mt-1.5 w-full rounded-md border border-[#D8B25E]/25 bg-[#07261E] px-3.5 py-2.5 text-sm text-[#F4ECD8] tabular-nums focus:border-[#D8B25E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-medium tracking-wide text-[#E8CA82]"
                    >
                      Design Inspiration or Motif Preferences
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      placeholder="Share lehenga motifs, portrait requests, or preferred style (e.g., Rajasthani bridal, Indo-Arabic vines)..."
                      value={designNote}
                      onChange={(e) => onDesignNoteChange(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#D8B25E]/25 bg-[#07261E] px-3.5 py-2.5 text-sm text-[#F4ECD8] placeholder:text-[#BEB59D]/55 focus:border-[#D8B25E] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-md bg-[#D8B25E] px-6 py-3 text-sm font-medium text-[#041B15] transition-colors duration-150 hover:bg-[#E8CA82] cursor-pointer sm:w-auto"
                  >
                    Confirm Appointment Request
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Studio Location & Google Maps Card */}
          <div className="flex flex-col justify-between rounded-xl border border-[#D8B25E]/25 bg-[#041B15] p-7 sm:p-9 lg:col-span-5">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#D8B25E]">
                Studio Location
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold italic text-[#F4ECD8]">
                {STUDIO_INFO.name}
              </h3>

              {/* Architectural Emerald & Gold Map Preview SVG */}
              <div className="relative mt-5 overflow-hidden rounded-xl border border-[#D8B25E]/30 bg-[#07261E]">
                <svg
                  viewBox="0 0 420 220"
                  role="img"
                  aria-label="Stylized studio location map showing Kahnuwan Road and Guru Ram Das Colony in Batala, Punjab"
                  className="h-48 w-full object-cover"
                >
                  <rect width="420" height="220" fill="#06221B" />
                  {/* Subtle neighborhood grid */}
                  <g stroke="#D8B25E" strokeOpacity="0.12" strokeWidth="1">
                    <line x1="0" y1="55" x2="420" y2="55" />
                    <line x1="0" y1="110" x2="420" y2="110" />
                    <line x1="0" y1="165" x2="420" y2="165" />
                    <line x1="70" y1="0" x2="70" y2="220" />
                    <line x1="150" y1="0" x2="150" y2="220" />
                    <line x1="250" y1="0" x2="250" y2="220" />
                    <line x1="340" y1="0" x2="340" y2="220" />
                  </g>
                  {/* Kahnuwan Road Diagonal Artery */}
                  <path
                    d="M -10 185 Q 150 130 430 45"
                    stroke="#D8B25E"
                    strokeOpacity="0.45"
                    strokeWidth="6"
                    fill="none"
                  />
                  <path
                    d="M 120 0 L 185 220"
                    stroke="#D8B25E"
                    strokeOpacity="0.22"
                    strokeWidth="3"
                    fill="none"
                  />
                  {/* Road & Locality Labels */}
                  <text
                    x="275"
                    y="75"
                    fill="#BEB59D"
                    fontSize="10"
                    fontFamily="Outfit, sans-serif"
                    transform="rotate(-17 275 75)"
                  >
                    Kahnuwan Road
                  </text>
                  <text
                    x="26"
                    y="40"
                    fill="#BEB59D"
                    fontSize="10"
                    fontFamily="Outfit, sans-serif"
                  >
                    Guru Ram Das Colony
                  </text>
                  <text
                    x="248"
                    y="150"
                    fill="#BEB59D"
                    fontSize="10"
                    fontFamily="Outfit, sans-serif"
                  >
                    Near Bakery Bites
                  </text>
                  {/* Studio Pin */}
                  <circle cx="205" cy="112" r="22" fill="#D8B25E" fillOpacity="0.16" />
                  <circle cx="205" cy="112" r="8" fill="#D8B25E" />
                  <circle cx="205" cy="112" r="3" fill="#041B15" />
                  <text
                    x="205"
                    y="148"
                    textAnchor="middle"
                    fill="#E8CA82"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Cormorant Garamond, serif"
                  >
                    Preet Mehndi Design
                  </text>
                </svg>

                <div className="flex items-center justify-between border-t border-[#D8B25E]/20 bg-[#041B15]/90 px-4 py-2.5 text-xs text-[#BEB59D]">
                  <span className="tabular-nums">{STUDIO_INFO.coordinates}</span>
                  <span>Batala, Punjab</span>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B25E]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#F4ECD8]">{STUDIO_INFO.addressLine1}</p>
                    <p className="text-[#BEB59D]">{STUDIO_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B25E]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#F4ECD8] tabular-nums">
                      {STUDIO_INFO.hours}
                    </p>
                    <p className="text-[#BEB59D]">
                      Service Coverage · {STUDIO_INFO.serviceArea}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-[#D8B25E]/15 pt-5 sm:flex-row">
              <a
                href={STUDIO_INFO.mapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#D8B25E] px-4 py-2.5 text-xs font-medium text-[#041B15] whitespace-nowrap transition-colors hover:bg-[#E8CA82]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D8B25E]/35 px-4 py-2.5 text-xs font-medium text-[#E8CA82] whitespace-nowrap transition-colors hover:border-[#D8B25E] cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copiedAddress ? 'Address Copied' : 'Copy Address'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
