import Reveal from './Reveal'
import { useTheme } from '../context/ThemeContext'

const SectionHeading = ({ eyebrow, title, description, align = 'center', className = '' }) => {
  const { dark } = useTheme()
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center'

  return (
    <Reveal className={`flex flex-col ${alignment} mb-10 ${className}`}>
      {eyebrow && <span className="chip mb-3">{eyebrow}</span>}
      <h2
        className={`font-display text-3xl font-semibold leading-[1.12] tracking-tight text-balance transition-colors duration-300 sm:text-4xl lg:text-5xl ${
          dark ? 'text-white' : 'text-ink-50'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed text-pretty transition-colors duration-300 sm:text-lg ${
            dark ? 'text-gray-400' : 'text-ink-400'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}

export default SectionHeading
