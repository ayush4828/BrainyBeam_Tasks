import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { useLayout } from '../context/LayoutContext';
import { siteConfig } from '../data/siteConfig';

export default function AboutPage() {
  const { openCallbackModal } = useLayout();
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      <div className="border-b border-[#E2E8F0] bg-[#0C2340] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <h1 className="text-3xl font-bold tracking-tight">
            About {siteConfig.brandName}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-200 sm:text-base">
            The digital trade ordering platform for {siteConfig.legalName},
            based in Guildford, NSW 2161.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-relaxed text-[#334155] lg:col-span-7">
            <p>
              <strong>{siteConfig.legalName}</strong> distributes residential,
              commercial, and industrial HVAC spare parts, air filtration media,
              compressors, fan motors, run capacitors, and refrigeration
              brassware to licensed Australian tradespeople.
            </p>
            <p>
              Historically built around counter visits, phone orders, and paper
              invoices, the AirVault platform modernizes ordering across web
              and mobile — giving trades self-service ordering, trade pricing,
              and Australia Post / StarTrack dispatch.
            </p>

            <div className="flex flex-col gap-3 pt-3 sm:flex-row">
              <Button variant="primary" onClick={() => navigate('/contact')}>
                Parts Enquiry
              </Button>
              <Button
                variant="outline"
                onClick={() => openCallbackModal('')}
              >
                {siteConfig.ctaLabel}
              </Button>
            </div>
          </div>

          <aside className="rounded-[3px] border border-[#CBD5E1] bg-[#F8FAFC] p-5 lg:col-span-5">
            <h2 className="border-b border-[#CBD5E1] pb-2.5 text-sm font-semibold uppercase tracking-wide text-[#0C2340]">
              Company Details
            </h2>
            <dl className="divide-y divide-[#E2E8F0] text-sm">
              <div className="py-2.5">
                <dt className="text-xs font-medium text-[#64748B]">
                  Legal Entity
                </dt>
                <dd className="mt-0.5 font-medium text-[#111827]">
                  {siteConfig.legalName}
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="text-xs font-medium text-[#64748B]">Location</dt>
                <dd className="mt-0.5 text-[#111827]">
                  {siteConfig.contact.address}
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="text-xs font-medium text-[#64748B]">
                  Counter Hours
                </dt>
                <dd className="mt-0.5 text-[#111827]">
                  {siteConfig.contact.hours}
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="text-xs font-medium text-[#64748B]">Dispatch</dt>
                <dd className="mt-0.5 text-[#111827]">
                  {siteConfig.contact.dispatch}
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="text-xs font-medium text-[#64748B]">ABN</dt>
                <dd className="mt-0.5 font-mono font-medium text-[#111827]">
                  {siteConfig.abn}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}
