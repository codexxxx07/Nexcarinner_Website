import { Link } from 'react-router-dom'
import { FiArrowRight, FiArrowUpRight, FiCalendar, FiUsers, FiZap } from 'react-icons/fi'
import Reveal from './Reveal'
import Marquee from './Marquee'
import CountUp from './CountUp'
import SectionHeading from './SectionHeading'
import BlurText from './reactbits/BlurText'
import TypeWriter from './TypeWriter'
import { Button } from './ui/button'
import { useTheme } from '../context/ThemeContext'
import {
  stats,
  communities,
  communityPartners,
  groups,
  announcements,
  skills,
  heroPillars,
  heroPhrases,
} from '../data/homeData'

const space = {
  home: {
    hero: 'px-6 pb-20 pt-12 lg:px-8 lg:pb-28 lg:pt-20',
    heroTitle: 'mt-4',
    heroDesc: 'mt-1',
    heroChips: 'mt-4',
    heroButtons: 'mt-6',
    heroAvatars: 'mt-8',
    heroMobile: 'mt-6',
    statsSec: 'py-16 sm:py-20',
    statsLabel: 'mt-1.5',
    communitySec: 'py-16 sm:py-20',
    communityTitle: 'mt-5',
    communityDesc: 'mt-2.5',
    communityGroups: 'mt-4',
    communityFooterPt: 'pt-4',
    communityFooterMt: 'mt-5',
    skillsSec: 'py-6',
    skillsLabel: 'mb-4',
    spotlightSec: 'py-16 sm:py-20',
    spotlightCard: 'p-6 sm:p-10',
    spotlightGap: 'gap-8',
    spotlightTitle: 'mt-5',
    spotlightDesc: 'mt-3',
    spotlightBtn: 'mt-6',
    sideCard: 'p-6',
    sideTitle: 'mt-4',
  },
  dashboard: {
    hero: 'px-6 pb-32 pt-20 lg:px-8 lg:pb-40 lg:pt-32',
    heroTitle: 'mt-8',
    heroDesc: 'mt-8',
    heroChips: 'mt-8',
    heroButtons: 'mt-12',
    heroAvatars: 'mt-14',
    heroMobile: 'mt-10',
    statsSec: 'py-20 sm:py-24',
    statsLabel: 'mt-2',
    communitySec: 'py-20 sm:py-24',
    communityTitle: 'mt-6',
    communityDesc: 'mt-3',
    communityGroups: 'mt-5',
    communityFooterPt: 'pt-5',
    communityFooterMt: 'mt-6',
    skillsSec: 'py-8',
    skillsLabel: 'mb-6',
    spotlightSec: 'py-20 sm:py-24',
    spotlightCard: 'p-8 sm:p-12',
    spotlightGap: 'gap-10',
    spotlightTitle: 'mt-6',
    spotlightDesc: 'mt-4',
    spotlightBtn: 'mt-8',
    sideCard: 'p-8',
    sideTitle: 'mt-5',
  },
}

