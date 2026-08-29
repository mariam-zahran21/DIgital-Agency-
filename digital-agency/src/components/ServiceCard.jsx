function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <article
      className="group rounded-[2rem] border border-[#212121]/10 bg-white/80 p-6 shadow-[0_18px_40px_rgba(33,33,33,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(33,33,33,0.12)] dark:border-white/10 dark:bg-[#111827]/80"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f97eb9]/10 text-[#f97eb9] transition duration-300 group-hover:scale-105 group-hover:bg-[#f97eb9]/20 dark:bg-[#f97eb9]/15 dark:text-[#fbc5d5]">
        <Icon className="h-7 w-7" />
      </div>

      <h3 className="mt-6 text-xl font-bold text-[#212121] dark:text-[#f5efe9]">{service.title}</h3>
      <p className="mt-3 text-sm leading-6 text-[#212121]/70 dark:text-[#f5efe9]/75">{service.description}</p>
    </article>
  );
}

export default ServiceCard;
