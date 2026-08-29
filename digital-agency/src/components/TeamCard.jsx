function TeamCard({ member, index }) {
  const socialLinks = member.socialLinks || {};

  return (
    <article
      className="group rounded-[2rem] border border-[#212121]/10 bg-white/80 p-4 shadow-[0_18px_40px_rgba(33,33,33,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(33,33,33,0.12)] dark:border-white/10 dark:bg-[#111827]/80"
      style={{ animationDelay: `${index * 140}ms` }}
    >
      <div className="overflow-hidden rounded-[1.5rem] bg-[#fff7f5] dark:bg-[#0f172a]">
        <img
          src={member.image}
          alt={member.name}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="mt-5 px-2 pb-2">
        <h3 className="text-xl font-bold text-[#212121] dark:text-[#f5efe9]">{member.name}</h3>
        <p className="mt-1 text-sm font-medium uppercase tracking-[0.2em] text-[#f97eb9]">{member.role}</p>

        {member.bio && (
          <p className="mt-4 text-sm leading-6 text-[#212121]/70 dark:text-[#f5efe9]/75">{member.bio}</p>
        )}

        {(socialLinks.linkedin || socialLinks.twitter || socialLinks.github) && (
          <div className="mt-5 flex items-center gap-3">
            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                aria-label={`${member.name} LinkedIn`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#212121]/10 bg-[#fff7f5] text-[#212121] transition hover:-translate-y-0.5 hover:border-[#f97eb9]/40 hover:text-[#f97eb9] dark:border-white/10 dark:bg-[#0f172a] dark:text-[#f5efe9] dark:hover:text-[#f97eb9]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5A1.56 1.56 0 1 1 6.94 5.4a1.56 1.56 0 0 1 0 3.1ZM5.5 10.2h2.9v8.8H5.5v-8.8Zm5.1 0h2.77v1.2h.04c.39-.74 1.34-1.52 2.76-1.52 2.96 0 3.5 1.95 3.5 4.48v4.66h-2.9v-4.36c0-1.04-.02-2.37-1.45-2.37-1.45 0-1.67 1.13-1.67 2.3v4.43h-2.9v-8.8Z" />
                </svg>
              </a>
            )}

            {socialLinks.twitter && (
              <a
                href={socialLinks.twitter}
                aria-label={`${member.name} Twitter/X`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#212121]/10 bg-[#fff7f5] text-[#212121] transition hover:-translate-y-0.5 hover:border-[#f97eb9]/40 hover:text-[#f97eb9] dark:border-white/10 dark:bg-[#0f172a] dark:text-[#f5efe9] dark:hover:text-[#f97eb9]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M18.9 2h3.4l-7.4 8.46L23 22h-6.9l-5.4-7.54L4.8 22H1.4l7.9-9.03L1 2h7.1l4.9 6.9L18.9 2Zm-1.2 18h1.9L7.1 3.9H5.1L17.7 20Z" />
                </svg>
              </a>
            )}

            {socialLinks.github && (
              <a
                href={socialLinks.github}
                aria-label={`${member.name} GitHub`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#212121]/10 bg-[#fff7f5] text-[#212121] transition hover:-translate-y-0.5 hover:border-[#f97eb9]/40 hover:text-[#f97eb9] dark:border-white/10 dark:bg-[#0f172a] dark:text-[#f5efe9] dark:hover:text-[#f97eb9]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.5 2.87 8.31 6.84 9.66.5.1.68-.22.68-.49v-1.7c-2.78.62-3.37-1.36-3.37-1.36-.46-1.19-1.11-1.5-1.11-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.53 2.34 1.09 2.91.84.09-.66.35-1.09.63-1.34-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.04-2.76-.1-.26-.45-1.31.1-2.72 0 0 .86-.28 2.8 1.05A9.53 9.53 0 0 1 12 6.86c.87 0 1.75.12 2.57.35 1.94-1.33 2.8-1.05 2.8-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.81-4.58 5.07.36.31.68.93.68 1.88v2.78c0 .27.18.6.69.49A10.2 10.2 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
                </svg>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default TeamCard;
