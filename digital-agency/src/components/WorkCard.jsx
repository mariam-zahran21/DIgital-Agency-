function WorkCard({ item, index }) {
  return (
    <article
      className="group overflow-hidden rounded-[2rem] border border-[#212121]/10 bg-white/80 shadow-[0_18px_40px_rgba(33,33,33,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(33,33,33,0.12)] dark:border-white/10 dark:bg-[#111827]/80"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <span className="inline-flex rounded-full bg-[#f97eb9]/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f97eb9]">
          {item.category}
        </span>

        <h3 className="mt-4 text-xl font-bold text-[#212121] dark:text-[#f5efe9]">{item.title}</h3>
        <p className="mt-3 text-sm leading-6 text-[#212121]/70 dark:text-[#f5efe9]/75">{item.description}</p>

        <div className="mt-5 flex items-center justify-between gap-3">
          {item.date && (
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#212121]/55 dark:text-[#f5efe9]/60">
              {item.date}
            </span>
          )}

          {item.link && (
            <a
              href={item.link}
              className="inline-flex items-center rounded-full border border-[#212121]/10 bg-[#fff7f5] px-3 py-2 text-xs font-semibold text-[#212121] transition hover:border-[#f97eb9]/40 hover:text-[#f97eb9] dark:border-white/10 dark:bg-[#0f172a] dark:text-[#f5efe9] dark:hover:text-[#f97eb9]"
            >
              Learn more
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default WorkCard;