export const LandingHero = ({ variant = 'home' }) => {
  const { dark } = useTheme()
  const s = space[variant]
  return (
    <section className="relative overflow-hidden">
      <div className={`mx-auto max-w-7xl ${s.hero}`}>
        <div className="mx-auto max-w-4xl lg:max-w-5xl">
          <Reveal>
            <span className="chip">
              <span className="presence-dot" />
              Season 2026 — now onboarding
            </span>
          </Reveal>

          <h1
            className={`${s.heroTitle} font-display text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl transition-colors duration-300 ${
              dark ? 'text-white' : 'text-ink-50'
            }`}
          >
            <BlurText
              as="span"
              delay={70}
              text="Build a better future for students"
            />
            {' '}
            <TypeWriter
              phrases={heroPhrases}
              className="text-gradient-animate"
              startDelay={420}
            />
          </h1>

          <Reveal delay={220}>
            <p
              className={`${s.heroDesc} max-w-3xl text-xl leading-relaxed transition-colors duration-300 ${
                dark ? 'text-gray-400' : 'text-ink-400'
              }`}
            >
              A community of students, developers, and innovators learning,
              shipping, and finding real opportunities — together.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className={`${s.heroChips} flex flex-wrap gap-2`}>
              {heroPillars.map((pillar) => (
                <span key={pillar.label} className="skill-chip skill-chip-sm">
                  <pillar.icon
                    className={`h-3.5 w-3.5 ${dark ? 'text-gray-400' : 'text-brand-600'}`}
                  />
                  <span>{pillar.label}</span>
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={380}>
            <div className={`${s.heroButtons} flex flex-wrap items-center gap-4`}>
              <Button asChild size="lg">
                <Link to="/contact">
                  Join the Community
                  <FiArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/about" className={dark ? 'text-gray-300' : 'text-ink-300'}>
                  Explore Nexcarinner
                  <FiArrowUpRight className={`h-4 w-4 ${dark ? 'text-gray-400' : 'text-ink-400'}`} />
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={460}>
            <div className={`${s.heroAvatars} hidden items-center gap-8 md:flex`}>
              <div className="flex -space-x-3">
                {['from-brand-500 to-flare-pink', 'from-flare-cyan to-brand-500', 'from-flare-pink to-brand-500', 'from-brand-500 to-flare-cyan'].map(
                  (g, i) => (
                    <span
                      key={i}
                      className={`flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br ${g} font-display text-xs font-bold text-white shadow-[0_4px_10px_-2px_rgba(34,29,58,0.3),inset_0_1px_0_rgba(255,255,255,0.4)] ${
                        dark ? 'ring-4 ring-[#1a1a1a]' : 'ring-4 ring-white'
                      }`}
                    >
                      {['A', 'M', 'K', 'S'][i]}
                    </span>
                  ),
                )}
              </div>
              <div className="text-sm">
                <p
                  className={`font-semibold transition-colors duration-300 ${
                    dark ? 'text-gray-200' : 'text-ink-50'
                  }`}
                >
                  4500+ members
                </p>
                <p className={`transition-colors duration-300 ${dark ? 'text-gray-400' : 'text-ink-400'}`}>
                  learning together every week
                </p>
              </div>
            </div>
          </Reveal>

          {/* Mobile-only stats */}
          <div className={`${s.heroMobile} flex flex-col gap-3 md:hidden`}>
            <Reveal variant="up" delay={200}>
              <div className="glass card-lift rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-flare-pink to-brand-500 text-white shadow-[0_8px_18px_-8px_rgba(124,58,237,0.6),inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(0,0,0,0.1)]">
                    <FiZap className="h-4 w-4" />
                  </span>
                  <div>
                    <p className={`text-xs font-semibold ${dark ? 'text-gray-200' : 'text-ink-50'}`}>
                      Annual Hackathon
                    </p>
                    <p className={`text-xs ${dark ? 'text-gray-400' : 'text-ink-400'}`}>
                      Feb 20 · Registrations open
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal variant="up" delay={300}>
              <div className="glass card-lift rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {['from-brand-500 to-flare-pink', 'from-flare-cyan to-brand-500'].map((g, i) => (
                      <span
                        key={i}
                        className={`flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br ${g} font-display text-[8px] font-bold text-white ring-2 ${
                          dark ? 'ring-[#242424]' : 'ring-white'
                        }`}
                      >
                        {['A', 'M'][i]}
                      </span>
                    ))}
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${dark ? 'text-gray-200' : 'text-ink-50'}`}>
                      4500+ members
                    </p>
                    <p className={`flex items-center gap-1.5 text-xs ${dark ? 'text-gray-400' : 'text-ink-400'}`}>
                      <span className="presence-dot" />
                      120+ active now
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export const LandingAnnouncements = () => {
  const { dark } = useTheme()
  const row = (
    <div className="flex items-center">
      {announcements.map((item) => (
        <span key={item.text} className="flex items-center">
          <span
            className={`flex items-center gap-2.5 px-7 text-sm font-medium transition-colors duration-300 ${
              dark ? 'text-gray-400' : 'text-ink-500'
            }`}
          >
            <item.icon className={`h-3.5 w-3.5 ${dark ? 'text-gray-400' : 'text-brand-600'}`} />
            {item.text}
          </span>
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              dark ? 'bg-white/15' : 'bg-ink-300'
            }`}
          />
        </span>
      ))}
    </div>
  )

  return (
    <section
      className={`relative overflow-hidden border-y py-4 transition-colors duration-300 ${
        dark
          ? 'border-white/8 bg-white/3'
          : 'border-ink-800/70 bg-white/60'
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r ${
          dark ? 'from-[#0f0f0f]' : 'from-ink-950'
        } to-transparent`}
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l ${
          dark ? 'from-[#0f0f0f]' : 'from-ink-950'
        } to-transparent`}
      />
      <Marquee duration={48}>
        {row}
      </Marquee>
    </section>
  )
}

export const LandingStats = ({ variant = 'home' }) => {
  const { dark } = useTheme()
  const s = space[variant]
  return (
  <section className={`mx-auto max-w-7xl px-6 ${s.statsSec} lg:px-8`}>
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 80}>
          <div className="glass card-lift group relative overflow-hidden rounded-2xl p-6 text-center sm:p-8">
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent ${
                dark ? 'via-white/12' : 'via-brand-500/40'
              } to-transparent`}
            />
            <CountUp
              end={stat.end}
              suffix={stat.suffix}
              className={`stat-number font-display text-4xl font-bold sm:text-5xl transition-colors duration-300 ${
                dark ? 'text-white' : 'text-ink-50'
              }`}
            />
            <p
              className={`${s.statsLabel} text-sm transition-colors duration-300 ${
                dark ? 'text-gray-400' : 'text-ink-400'
              }`}
            >
              {stat.label}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
  )
}

