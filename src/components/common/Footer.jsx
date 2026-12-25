import { Link } from 'react-router-dom';

export default function Footer({
  brandName = 'AirVault',
  legalName = 'Advanced Air Parts Pty Ltd',
  tagline = '',
  navItems = [],
  address = '',
  phone = '',
  telHref = '',
  email = '',
  abn = '',
  hours = '',
  dispatch = '',
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-[#D95D1E] bg-[#0C2340] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-10 pb-20 sm:px-6 md:pb-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold tracking-tight text-white">
              {brandName}
            </p>
            {legalName && (
              <p className="mt-0.5 text-xs font-medium text-slate-300">
                {legalName}
              </p>
            )}
            {tagline && (
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-300">
                {tagline}
              </p>
            )}
            {abn && (
              <p className="mt-3 font-mono text-xs font-medium text-white">
                ABN: {abn}
              </p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-300 underline-offset-2 hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">
              Guildford Trade Counter
            </h3>
            <div className="mt-3 space-y-1.5 text-sm text-slate-300">
              {address && <p>{address}</p>}
              {phone && (
                <p>
                  Phone:{' '}
                  {telHref ? (
                    <a
                      href={telHref}
                      className="font-mono font-medium text-white hover:underline"
                    >
                      {phone}
                    </a>
                  ) : (
                    <span className="font-mono">{phone}</span>
                  )}
                </p>
              )}
              {email && (
                <p>
                  <a
                    href={`mailto:${email}`}
                    className="break-all text-white underline-offset-2 hover:underline"
                  >
                    {email}
                  </a>
                </p>
              )}
              {hours && <p className="pt-1 text-xs text-slate-400">{hours}</p>}
              {dispatch && (
                <p className="text-xs text-slate-400">Dispatch: {dispatch}</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-5 text-xs text-slate-400 sm:flex sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {legalName || brandName}. All rights reserved.
          </p>
          <p className="mt-1 sm:mt-0">
            Guildford, NSW 2161{abn ? `  |  ABN ${abn}` : ''}
          </p>
        </div>
      </div>
    </footer>
  );
}
