import { useId } from 'react';

export default function Input({
  label = '',
  name = '',
  id,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error = '',
  required = false,
  disabled = false,
  className = '',
  ...props
}) {
  const generatedId = useId();
  const inputId = id || name || generatedId;
  const errorId = `${inputId}-error`;
  const hasError = Boolean(error);

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1 block text-sm font-medium text-[#111827]"
        >
          {label}
          {required && (
            <span className="ml-0.5 text-[#DC2626]" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-invalid={hasError}
        aria-describedby={hasError ? errorId : undefined}
        className={[
          'block w-full rounded-[3px] border bg-white px-3 py-2 text-sm text-[#111827] placeholder:text-[#6B7280]',
          'transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-0',
          'disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#6B7280]',
          hasError
            ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
            : 'border-[#CBD5E1] focus:border-[#0C2340] focus:ring-[#0C2340]/15',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />

      {hasError && (
        <p id={errorId} role="alert" className="mt-1 text-xs text-[#DC2626]">
          {error}
        </p>
      )}
    </div>
  );
}
