const heroBadge = {
  label: 'Community Impact',
  value: '12k+',
  detail: 'Women building together',
};

function Hero() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] border border-[#212121]/5 bg-gradient-to-br from-[#fbe7ef] via-[#fff7f5] to-[#f5efe9] p-6 shadow-[0_22px_60px_rgba(33,33,33,0.08)] transition-all duration-500 dark:border-white/10 dark:from-[#111827] dark:via-[#1f2937] dark:to-[#0f172a] md:p-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-hero-text">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#212121]/60 dark:text-[#f5efe9]/70">
              Women in tech community
            </p>

            <h1 className="mt-4 max-w-xl text-4xl font-black tracking-[-0.04em] text-[#212121] dark:text-[#f5efe9] sm:text-5xl lg:text-6xl">
              Empowering Women to Code, Build, and Lead.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#212121]/75 dark:text-[#f5efe9]/80 sm:text-lg">
              CodeHer is a growing community for programming, technology, entrepreneurship, and women empowerment in tech — helping women learn, build, lead, and thrive in every stage of their journey.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#connect"
                className="inline-flex items-center justify-center rounded-full bg-[#f97eb9] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-[#f97eb9]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f56cab] hover:shadow-xl hover:shadow-[#f97eb9]/35"
              >
                Join CodeHer
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-full border border-[#212121]/10 bg-white px-6 py-3 text-base font-semibold text-[#212121] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f97eb9]/40 hover:text-[#f97eb9] dark:border-white/10 dark:bg-[#1f2937] dark:text-[#f5efe9] dark:hover:border-[#f97eb9]/60"
              >
                Learn More
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[#212121]/70 dark:text-[#f5efe9]/75">
              <div className="flex items-center gap-2 rounded-full border border-[#212121]/10 bg-white/70 px-3 py-2 backdrop-blur-sm dark:border-white/10 dark:bg-[#111827]/70">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#f97eb9]" />
                12k+ community members
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[#212121]/10 bg-white/70 px-3 py-2 backdrop-blur-sm dark:border-white/10 dark:bg-[#111827]/70">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#ffc3a3]" />
                480 mentors
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center py-4">
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-[#f97eb9]/20 via-[#ffc3a3]/25 to-[#f5efe9]/40 blur-3xl dark:from-[#f97eb9]/20 dark:via-[#ffc3a3]/15 dark:to-[#f5efe9]/10" />

            <div className="animate-hero-image relative z-10 flex h-[300px] w-[300px] items-center justify-center sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]">
              <div className="absolute inset-0 rounded-full border-[10px] border-[#f97eb9]/20 dark:border-[#f97eb9]/20" />
              <div className="absolute inset-6 rounded-full border border-[#ffc3a3]/70 dark:border-[#ffc3a3]/40" />

              <img
                src={`${process.env.PUBLIC_URL}/images/girl.png`}
                alt="CodeHer member portrait"
                className="h-full w-full rounded-full object-cover shadow-[0_22px_60px_rgba(249,126,185,0.28)] ring-8 ring-white/80 dark:ring-[#0f172a]/80"
              />

              <div className="absolute -left-2 bottom-8 rounded-2xl border border-[#212121]/10 bg-white/90 px-4 py-3 shadow-lg shadow-[#212121]/5 backdrop-blur-sm dark:border-white/10 dark:bg-[#111827]/90 dark:shadow-[#000]/20">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#212121]/50 dark:text-[#f5efe9]/60">
                  {heroBadge.label}
                </div>
                <div className="mt-1 flex items-end gap-2">
                  <span className="text-2xl font-black text-[#212121] dark:text-[#f5efe9]">{heroBadge.value}</span>
                  <span className="pb-1 text-xs text-[#212121]/60 dark:text-[#f5efe9]/70">members</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
