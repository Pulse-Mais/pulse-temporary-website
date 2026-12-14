type MeetingItemProps = {
  number: number
  date: string
  title: string
  className?: string
}

// Item do cronograma presencial: número verde + "data • título"
export const MeetingItem = ({ number, date, title, className = '' }: MeetingItemProps) => (
  <div className={`flex items-center gap-[16px] rounded-[20px] bg-[#F4F9FD] px-[20px] lg:px-[24px] ${className}`}>
    <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[#22B455] text-[18px] font-extrabold text-[#0B3B73]">
      {number}
    </span>
    <p className="text-[16px] font-semibold leading-[24px] text-[#0B3B73] lg:text-[18px]">
      {date}
      <span className="mx-[10px]">•</span>
      {title}
    </p>
  </div>
)