export const LandingCommunities = ({ variant = 'home' }) => {
  const { dark } = useTheme()
  const s = space[variant]
  const card = (community) => (
    <div className="glass card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1">
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent ${dark ? 'via-white/12' : 'via-brand-500/40'} to-transparent`} />

      <div className="flex items-start justify-between gap-4">
        <span
          className={`inline-flex h-13 w-13 items-center justify-center rounded-xl bg-linear-to-br ${community.accent} text-white shadow-[0_8px_18px_-8px_rgba(124,58,237,0.6),inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(0,0,0,0.1)]`}
        >
          <community.icon className="h-5.5 w-5.5" />
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors duration-200 ${
            dark
              ? 'border-white/10 bg-white/5 text-gray-400'
              : 'border-ink-300/60 bg-white/70 text-ink-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(34,29,58,0.05)]'
          }`}
        >
          <FiUsers className={`h-3 w-3 ${dark ? 'text-gray-400' : 'text-brand-600'}`} />
          {community.members} members
        </span>
      </div>

      <h3
        className={`${s.communityTitle} font-display text-xl font-bold transition-colors duration-300 ${
          dark ? 'text-white' : 'text-ink-50'
        }`}
      >
        {community.title}
      </h3>
      <p
        className={`${s.communityDesc} text-sm leading-relaxed transition-colors duration-300 ${
          dark ? 'text-gray-400' : 'text-ink-400'
        }`}
      >
        {community.description}
      </p>

      <div className={`${s.communityGroups} flex flex-wrap gap-1.5`}>
        {community.groups.slice(0, 3).map((group) => (
          <span key={group} className="skill-chip skill-chip-sm">
            <span>{group}</span>
          </span>
        ))}
        {community.groups.length > 3 && (
          <span className="skill-chip skill-chip-sm">
            <span>+{community.groups.length - 3} more</span>
          </span>
        )}
      </div>

      <div
        className={`mt-auto flex items-center justify-between border-t transition-colors duration-300 ${s.communityFooterPt} ${
          dark ? `border-white/8 ${s.communityFooterMt}` : `border-ink-800/70 ${s.communityFooterMt}`
        }`}
      >
        <span
          className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200 ${
            dark
              ? 'text-gray-300 group-hover:text-white'
              : 'text-ink-50 group-hover:text-brand-700'
          }`}
        >
          Join the group
        </span>
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
            dark
              ? 'border-white/10 bg-white/5 text-gray-400 group-hover:border-white/20 group-hover:text-white group-hover:translate-x-0.5'
              : 'border-ink-300/70 bg-white/80 text-ink-500 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_1px_3px_rgba(34,29,58,0.08)] group-hover:border-brand-600/50 group-hover:text-brand-700 group-hover:translate-x-0.5'
          }`}
        >
          <FiArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </div>
  )

  return (
  <section className={`mx-auto max-w-7xl px-6 ${s.communitySec} lg:px-8`}>
    <SectionHeading
      eyebrow="Our Communities"
      title={
        <>
          Pick your lane.
          <br />
          <span className="text-gradient">Find your people.</span>
        </>
      }
      description="Specialized groups focused on the technologies and ideas shaping tomorrow."
    />

    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {communities.slice(0, 3).map((community, index) => (
        <Reveal key={community.title} delay={index * 80}>
          <a
            href={community.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block h-full"
          >
            {card(community)}
          </a>
        </Reveal>
      ))}
    </div>

    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
      {communities.slice(3).map((community, index) => (
        <Reveal key={community.title} delay={(index + 3) * 80} className={index === 0 ? 'lg:col-span-2 lg:col-start-2' : 'lg:col-span-2'}>
          <a
            href={community.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block h-full"
          >
            {card(community)}
          </a>
        </Reveal>
      ))}
    </div>
  </section>
  )
}

export const LandingSkillsMarquee = ({ variant = 'home' }) => {
  const { dark } = useTheme()
  const s = space[variant]
  const row = (
    <div className="flex items-center">
      {skills.map((skill) => (
        <span key={skill.label} className="flex items-center">
          <span className="skill-chip px-6 py-2.5 text-sm">
            <skill.icon className={`h-4 w-4 ${dark ? 'text-gray-400' : 'text-brand-600'}`} />
            {skill.label}
          </span>
          <span
            className={`mx-6 h-1.5 w-1.5 shrink-0 rotate-45 rounded-xs ${
              dark ? 'bg-white/15' : 'bg-ink-300'
            }`}
          />
        </span>
      ))}
    </div>
  )

  return (
    <section className={s.skillsSec}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p
            className={`${s.skillsLabel} text-center text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
              dark ? 'text-gray-400' : 'text-ink-400'
            }`}
          >
            Wherever you are in tech — there's a seat for you
          </p>
        </Reveal>
        <Marquee reverse duration={42}>
          {row}
        </Marquee>
      </div>
    </section>
  )
}

export const LandingCommunityPartners = () => {
  const { dark } = useTheme()

  /*
   * A small set of partner logos means one pass of the set could be narrower
   * than the viewport and the marquee would show empty gaps. Repeat the set
   * three times inside each half of the Marquee track so the -50% translation
   * always lands on identical content. This mirrors the loop behavior of the
   * other marquees without changing the shared Marquee component.
   */
  const partnerSet = (setIndex) => (
    <div
      key={setIndex}
      className="flex items-start"
      aria-hidden={setIndex > 0 ? 'true' : undefined}
    >
      {communityPartners.map((partner) => (
        <div
          key={`${setIndex}-${partner.name}`}
          className="mx-3 flex w-40 shrink-0 flex-col items-center sm:mx-4 sm:w-48 lg:mx-5 lg:w-56"
        >
          <div
            className={`flex h-20 w-full items-center justify-center rounded-2xl border p-3 transition-colors duration-300 sm:h-24 sm:p-4 lg:h-28 ${
              dark
                ? 'border-white/8 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                : 'border-ink-800/70 bg-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_3px_rgba(34,29,58,0.06)]'
            }`}
          >
            <img
              src={partner.logo}
              alt={setIndex === 0 ? `${partner.name} logo` : ''}
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-lg object-contain"
            />
          </div>
          <span
            className={`mt-3 w-full text-balance break-words px-1 text-center text-xs font-medium leading-snug tracking-wide transition-colors duration-300 sm:text-sm ${
              dark ? 'text-gray-200' : 'text-ink-100'
            }`}
          >
            {partner.name}
          </span>
        </div>
      ))}
    </div>
  )

  const row = (
    <div className="flex items-start">
      {[0, 1, 2].map((setIndex) => partnerSet(setIndex))}
    </div>
  )

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Our Ecosystem"
        title={
          <>
            Community <span className="text-gradient">Partners</span>
          </>
        }
      />

      <div className="relative overflow-hidden">
        <div
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r sm:w-24 ${
            dark ? 'from-[#0f0f0f]' : 'from-ink-950'
          } to-transparent`}
        />
        <div
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l sm:w-24 ${
            dark ? 'from-[#0f0f0f]' : 'from-ink-950'
          } to-transparent`}
        />
        <Marquee duration={40}>{row}</Marquee>
      </div>
    </section>
  )
}

