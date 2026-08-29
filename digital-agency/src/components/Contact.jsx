import { useEffect, useRef, useState } from 'react';

const initialFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const initialErrors = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function Contact() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState(initialErrors);
  const [submitState, setSubmitState] = useState('idle');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (submitState === 'idle') return undefined;

    const timer = setTimeout(() => {
      setSubmitState('idle');
    }, 3000);

    return () => clearTimeout(timer);
  }, [submitState]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: '',
    }));
  };

  const validateForm = () => {
    const nextErrors = { ...initialErrors };
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!emailPattern.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) {
      nextErrors.subject = 'Subject is required.';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Message is required.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();
    const hasErrors = Object.values(validationErrors).some(Boolean);

    if (hasErrors) {
      setErrors(validationErrors);
      setSubmitState('error');
      return;
    }

    setSubmitState('submitting');
    setErrors(initialErrors);

    setTimeout(() => {
      setSubmitState('success');
      setFormData(initialFormData);
    }, 1200);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`mx-auto max-w-4xl px-4 py-20 transition-all duration-700 sm:px-6 lg:px-8 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
      }`}
    >
      <div className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#212121]/60 dark:text-[#f5efe9]/70">
          Get in touch
        </p>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-[#212121] dark:text-[#f5efe9] sm:text-4xl">
          We&apos;d love to hear from you.
        </h2>
      </div>

      <div className="rounded-[2rem] border border-[#212121]/10 bg-white/80 p-6 shadow-[0_18px_45px_rgba(33,33,33,0.08)] backdrop-blur-sm dark:border-white/10 dark:bg-[#111827]/80 sm:p-8">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-[#212121] dark:text-[#f5efe9]">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-2xl border border-[#212121]/10 bg-[#fff7f5] px-4 py-3 text-[#212121] placeholder:text-[#212121]/45 transition focus:border-[#f97eb9] focus:outline-none focus:ring-2 focus:ring-[#f97eb9]/20 dark:border-white/10 dark:bg-[#0f172a] dark:text-[#f5efe9] dark:placeholder:text-[#f5efe9]/45"
                placeholder="Your name"
              />
              {errors.name && <p className="text-sm text-[#ef4444]">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-[#212121] dark:text-[#f5efe9]">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-[#212121]/10 bg-[#fff7f5] px-4 py-3 text-[#212121] placeholder:text-[#212121]/45 transition focus:border-[#f97eb9] focus:outline-none focus:ring-2 focus:ring-[#f97eb9]/20 dark:border-white/10 dark:bg-[#0f172a] dark:text-[#f5efe9] dark:placeholder:text-[#f5efe9]/45"
                placeholder="you@example.com"
              />
              {errors.email && <p className="text-sm text-[#ef4444]">{errors.email}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className="text-sm font-medium text-[#212121] dark:text-[#f5efe9]">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              className="w-full rounded-2xl border border-[#212121]/10 bg-[#fff7f5] px-4 py-3 text-[#212121] placeholder:text-[#212121]/45 transition focus:border-[#f97eb9] focus:outline-none focus:ring-2 focus:ring-[#f97eb9]/20 dark:border-white/10 dark:bg-[#0f172a] dark:text-[#f5efe9] dark:placeholder:text-[#f5efe9]/45"
              placeholder="How can we help?"
            />
            {errors.subject && <p className="text-sm text-[#ef4444]">{errors.subject}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-[#212121] dark:text-[#f5efe9]">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="w-full resize-none rounded-2xl border border-[#212121]/10 bg-[#fff7f5] px-4 py-3 text-[#212121] placeholder:text-[#212121]/45 transition focus:border-[#f97eb9] focus:outline-none focus:ring-2 focus:ring-[#f97eb9]/20 dark:border-white/10 dark:bg-[#0f172a] dark:text-[#f5efe9] dark:placeholder:text-[#f5efe9]/45"
              placeholder="Tell us a bit about your idea..."
            />
            {errors.message && <p className="text-sm text-[#ef4444]">{errors.message}</p>}
          </div>

          {submitState === 'success' && (
            <div className="rounded-2xl border border-[#22c55e]/20 bg-[#dcfce7] px-4 py-3 text-sm text-[#166534]">
              Your message has been sent successfully.
            </div>
          )}

          {submitState === 'error' && (
            <div className="rounded-2xl border border-[#ef4444]/20 bg-[#fee2e2] px-4 py-3 text-sm text-[#991b1b]">
              Please correct the highlighted fields and try again.
            </div>
          )}

          <button
            type="submit"
            disabled={submitState === 'submitting'}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#f97eb9] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#f97eb9]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f56cab] hover:shadow-xl hover:shadow-[#f97eb9]/35 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitState === 'submitting' ? 'Sending...' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
