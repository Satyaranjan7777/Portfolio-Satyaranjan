import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Send, 
  Copy, 
  Check, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  MapPin, 
  Clock, 
  Sparkles, 
  Radio, 
  MessageSquare,
  ArrowUpRight
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, viewportOnce } from '../animations/variants';
import GlowCard from '../components/ui/GlowCard';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [selectedTopic, setSelectedTopic] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  const email = 'satyaranjanmoharana77@gmail.com';

  const topics = [
    { label: '💼 Full-Time Hiring', text: 'Hi Satyaranjan, we have an open Full Stack / MERN developer role at our company...' },
    { label: '🚀 Project Collaboration', text: 'Hi Satyaranjan, I have an exciting web project and would love to collaborate on...' },
    { label: '⚡ Freelance / Contract', text: 'Hi Satyaranjan, we are looking for a skilled developer to build...' },
    { label: '👋 General Inquiry', text: 'Hi Satyaranjan, wanted to connect and discuss...' }
  ];

  // Reliable clipboard copy with fallback
  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = email;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic.label);
    if (!formData.message || topics.some(t => t.text === formData.message)) {
      setFormData(prev => ({ ...prev, message: topic.text }));
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    const key = id.replace('contact-', '');
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const senderEmail = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !senderEmail || !message) {
      setStatus('error');
      setStatusMessage('Please fill out all required fields before sending.');
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(senderEmail)) {
      setStatus('error');
      setStatusMessage('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    setStatusMessage('');

    const apiKey = import.meta.env.VITE_BREVO_API_KEY || import.meta.env.BREVO_API_KEY;
    const receiverEmail = import.meta.env.VITE_BREVO_RECEIVER_EMAIL || import.meta.env.BREVO_RECEIVER_EMAIL || email;

    try {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': apiKey,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          sender: {
            name: name,
            email: receiverEmail,
          },
          to: [
            {
              email: receiverEmail,
              name: 'Satyaranjan Moharana',
            },
          ],
          replyTo: {
            email: senderEmail,
            name: name,
          },
          subject: `Portfolio Message: ${selectedTopic ? `[${selectedTopic}] ` : ''}From ${name}`,
          htmlContent: `
            <div style="font-family: Arial, sans-serif; padding: 24px; color: #1e293b; background-color: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
              <h2 style="color: #0284c7; margin-top: 0;">New Transmission from Portfolio Contact Form</h2>
              <p style="font-size: 15px;"><strong>Sender Name:</strong> ${name}</p>
              <p style="font-size: 15px;"><strong>Sender Email:</strong> <a href="mailto:${senderEmail}" style="color: #0284c7;">${senderEmail}</a></p>
              ${selectedTopic ? `<p style="font-size: 15px;"><strong>Topic:</strong> ${selectedTopic}</p>` : ''}
              <hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 20px 0;" />
              <p style="font-size: 15px; font-weight: bold; margin-bottom: 8px;">Message:</p>
              <div style="background-color: #ffffff; padding: 16px; border-radius: 8px; border: 1px solid #cbd5e1; white-space: pre-wrap; font-size: 14px; line-height: 1.6; color: #334155;">${message}</div>
            </div>
          `,
        }),
      });

      if (response.ok || response.status === 201) {
        setStatus('success');
        setStatusMessage('Transmission delivered successfully! I will respond to your inquiry shortly.');
        setFormData({ name: '', email: '', message: '' });
        setSelectedTopic('');
      } else {
        const errorData = await response.json().catch(() => ({}));
        setStatus('error');
        setStatusMessage(errorData.message || 'Direct transmission queue offline. Please email directly.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Network connection error. Please email directly via satyaranjanmoharana77@gmail.com.');
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden lazy-section bg-transparent">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-12"
        >
          {/* Header */}
          <div className="flex flex-col gap-2 text-left items-start">
            <div className="inline-flex items-center gap-2 text-theme-tertiary font-mono text-xs sm:text-sm tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-theme-tertiary animate-pulse" />
              <span>[ 06 // TRANSMISSION ]</span>
            </div>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-white section-heading-line"
            >
              &lt; GET_IN_TOUCH /&gt;
            </motion.h2>
            <p className="text-slate-400 max-w-xl text-sm sm:text-base">
              Have a full-time role, project collaboration, or technical challenge in mind? Let&apos;s build something exceptional.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            {/* Left Column: Direct Info & Social Cards (5 Cols) */}
            <motion.div variants={fadeInLeft} className="lg:col-span-5 flex flex-col gap-5">
              
              {/* Availability Status Card */}
              <GlowCard className="p-6 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-theme-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-theme-primary"></span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                      Current Status: <span className="text-theme-primary">Available</span>
                    </h3>
                    <p className="text-xs text-slate-400">Open for immediate hiring & contract roles</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-theme-primary shrink-0" />
                    <span>India (Open to Global Remote / Hybrid)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-theme-tertiary shrink-0" />
                    <span>Response Time: Typically within 12-24 hours</span>
                  </div>
                </div>
              </GlowCard>

              {/* Email Direct Copy Card */}
              <GlowCard className="p-6 flex flex-col gap-3">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Mail size={14} className="text-theme-primary" /> Direct Email
                </span>

                <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 group hover:border-theme-primary/40 transition-colors">
                  <span className="text-xs sm:text-sm font-mono text-slate-200 truncate select-all">
                    {email}
                  </span>
                  <button
                    onClick={handleCopy}
                    className="p-2 rounded-lg bg-theme-primary/10 hover:bg-theme-primary hover:text-slate-950 text-theme-primary transition-all cursor-pointer shrink-0"
                    title="Copy Email to Clipboard"
                    aria-label="Copy Email to Clipboard"
                  >
                    {copied ? <Check size={15} className="text-theme-primary font-bold" /> : <Copy size={15} />}
                  </button>
                </div>

                {copied && (
                  <span className="text-[11px] font-mono text-theme-primary flex items-center gap-1">
                    <CheckCircle2 size={12} /> Email copied to clipboard!
                  </span>
                )}
              </GlowCard>

              {/* Social Channels */}
              <div className="grid grid-cols-2 gap-4">
                <motion.a
                  href="https://github.com/Satyaranjan7777"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.02 }}
                  className="p-4 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-theme-primary/40 hover:bg-white/[0.08] transition-all flex items-center justify-between group"
                  aria-label="GitHub Profile"
                >
                  <div className="flex items-center gap-3">
                    <FaGithub size={22} className="text-white group-hover:text-theme-primary transition-colors" />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-white group-hover:text-theme-primary transition-colors">GitHub</span>
                      <span className="text-[10px] text-slate-400">@Satyaranjan7777</span>
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="text-slate-500 group-hover:text-theme-primary transition-colors" />
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/satyaranjan-moharana-249578392/"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.02 }}
                  className="p-4 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-theme-primary/40 hover:bg-white/[0.08] transition-all flex items-center justify-between group"
                  aria-label="LinkedIn Profile"
                >
                  <div className="flex items-center gap-3">
                    <FaLinkedin size={22} className="text-theme-primary" />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-white group-hover:text-theme-primary transition-colors">LinkedIn</span>
                      <span className="text-[10px] text-slate-400">Connect &gt;</span>
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="text-slate-500 group-hover:text-theme-primary transition-colors" />
                </motion.a>
              </div>

            </motion.div>

            {/* Right Column: Transmission Form (7 Cols) */}
            <motion.div variants={fadeInRight} className="lg:col-span-7">
              <GlowCard className="p-6 sm:p-8 flex flex-col gap-6">
                
                {/* Topic quick presets */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles size={13} className="text-theme-primary" /> Select Transmission Topic:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((t) => (
                      <button
                        key={t.label}
                        type="button"
                        onClick={() => handleTopicSelect(t)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                          selectedTopic === t.label
                            ? 'bg-theme-primary text-slate-950 font-bold shadow-[0_0_15px_var(--theme-accent-glow)] border border-theme-primary'
                            : 'bg-white/[0.04] border border-white/10 text-slate-300 hover:text-theme-primary hover:border-theme-primary/40 hover:bg-theme-primary/10'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {/* Name input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-slate-300">
                      Your Name / Organization <span className="text-theme-primary">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-theme-primary focus:ring-1 focus:ring-theme-primary/40 focus:bg-white/[0.08] transition-all font-mono [font-variant-ligatures:none] [font-feature-settings:'liga'_0,'calt'_0] shadow-inner"
                    />
                  </div>

                  {/* Email input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="text-xs font-mono text-slate-300">
                      Email Address <span className="text-theme-primary">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-theme-primary focus:ring-1 focus:ring-theme-primary/40 focus:bg-white/[0.08] transition-all font-mono [font-variant-ligatures:none] [font-feature-settings:'liga'_0,'calt'_0] shadow-inner"
                    />
                  </div>

                  {/* Message input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message" className="text-xs font-mono text-slate-300">
                      Message Content <span className="text-theme-primary">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your role, project scope, or opportunity..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-theme-primary focus:ring-1 focus:ring-theme-primary/40 focus:bg-white/[0.08] transition-all font-mono [font-variant-ligatures:none] [font-feature-settings:'liga'_0,'calt'_0] resize-none shadow-inner"
                    />
                  </div>

                  {/* Status message */}
                  <AnimatePresence>
                    {statusMessage && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className={`p-3.5 rounded-xl text-xs font-mono flex items-center gap-2 ${
                          status === 'success'
                            ? 'bg-theme-primary/15 border border-theme-primary/30 text-theme-primary'
                            : 'bg-rose-500/15 border border-rose-500/30 text-rose-300'
                        }`}
                      >
                        {status === 'success' ? (
                          <CheckCircle2 size={16} className="shrink-0" />
                        ) : (
                          <AlertCircle size={16} className="shrink-0" />
                        )}
                        <span>{statusMessage}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
                    whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
                    className="w-full py-3.5 px-6 rounded-xl font-mono font-bold text-xs sm:text-sm tracking-wider uppercase text-slate-950
                               bg-gradient-to-r from-theme-primary via-theme-secondary to-theme-tertiary
                               shadow-[0_0_24px_var(--theme-accent-glow)]
                               hover:shadow-[0_0_34px_var(--theme-accent-glow)]
                               hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed
                               flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Transmitting Payload...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Transmission</span>
                      </>
                    )}
                  </motion.button>
                </form>

              </GlowCard>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(Contact);
