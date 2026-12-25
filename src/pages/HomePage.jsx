import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, ShieldCheck, Truck } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { useLayout } from '../context/LayoutContext';
import { siteConfig } from '../data/siteConfig';

const categories = [
  {
    code: 'FIL-01',
    title: 'Air Filtration Media',
    description:
      'Pleated panel filters, disposable pads, and bulk media rolls for commercial and residential systems.',
  },
  {
    code: 'CMP-02',
    title: 'Compressors',
    description:
      'Replacement scroll and reciprocating compressors sourced for licensed HVAC and refrigeration installs.',
  },
  {
    code: 'MTR-03',
    title: 'Fan Motors',
    description:
      'Condenser, evaporator, and indoor blower motors across standard Australian mounting specs.',
  },
  {
    code: 'CAP-04',
    title: 'Run Capacitors',
    description:
      'Single and dual-run capacitors kept on the shelf for urgent breakdown replacements.',
  },
  {
    code: 'BRS-05',
    title: 'Refrigeration Brassware',
    description:
      'Flare nuts, unions, service valves, tees, and elbows for copper line work.',
  },
  {
    code: 'IND-06',
    title: 'Commercial & Industrial Spares',
    description:
      'Hard-to-find replacement parts quoted directly through the Guildford trade counter.',
  },
];

const tradeFeatures = [
  {
    icon: MapPin,
    title: 'Guildford Counter Pickup',
    text: 'Collect orders directly Mon–Fri.',
  },
  {
    icon: Truck,
    title: 'National Freight',
    text: 'Australia Post & StarTrack dispatch.',
  },
  {
    icon: ShieldCheck,
    title: 'Licensed Trades',
    text: 'Pricing for HVAC & refrigeration pros.',
  },
  {
    icon: Phone,
    title: 'Direct Phone Orders',
    text: siteConfig.contact.phoneDisplay,
  },
];

export default function HomePage() {
  const { openCallbackModal } = useLayout();
  const navigate = useNavigate();

  const [quickForm, setQuickForm] = useState({
    name: '',
    contact: '',
    part: '',
  });
  const [quickError, setQuickError] = useState('');
  const [quickSent, setQuickSent] = useState(false);

  const handleQuickSubmit = (event) => {
    event.preventDefault();

    if (!quickForm.name.trim() || !quickForm.contact.trim()) {
      setQuickError('Enter your name and a phone number or email.');
      return;
    }

    setQuickError('');
    setQuickSent(true);
  };

  const handleQuickReset = () => {
    setQuickForm({ name: '', contact: '', part: '' });
    setQuickError('');
    setQuickSent(false);
  };

  return (
    <div>
      <section className="bg-[#0C2340] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#F4A261]">
              {siteConfig.legalName} &middot; Guildford, NSW 2161
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              HVAC &amp; Refrigeration Spare Parts for Australian Trades
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">
              Air filtration media, compressors, fan motors, run capacitors, and
              refrigeration brassware — available for Guildford counter pickup
              or Australia Post and StarTrack dispatch.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                variant="primary"
                size="lg"
                onClick={() => openCallbackModal('')}
              >
                {siteConfig.ctaLabel}
              </Button>
              <Button
                variant="lightOutline"
                size="lg"
                onClick={() => navigate('/contact')}
              >
                Trade Counter Enquiry
              </Button>
            </div>
          </div>

          <aside className="rounded-[3px] border border-white/15 bg-[#08182C] p-5 lg:col-span-5">
            <h2 className="border-b border-white/15 pb-3 text-sm font-semibold uppercase tracking-wide text-white">
              Guildford Branch Details
            </h2>
            <dl className="divide-y divide-white/10 text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-400">Trade Phone</dt>
                <dd className="font-mono font-medium text-white">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="hover:underline"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-400">Hours</dt>
                <dd className="text-right text-slate-100">
                  {siteConfig.contact.hours}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-400">Dispatch</dt>
                <dd className="text-right text-slate-100">
                  {siteConfig.contact.dispatch}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-400">ABN</dt>
                <dd className="font-mono text-slate-100">{siteConfig.abn}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="border-b border-[#E2E8F0] bg-[#F1F5F9]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#CBD5E1] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4">
          {tradeFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="flex items-center gap-3 py-4 sm:pr-4">
                <Icon className="h-5 w-5 shrink-0 text-[#D95D1E]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0C2340]">
                    {feature.title}
                  </p>
                  <p className="text-xs text-[#475569]">{feature.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="flex flex-col gap-3 border-b border-[#E2E8F0] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0C2340]">
              Stock Categories
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Select a category below to request current trade pricing and
              availability.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/about')}
          >
            About {siteConfig.legalName}
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.code}
              className="flex flex-col rounded-[3px] border border-[#CBD5E1] bg-white p-5 transition-colors hover:border-[#0C2340]"
            >
              <span className="w-fit rounded-[2px] bg-[#F1F5F9] px-2 py-0.5 font-mono text-xs font-medium text-[#0C2340]">
                {cat.code}
              </span>
              <h3 className="mt-3 text-base font-semibold text-[#111827]">
                {cat.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {cat.description}
              </p>

              <div className="mt-auto pt-5">
                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  onClick={() => openCallbackModal(cat.title)}
                >
                  Request Price
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#E2E8F0] bg-[#F1F5F9]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="rounded-[3px] border border-[#CBD5E1] bg-white p-5 sm:p-6">
            <h2 className="text-lg font-bold text-[#0C2340]">
              Quick Part Number Check
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Leave a part number or model spec for our Guildford desk (local
              demo form, no API connected).
            </p>

            {quickSent ? (
              <div
                role="status"
                className="mt-4 flex flex-col gap-3 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-sm text-[#0C2340]">
                  Thanks, <strong>{quickForm.name}</strong>. Your check for{' '}
                  <span className="font-mono">
                    {quickForm.part || 'general parts'}
                  </span>{' '}
                  was saved locally.
                </p>
                <Button variant="outline" size="sm" onClick={handleQuickReset}>
                  Check another part
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleQuickSubmit}
                noValidate
                className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end"
              >
                <div className="md:col-span-3">
                  <Input
                    label="Your name"
                    name="quickName"
                    placeholder="Full name"
                    value={quickForm.name}
                    onChange={(event) => {
                      setQuickForm((prev) => ({
                        ...prev,
                        name: event.target.value,
                      }));
                      if (quickError) setQuickError('');
                    }}
                    required
                  />
                </div>
                <div className="md:col-span-3">
                  <Input
                    label="Phone or email"
                    name="quickContact"
                    placeholder="04XX XXX XXX"
                    value={quickForm.contact}
                    onChange={(event) => {
                      setQuickForm((prev) => ({
                        ...prev,
                        contact: event.target.value,
                      }));
                      if (quickError) setQuickError('');
                    }}
                    required
                  />
                </div>
                <div className="md:col-span-4">
                  <Input
                    label="Part number / description"
                    name="quickPart"
                    placeholder="e.g. CAP-45UF or fan motor"
                    value={quickForm.part}
                    onChange={(event) =>
                      setQuickForm((prev) => ({
                        ...prev,
                        part: event.target.value,
                      }))
                    }
                  />
                </div>
                <div className="md:col-span-2">
                  <Button type="submit" variant="primary" size="md" fullWidth>
                    Submit
                  </Button>
                </div>

                {quickError && (
                  <p
                    role="alert"
                    className="text-xs text-[#DC2626] md:col-span-12"
                  >
                    {quickError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
