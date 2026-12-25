const variantStyles = {
  primary:
    'bg-[#D95D1E] text-white border border-[#D95D1E] hover:bg-[#B84B14] hover:border-[#B84B14] focus-visible:ring-[#D95D1E]',
  secondary:
    'bg-[#0C2340] text-white border border-[#0C2340] hover:bg-[#163558] hover:border-[#163558] focus-visible:ring-[#0C2340]',
  outline:
    'bg-white text-[#0C2340] border border-[#CBD5E1] hover:bg-[#F1F5F9] hover:border-[#94A3B8] focus-visible:ring-[#0C2340]',
  lightOutline:
    'bg-transparent text-white border border-white/60 hover:bg-white/10 hover:border-white focus-visible:ring-white',
};

const sizeStyles = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  fullWidth = false,
  disabled = false,
  onClick,
  className = '',
  ...props
}) {
  const resolvedVariant = variantStyles[variant] || variantStyles.primary;
  const resolvedSize = sizeStyles[size] || sizeStyles.md;
  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-[3px] font-medium transition-colors duration-150',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        resolvedVariant,
        resolvedSize,
        widthClass,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}
