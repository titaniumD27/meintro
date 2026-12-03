'use client';

import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DetailList, Paragraphs } from '@/components/section-heading';
import { SectionHeading } from '@/components/section-heading';
import { getAge, navigation, personal, sectionCopy } from '@/data/content';

function SectionMarker({ label }: { label: string }) {
  return <span className="eyebrow text-burgundy">{label}</span>;
}

function GhostArrow() {
  return <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />;
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const age = getAge(personal.dateOfBirth);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="fixed left-0 top-0 z-50 h-[3px] bg-burgundy transition-[width] duration-150" style={{ width: `${progress}%` }} aria-hidden="true" />

      <header className="sticky top-0 z-40 border-b border-border/80 bg-ivory/90 backdrop-blur-md">
        <div className="section-shell flex min-h-[4.5rem] items-center justify-between">
          <a href="#introduction" onClick={closeMenu} className="group flex items-center gap-3" aria-label="Back to introduction">
            <span className="grid h-8 w-8 place-items-center border border-burgundy/50 text-burgundy"><span className="serif text-lg">A</span></span>
            <span className="hidden text-xs font-bold uppercase tracking-[0.19em] text-charcoal sm:block">A. A. Rhythm</span>
          </a>
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
            {navigation.map(([id, label]) => <a className="text-[0.68rem] font-bold uppercase tracking-[0.13em] text-muted transition-colors hover:text-burgundy" href={`#${id}`} key={id}>{label}</a>)}
          </nav>
          <button type="button" className="grid h-11 w-11 place-items-center text-charcoal lg:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-border/80 bg-ivory px-5 pb-5 pt-3 lg:hidden" aria-label="Mobile navigation">
            {navigation.map(([id, label]) => <a className="flex items-center justify-between border-b border-border/70 py-4 text-sm font-bold uppercase tracking-[0.12em] text-charcoal" href={`#${id}`} onClick={closeMenu} key={id}>{label}<ArrowDownRight size={16} className="text-burgundy" /></a>)}
          </nav>
        )}
      </header>

      <section id="introduction" className="relative overflow-hidden border-b border-border/80">
        <div className="section-shell grid min-h-[calc(100vh-4.5rem)] items-center gap-12 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-24 lg:gap-20">
          <div className="relative z-10 reveal">
            <p className="eyebrow mb-8 text-burgundy">{personal.hero.eyebrow}</p>
            <p className="mb-5 text-sm font-medium text-muted">{personal.hero.aside}</p>
            <h1 className="serif max-w-4xl text-[clamp(4.25rem,12vw,10rem)] leading-[0.78] tracking-[-0.07em] text-charcoal">Ahmed <span className="text-burgundy">Alvi</span> Rhythm</h1>
            <p className="mt-9 max-w-sm text-base leading-7 text-muted md:text-lg">{personal.hero.supporting}</p>
            <a className="mt-12 inline-flex items-center gap-3 border-b border-burgundy pb-2 text-xs font-bold uppercase tracking-[0.16em] text-charcoal transition-colors hover:text-burgundy" href="#hello">{personal.hero.continueLabel} <ArrowDownRight size={16} strokeWidth={1.5} /></a>
          </div>
          <div className="relative mx-auto w-full max-w-[29rem] reveal reveal-delay-2">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r border-t border-burgundy/60 md:-right-8 md:-top-8" aria-hidden="true" />
            <div className="absolute -bottom-4 -left-4 h-28 w-28 border-b border-l border-burgundy/60 md:-bottom-8 md:-left-8" aria-hidden="true" />
            <div className="relative overflow-hidden bg-beige shadow-editorial">
              <Image src="/images/hero3.jpeg" alt="Hero portrait placeholder — replace with Ahmed's personal photograph" width={900} height={1125} priority className="h-auto w-full object-cover" sizes="(max-width: 768px) 88vw, 42vw" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between bg-gradient-to-t from-charcoal/35 to-transparent p-5 pt-20 text-ivory">
                <span className="eyebrow">{personal.hero.portraitLabel}</span>
                <span className="font-mono text-xs">{personal.hero.location}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="section-shell flex items-center gap-4 pb-8 text-muted"><span className="h-8 w-px bg-burgundy" aria-hidden="true" /><span className="text-[0.65rem] font-bold uppercase tracking-[0.18em]">{personal.hero.scrollLabel}</span></div>
      </section>

      <section id="hello" className="section-pad overflow-hidden">
        <div className="section-shell">
          <SectionHeading number="02" eyebrow="A short note" title={personal.intro.heading} intro={personal.intro.paragraphs[0]} />
          <div className="mt-16 grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-start md:gap-20 lg:mt-24">
            <div className="reveal">
              <div className="relative max-w-sm">
                <div className="absolute -bottom-4 -right-4 h-28 w-28 bg-beige/60" aria-hidden="true" />
                <Image src="/images/hero1.jpeg" alt="Profile portrait placeholder — replace with Ahmed's second personal photograph" width={900} height={1125} className="relative h-auto w-full object-cover" sizes="(max-width: 768px) 88vw, 32vw" />
                <p className="mt-4 text-xs leading-5 text-muted">{personal.intro.portraitNote}</p>
              </div>
            </div>
            <div className="reveal reveal-delay-1">
              <p className="max-w-2xl text-lg leading-8 text-charcoal/80 md:text-2xl md:leading-10">{personal.intro.paragraphs[1]}</p>
              <div className="mt-12 border-l-2 border-burgundy pl-5 md:mt-16 md:pl-8">
                <p className="serif text-2xl leading-tight text-charcoal md:text-4xl">{personal.intro.brief}</p>
              </div>
              <div className="mt-14 md:mt-20">
                <p className="eyebrow mb-5 text-burgundy">{personal.intro.profileLabel} · Age {age}</p>
                <DetailList items={personal.profile} />
                <p className="mt-5 text-xs leading-5 text-muted">{personal.intro.ageNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="section-pad border-y border-border/80 bg-[#eee9e0]">
        <div className="section-shell">
          <SectionHeading number="03" eyebrow={sectionCopy.education.eyebrow} title={sectionCopy.education.title} intro={personal.education.intro} />
          <div className="mt-16 md:mt-24">
            {personal.education.records.map((record, index) => (
              <article className="grid gap-5 border-t border-border py-8 md:grid-cols-[7rem_1fr_1fr] md:gap-10 md:py-10" key={record.title}>
                <div className="flex items-start gap-3 text-burgundy"><span className="font-mono text-xs">{record.label}</span><span className="mt-2 h-px w-8 bg-burgundy/50" aria-hidden="true" /></div>
                <div>
                  <h3 className="serif text-2xl leading-tight md:text-4xl">{record.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{record.institution}</p>
                </div>
                <DetailList items={record.details} />
              </article>
            ))}
          </div>
          <p className="reading-width mt-10 border-l-2 border-burgundy pl-5 text-base leading-8 text-muted md:ml-[7rem]">{personal.education.closing}</p>
        </div>
      </section>

      <section id="journey" className="section-pad">
        <div className="section-shell">
          <SectionHeading number="04" eyebrow={sectionCopy.professional.eyebrow} title={sectionCopy.professional.title} intro={personal.professional.opening} />
          <div className="mt-16 md:mt-24">
            <div className="mb-10 flex items-center gap-4"><SectionMarker label={sectionCopy.professional.currentLabel} /><div className="h-px flex-1 bg-border" /></div>
            <div className="grid gap-5 md:grid-cols-2">
              {personal.professional.current.map((role, index) => (
                <article className="border border-burgundy/30 bg-[#eee9e0] p-7 md:p-10" key={role.name}>
                  <div className="flex items-start justify-between gap-4"><span className="font-mono text-xs text-burgundy">0{index + 1}</span><GhostArrow /></div>
                  <div className="mt-8 flex h-16 w-40 items-center justify-center border border-border/80 bg-ivory px-4"><Image src={role.logo} alt={`${role.name} logo placeholder — replace with the company logo`} width={160} height={64} className="max-h-12 w-auto object-contain" /></div>
                  <h3 className="serif mt-12 text-4xl leading-none md:text-5xl">{role.name}</h3>
                  <p className="mt-4 text-sm font-bold uppercase tracking-[0.1em] text-burgundy">{role.position}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.12em] text-muted">{role.industry}</p>
                  <p className="mt-8 whitespace-pre-line text-sm leading-7 text-muted">{role.description}</p>
                  <a href={role.website} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 border-b border-burgundy pb-2 text-xs font-bold uppercase tracking-[0.14em] text-charcoal transition-colors hover:text-burgundy">{role.websiteLabel} <ArrowUpRight size={15} strokeWidth={1.5} /></a>
                </article>
              ))}
            </div>
            <div className="mb-10 mt-20 flex items-center gap-4"><SectionMarker label={sectionCopy.professional.previousLabel} /><div className="h-px flex-1 bg-border" /></div>
            <div className="border-l border-burgundy/50 pl-6 md:ml-7 md:pl-12">
              {personal.professional.previous.map((role, index) => (
                <article className="relative pb-12 last:pb-0" key={role.name}>
                  <span className="absolute -left-[1.72rem] top-1 h-2.5 w-2.5 rounded-full border-2 border-ivory bg-burgundy md:-left-[3.26rem]" aria-hidden="true" />
                  <div className="grid gap-8 md:grid-cols-[0.65fr_1.35fr] md:gap-14">
                    <div><p className="font-mono text-xs text-burgundy">0{index + 1}</p><h3 className="serif mt-3 text-3xl leading-tight">{role.name}</h3></div>
                    <div><DetailList items={role.meta} /><p className="mt-6 whitespace-pre-line text-sm leading-7 text-muted">{role.description}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="outlook" className="section-pad bg-charcoal text-ivory">
        <div className="section-shell">
          <SectionHeading number="05" eyebrow={sectionCopy.outlook.eyebrow} title={sectionCopy.outlook.title} light />
          <div className="mt-14 grid gap-12 md:ml-[calc(7rem+2.5rem)] md:grid-cols-[0.75fr_1.25fr] md:gap-16 md:mt-24">
            <div className="hidden md:block"><span className="serif text-[8rem] leading-none text-burgundy/70">“</span><p className="eyebrow mt-4 text-beige">{sectionCopy.outlook.sideLabel}</p></div>
            <div className="text-base leading-8 text-ivory/75 md:text-lg md:leading-9"><Paragraphs paragraphs={personal.outlook.paragraphs} /></div>
          </div>
        </div>
      </section>

      <section id="family" className="section-pad">
        <div className="section-shell">
          <SectionHeading number="06" eyebrow={sectionCopy.family.eyebrow} title={sectionCopy.family.title} intro={sectionCopy.family.intro} />
          <div className="mt-16 grid gap-5 md:mt-24 md:grid-cols-2">
            <article className="border-t-2 border-burgundy pt-6"><p className="eyebrow text-burgundy">{sectionCopy.family.motherLabel}</p><h3 className="serif mt-6 text-4xl">{personal.family.mother[0][1]}</h3><DetailList items={personal.family.mother.slice(1)} /></article>
            <article className="border-t-2 border-burgundy pt-6"><p className="eyebrow text-burgundy">{sectionCopy.family.siblingLabel}</p><h3 className="serif mt-6 text-4xl">{personal.family.sibling[0][1]}</h3><DetailList items={personal.family.sibling.slice(1)} /><p className="mt-6 text-sm leading-7 text-muted">{personal.family.siblingNote}</p></article>
          </div>
          <div className="mt-20 border-t border-border pt-8 md:mt-28"><div className="flex items-center gap-4"><SectionMarker label={sectionCopy.family.guardiansLabel} /><div className="h-px flex-1 bg-border" /></div>
            <div className="mt-8 grid gap-x-12 md:grid-cols-3">
              {personal.family.guardians.map((guardian, index) => <article className="border-b border-border py-7 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-r-0" key={guardian.name}><p className="font-mono text-xs text-burgundy">0{index + 1}</p><h3 className="serif mt-4 text-3xl">{guardian.name}</h3><div className="mt-5"><DetailList items={guardian.details} /></div></article>)}
            </div>
          </div>
          <div className="mt-20 border border-border bg-[#eee9e0] p-7 md:mt-28 md:p-10"><p className="eyebrow text-muted">{sectionCopy.family.fatherLabel}</p><p className="reading-width mt-6 whitespace-pre-line text-base leading-8 text-muted">{personal.family.fatherIntro}</p><div className="mt-8 max-w-3xl"><DetailList items={personal.family.father} /></div></div>
        </div>
      </section>

      <section id="values" className="section-pad border-y border-border/80 bg-[#eee9e0]">
        <div className="section-shell">
          <SectionHeading number="07" eyebrow={sectionCopy.values.eyebrow} title={sectionCopy.values.title} intro={sectionCopy.values.intro} />
          <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
            <blockquote className="border-l-2 border-burgundy pl-6 md:pl-10"><p className="serif text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.035em]">“{personal.values.quote}”</p><footer className="eyebrow mt-8 text-burgundy">{sectionCopy.values.quoteLabel}</footer></blockquote>
            <div className="text-base leading-8 text-muted md:text-lg md:leading-9"><Paragraphs paragraphs={personal.values.paragraphs.slice(0, 3)} /><p className="my-8 border-y border-border py-8 text-charcoal">{personal.values.paragraphs[3]}</p><p>{personal.values.paragraphs[4]}</p></div>
          </div>
        </div>
      </section>

      <section id="personal-life" className="section-pad">
        <div className="section-shell">
          <SectionHeading number="08" eyebrow={sectionCopy.interests.eyebrow} title={sectionCopy.interests.title} intro={personal.interests.intro} />
          <div className="mt-16 grid gap-5 md:mt-24 md:grid-cols-2">
            <article className="relative overflow-hidden border border-border p-7 md:p-10"><span className="absolute right-8 top-7 serif text-7xl text-beige/70">01</span><p className="eyebrow text-burgundy">{sectionCopy.interests.cookingLabel}</p><h3 className="serif mt-16 text-4xl">{sectionCopy.interests.cookingTitle}</h3><p className="mt-8 whitespace-pre-line text-base leading-8 text-muted">{personal.interests.cooking}</p></article>
            <article className="relative overflow-hidden border border-border bg-[#eee9e0] p-7 md:p-10"><span className="absolute right-8 top-7 serif text-7xl text-burgundy/20">02</span><p className="eyebrow text-burgundy">{sectionCopy.interests.animalsLabel}</p><h3 className="serif mt-16 text-4xl">{sectionCopy.interests.animalsTitle}</h3><p className="mt-8 whitespace-pre-line text-base leading-8 text-muted">{personal.interests.animals}</p></article>
          </div>
        </div>
      </section>

      <section id="partnership" className="section-pad bg-[#e9e2d8]">
        <div className="section-shell">
          <SectionHeading number="09" eyebrow={sectionCopy.partnership.eyebrow} title={sectionCopy.partnership.title} />
          <div className="reading-width mx-auto mt-14 text-base leading-8 text-muted md:mt-24 md:text-lg md:leading-9"><Paragraphs paragraphs={personal.partnership.paragraphs} /></div>
          <div className="mt-14 flex justify-end"><span className="eyebrow flex items-center gap-3 text-burgundy"><span className="h-px w-12 bg-burgundy/50" /> {sectionCopy.partnership.sideLabel}</span></div>
        </div>
      </section>

      <section id="future" className="section-pad">
        <div className="section-shell">
          <SectionHeading number="10" eyebrow={sectionCopy.future.eyebrow} title={sectionCopy.future.title} />
          <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-[0.6fr_1.4fr] md:gap-20"><div className="border-t border-burgundy pt-5"><p className="eyebrow text-burgundy">{sectionCopy.future.sideLabel}</p><p className="serif mt-5 text-3xl leading-tight">{sectionCopy.future.sideText}</p></div><div className="text-base leading-8 text-muted md:text-lg md:leading-9"><Paragraphs paragraphs={personal.future.paragraphs} /></div></div>
        </div>
      </section>

      <section id="closing" className="relative overflow-hidden bg-charcoal section-pad text-ivory">
        <div className="absolute right-0 top-0 h-56 w-56 border-b border-l border-burgundy/60" aria-hidden="true" />
        <div className="section-shell relative">
          <SectionHeading number="11" eyebrow={sectionCopy.closing.eyebrow} title={sectionCopy.closing.title} intro={personal.closing.paragraphs[0]} light />
          <div className="reading-width mt-14 text-base leading-8 text-ivory/70 md:ml-[calc(7rem+2.5rem)] md:mt-24 md:text-lg md:leading-9"><Paragraphs paragraphs={personal.closing.paragraphs.slice(1)} /><p className="serif mt-16 text-5xl text-ivory md:text-7xl">{sectionCopy.closing.signature}</p></div>
          <div className="mt-20 flex items-center justify-between border-t border-ivory/15 pt-5 text-xs text-ivory/45"><span>{personal.name}</span><span>01—11</span></div>
        </div>
      </section>

      <footer className="bg-charcoal px-5 pb-10 text-ivory/45"><div className="section-shell flex flex-col gap-3 border-t border-ivory/10 pt-6 text-xs leading-5 sm:flex-row sm:items-center sm:justify-between"><span>Personal introduction · {personal.hero.location}</span><span>{sectionCopy.closing.footer}</span></div></footer>
    </main>
  );
}