export const LandingSpotlight = ({ variant = 'home' }) => {
  const { dark } = useTheme()
  const s = space[variant]
  return (
  <section className={`mx-auto max-w-7xl px-6 ${s.spotlightSec} lg:px-8`}>
    <SectionHeading
      eyebrow="This season"
      title={
        <>
          One big event,
          <span className="text-gradient"> endless energy.</span>
        </>
      }
    />

    <div className="grid gap-6 lg:grid-cols-3">
      {/* Large spotlight */}
      <Reveal variant="zoom" className="lg:col-span-2">
        <div
          className={`glass card-lift relative h-full overflow-hidden rounded-2xl ${s.spotlightCard}`}
          style={
            dark
              ? undefined
              : {
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(248,247,252,0.95) 60%, rgba(253,246,255,0.96) 100%)',
                }
          }
        >

          <div className={`relative flex h-full flex-col justify-between ${s.spotlightGap} sm:flex-row sm:items-end`}>
            <div className="max-w-md">
              <span className="chip">Hackathon · Feb 20, 2026</span>
              <h3
                className={`${s.spotlightTitle} font-display text-3xl font-bold sm:text-4xl transition-colors duration-300 ${
                  dark ? 'text-white' : 'text-ink-50'
                }`}
              >
                Annual Nexcarinner Hackathon
              </h3>
              <p
                className={`${s.spotlightDesc} leading-relaxed transition-colors duration-300 ${
                  dark ? 'text-gray-400' : 'text-ink-400'
                }`}
              >
                48 hours. Real problems. Prizes for the bold. Bring your team —
                or find one at the door.
              </p>
              <Button asChild variant="soft" className={`${s.spotlightBtn}`}>
                <Link to="/events">
                  Register now
                  <FiArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Hours', value: '48' },
                { label: 'Teams', value: '40+' },
                { label: 'Prizes', value: '$5k' },
                { label: 'Mentors', value: '25+' },
              ].map((chip) => (
                <div
                  key={chip.label}
                  className="glass-strong rounded-xl px-5 py-4 text-center"
                >
                  <p
                    className={`font-display text-2xl font-bold transition-colors duration-300 ${
                      dark ? 'text-white' : 'text-ink-50'
                    }`}
                  >
                    {chip.value}
                  </p>
                  <p
                    className={`mt-1 text-xs uppercase tracking-widest transition-colors duration-300 ${
                      dark ? 'text-gray-400' : 'text-ink-400'
                    }`}
                  >
                    {chip.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Side cards */}
      <div className="flex flex-col gap-6">
        <Reveal variant="left" delay={150}>
          <div className={`glass card-lift group h-full rounded-2xl ${s.sideCard}`}>
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors duration-300 ${
                dark
                  ? 'bg-white/8 text-gray-300'
                  : 'bg-cyan-100/80 text-cyan-700'
              }`}
            >
              <FiUsers className="h-5 w-5" />
            </span>
            <h4
              className={`${s.sideTitle} font-display text-lg font-bold transition-colors duration-300 ${
                dark ? 'text-white' : 'text-ink-50'
              }`}
            >
              Mentorship circles
            </h4>
            <p
              className={`mt-2 text-sm leading-relaxed transition-colors duration-300 ${
                dark ? 'text-gray-400' : 'text-ink-400'
              }`}
            >
              Weekly 1:1s with engineers from top companies. Growth, guided.
            </p>
          </div>
        </Reveal>
        <Reveal variant="left" delay={250}>
          <div className={`glass card-lift group h-full rounded-2xl ${s.sideCard}`}>
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors duration-300 ${
                dark
                  ? 'bg-white/8 text-gray-300'
                  : 'bg-pink-100/80 text-pink-600'
              }`}
            >
              <FiCalendar className="h-5 w-5" />
            </span>
            <h4
              className={`${s.sideTitle} font-display text-lg font-bold transition-colors duration-300 ${
                dark ? 'text-white' : 'text-ink-50'
              }`}
            >
              Monthly demo day
            </h4>
            <p
              className={`mt-2 text-sm leading-relaxed transition-colors duration-300 ${
                dark ? 'text-gray-400' : 'text-ink-400'
              }`}
            >
              Ship a side project, show the room, collect feedback — and maybe
              a co-founder.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
  )
}

export const LandingGroups = () => {
  const { dark } = useTheme()
  return (
  <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8">
    <SectionHeading
      eyebrow="Active Groups"
      title={
        <>
          Small teams.
          <span className="text-gradient"> Big momentum.</span>
        </>
      }
      description="Focused study groups and collaborative teams working on real projects — join one that fits."
    />

    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {groups.map((group, index) => (
        <Reveal key={group.category} delay={index * 80}>
          <div className="glass card-lift group h-full rounded-2xl p-7">
            <span className="chip">{group.category}</span>
            <ul className="mt-5 space-y-3">
              {group.items.map((item) => (
                <li
                  key={item}
                  className={`flex items-center gap-3 text-sm transition-colors duration-200 ${
                    dark
                      ? 'text-gray-400 group-hover:text-gray-300'
                      : 'text-ink-400 group-hover:text-ink-50'
                  }`}
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-linear-to-r from-brand-600 to-flare-pink" />
                  {item}
                </li>
              ))}
            </ul>
            <div
              className={`mt-6 h-px w-full bg-linear-to-r ${
                dark ? 'from-white/10' : 'from-brand-500/40'
              } to-transparent`}
            />
          </div>
        </Reveal>
      ))}
    </div>
  </section>
  )
}