const PRIMARY = '#004181'

interface FairPriceLogoProps {
  size?: 'sm' | 'md' | 'lg'
}

export function FairPriceLogo({ size = 'md' }: FairPriceLogoProps) {
  const configs = {
    sm: { name: 'text-[13px]', tagline: 'text-[7px]' },
    md: { name: 'text-[15px]', tagline: 'text-[8px]' },
    lg: { name: 'text-[22px]', tagline: 'text-[10px]' },
  }
  const cfg = configs[size]

  return (
    <div className="flex flex-col items-center leading-none gap-[3px]">
      <div className={`${cfg.name} font-black tracking-tight leading-none`}>
        <span style={{ color: PRIMARY }}>FairPrice</span>
        <span style={{ color: '#CC0000' }}>Group</span>
      </div>
      <span className={`${cfg.tagline} text-base-500 tracking-tight leading-none`}>
        Every Day, Made A Little Better
      </span>
    </div>
  )
}
