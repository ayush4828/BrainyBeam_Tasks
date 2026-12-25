import { useState } from 'react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { siteConfig } from '../data/siteConfig';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  partDetails: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }

    const hasEmail = Boolean(formData.email.trim());
    const hasPhone = Boolean(formData.phone.trim());

    if (!hasEmail && !hasPhone) {
      nextErrors.email = 'Add an email or phone number.';
      nextErrors.phone = 'Add a phone number or email.';
    } else if (hasEmail && !emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData(initialForm);
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="bg-white">
      <div className="border-b border-[#E2E8F0] bg-[#0C2340] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <h1 className="text-3xl font-bold tracking-tight">Trade Counter</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-200 sm:text-base">
            Stock checks, part numbers, and Australia Post / StarTrack dispatch
            enquiries from Guildford, NSW 2161.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
          <div className="rounded-[3px] border border-[#CBD5E1] bg-[#F8FAFC] p-5 md:col-span-2">
            <h2 className="border-b border-[#CBD5E1] pb-2.5 text-sm font-semibold uppercase tracking-wide text-[#0C2340]">
              Branch Details
            </h2>
            <dl className="divide-y divide-[#E2E8F0] text-sm">
              <div className="py-3">
                <dt className="text-xs font-medium text-[#64748B]">Company</dt>
                <dd className="mt-0.5 font-medium text-[#111827]">
                  {siteConfig.legalName}
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-medium text-[#64748B]">Address</dt>
                <dd className="mt-0.5 text-[#111827]">
                  {siteConfig.contact.address}
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-medium text-[#64748B]">Phone</dt>
                <dd className="mt-0.5">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="font-mono font-medium text-[#0C2340] hover:underline"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-medium text-[#64748B]">Email</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="break-all text-[#0C2340] hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-medium text-[#64748B]">
                  Hours &amp; ABN
                </dt>
                <dd className="mt-0.5 text-[#334155]">
                  {siteConfig.contact.hours}
                  <br />
                  <span className="font-mono">ABN: {siteConfig.abn}</span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-[3px] border border-[#CBD5E1] bg-white p-6 md:col-span-3">
            {isSubmitted ? (
              <div role="status">
                <h2 className="text-xl font-bold text-[#0C2340]">
                  Thanks, {formData.fullName}.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Your parts enquiry passed validation locally. No backend API
                  is connected for this task.
                </p>
                <div className="mt-6">
                  <Button variant="outline" onClick={handleReset}>
                    Send Another Enquiry
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="border-b border-[#E2E8F0] pb-2.5 text-lg font-bold text-[#0C2340]">
                  Send a Parts Enquiry
                </h2>

                <Input
                  label="Full name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your name"
                  error={errors.fullName}
                  required
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com.au"
                    error={errors.email}
                  />

                  <Input
                    label="Phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="04XX XXX XXX"
                    error={errors.phone}
                  />
                </div>

                <div>
                  <label
                    htmlFor="part-details"
                    className="mb-1 block text-sm font-medium text-[#111827]"
                  >
                    Part numbers or order notes
                  </label>
                  <textarea
                    id="part-details"
                    name="partDetails"
                    rows={4}
                    value={formData.partDetails}
                    onChange={handleChange}
                    placeholder="e.g. Compressor model, capacitor uF rating, filter size, or quantity..."
                    className="block w-full rounded-[3px] border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#0C2340] focus:outline-none focus:ring-2 focus:ring-[#0C2340]/15"
                  />
                </div>

                <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={handleReset}
                  >
                    Clear Form
                  </Button>
                  <Button type="submit" variant="primary" size="md">
                    Submit Enquiry
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
