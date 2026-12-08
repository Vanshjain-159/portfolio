import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const INQUIRY_TYPES = ['Internship', 'Project Collaboration', 'General Inquiry'] as const;
type InquiryType = (typeof INQUIRY_TYPES)[number];

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('Internship');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and project message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setError('');
  };

  return (
    <section id="contact" className="relative py-20 border-t border-zinc-200 bg-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.06)_0%,rgba(37,99,235,0)_70%)]"
      />
      <div className="relative max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#2563EB]">04</span>
              <span aria-hidden="true" className="w-6 h-px bg-[#2563EB]/40" />
              <p className="text-sm font-medium text-[#2563EB]">Contact</p>
            </div>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 mb-4"
              style={{ textWrap: 'balance' }}
            >
              Let’s connect on <span className="italic font-medium text-[#2563EB]">AI, data science</span>, and web builds.
            </h2>
            <p className="text-[15px] leading-[1.68] text-zinc-600 mb-8">
              Open to internships, research collaborations, and software or web development projects. Reach out directly by email or leave a message here.
            </p>

            <div className="divide-y divide-zinc-200 border-y border-zinc-200">
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-zinc-500">Direct Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-semibold text-zinc-900 hover:text-[#2563EB] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-zinc-500">GitHub</p>
                  <p className="text-sm font-semibold text-zinc-900">
                    github.com/{PROFILE.githubHandle}
                  </p>
                </div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-zinc-500">LinkedIn</p>
                  <p className="text-sm font-semibold text-zinc-900">
                    linkedin.com/{PROFILE.linkedinHandle}
                  </p>
                </div>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-6 md:p-8">
              {submitted ? (
                <div className="py-6 space-y-4">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-lg">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Message prepared for {PROFILE.name}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-zinc-900">
                    Thanks for reaching out, {name.trim()}.
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600">
                    Your <span className="font-medium text-zinc-800">{inquiryType}</span> inquiry is ready. You can open it directly in your email client or send another note below.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        `[${inquiryType}] Portfolio Inquiry from ${name.trim()}`
                      )}&body=${encodeURIComponent(
                        `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
                      )}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors min-h-[44px]"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors min-h-[44px]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <span className="block text-xs font-medium text-zinc-600 mb-2">
                      Inquiry Type
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {INQUIRY_TYPES.map((type) => {
                        const active = inquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setInquiryType(type)}
                            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                              active
                                ? 'bg-zinc-900 text-white border-zinc-900'
                                : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-700 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-700 mb-1.5">
                      Project or Role Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a brief overview of your team, timeline, or what you are building..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-lg">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-zinc-500">
                      Typically replies within 24 hours.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
