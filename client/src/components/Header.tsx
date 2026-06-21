/**
 * Header — My Money
 * Dark theme, green emerald accent, triangle logo
 * Responsive: mobile-first design
 */

interface HeaderProps {
  onNewTransaction: () => void;
}

export function Header({ onNewTransaction }: HeaderProps) {
  return (
    <header
      style={{ backgroundColor: '#1d1d1d' }}
      className="w-full py-4 sm:py-5 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Triangle icon */}
          <svg width="20" height="20" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-6 sm:h-6">
            <polygon points="11,2 21,20 1,20" fill="#00b37e" />
          </svg>
          <span
            className="text-white font-bold text-base sm:text-lg tracking-wide"
            style={{ fontFamily: 'Roboto, sans-serif' }}
          >
            My Money
          </span>
        </div>

        {/* CTA Button */}
        <button
          onClick={onNewTransaction}
          className="px-4 sm:px-5 py-2 sm:py-2.5 rounded text-xs sm:text-sm font-medium text-white transition-all duration-150 active:scale-95 whitespace-nowrap"
          style={{ backgroundColor: '#00875f' }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#00b37e')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#00875f')}
        >
          Nova transação
        </button>
      </div>
    </header>
  );
}
