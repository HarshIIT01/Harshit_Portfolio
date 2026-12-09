import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactSectionProps {
  onCopyEmail: () => void;
}

export function ContactSection({ onCopyEmail }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Project Collaboration');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PROFILE.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
      <div className="mb-8">
        <span className="font-mono-code text-xs tracking-wider text-cyan-400">
          <span className="text-emerald-400">~/portfolio</span>$ ./connect.sh --open
        </span>
        <h2 className="font-display mt-1.5 text-2xl font-bold text-white sm:text-3xl">
          Let&apos;s Build <span className="text-gradient-cyan">Together</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Direct Channels */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-4 lg:col-span-5"
        >
          <p className="text-sm leading-relaxed text-slate-300">
            I&apos;m actively looking to collaborate on innovative AI/ML projects, research, and
            internship opportunities. Have an idea or role in mind? Let&apos;s connect.
          </p>

          <div className="space-y-3 pt-2">
            <div className="glass-panel flex items-center justify-between rounded-2xl p-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-w-0 items-center gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-400">Email</div>
                  <div className="truncate text-sm font-medium text-white">{PROFILE.email}</div>
                </div>
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                aria-label="Copy email"
                className="ml-2 rounded-lg border border-slate-700/80 p-2 text-slate-400 transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="glass-panel flex items-center justify-between rounded-2xl p-4">
              <a href={PROFILE.phoneHref} className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Phone</div>
                  <div className="text-sm font-medium text-white">{PROFILE.phone}</div>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copy phone"
                className="ml-2 rounded-lg border border-slate-700/80 p-2 text-slate-400 transition hover:border-emerald-400/50 hover:text-emerald-300"
              >
                {copiedPhone ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel flex items-center gap-3 rounded-2xl p-4 transition hover:border-cyan-400/40"
              >
                <Github className="h-5 w-5 text-slate-200" />
                <div>
                  <div className="text-[11px] text-slate-400">GitHub</div>
                  <div className="text-xs font-semibold text-white">{PROFILE.handle}</div>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel flex items-center gap-3 rounded-2xl p-4 transition hover:border-cyan-400/40"
              >
                <Linkedin className="h-5 w-5 text-sky-400" />
                <div>
                  <div className="text-[11px] text-slate-400">LinkedIn</div>
                  <div className="text-xs font-semibold text-white">Connect</div>
                </div>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.08 }}
          onSubmit={handleSubmit}
          className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <h3 className="font-display mb-5 text-xl font-bold text-white">Send a Message</h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="fname" className="mb-1.5 block text-xs font-medium text-slate-400">
                Your Name
              </label>
              <input
                id="fname"
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-600 outline-none focus:border-cyan-400/60"
              />
            </div>

            <div>
              <label htmlFor="femail" className="mb-1.5 block text-xs font-medium text-slate-400">
                Email Address
              </label>
              <input
                id="femail"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-600 outline-none focus:border-cyan-400/60"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="fsubject" className="mb-1.5 block text-xs font-medium text-slate-400">
              Topic
            </label>
            <select
              id="fsubject"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
            >
              <option value="Project Collaboration">Project Collaboration</option>
              <option value="Internship Opportunity">Internship Opportunity</option>
              <option value="Research Partnership">Research Partnership</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="mt-4">
            <label htmlFor="fmessage" className="mb-1.5 block text-xs font-medium text-slate-400">
              Message
            </label>
            <textarea
              id="fmessage"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project, research, or opportunity..."
              className="w-full rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-600 outline-none focus:border-cyan-400/60"
            />
          </div>

          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            <Send className="h-4 w-4" />
            <span>Send Message</span>
          </button>

          {submitted && (
            <p className="mt-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-center text-xs text-emerald-300">
              Opening your mail client to deliver the message to {PROFILE.email}.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
