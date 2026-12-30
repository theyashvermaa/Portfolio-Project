import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ContactSpaceBg } from './space/SpaceBackgrounds';
import { FramedHeading } from './space/SpaceHUD';
import ScrollPopOut from './space/ScrollPopOut';

const Contact = ({ onShowToast }) => {
  const { personal } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      onShowToast({
        show: true,
        type: 'error',
        message: 'Please fill in all required contact form fields.'
      });
      return;
    }

    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(formData.email)) {
      onShowToast({
        show: true,
        type: 'error',
        message: 'Please enter a valid email address.'
      });
      return;
    }

    setSubmitting(true);

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    try {
      if (accessKey) {
        // Submit directly via Web3Forms API to recipient Gmail
        const web3FormData = new FormData();
        web3FormData.append('access_key', accessKey);
        web3FormData.append('name', formData.name);
        web3FormData.append('email', formData.email);
        web3FormData.append('subject', `[Portfolio Message] ${formData.subject}`);
        web3FormData.append('message', formData.message);
        web3FormData.append('from_name', 'Yash Verma Portfolio Contact');

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: web3FormData
        });

        const data = await response.json();

        if (data.success) {
          onShowToast({
            show: true,
            type: 'success',
            message: 'Thank you! Your message has been sent successfully. Yash will get back to you shortly.'
          });
          setFormData({ name: '', email: '', subject: '', message: '' });
          setSubmitting(false);
          return;
        }
      }

      // Fallback submission to Express backend API
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        onShowToast({
          show: true,
          type: 'success',
          message: data.message || 'Thank you! Your message was received successfully.'
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        onShowToast({
          show: true,
          type: 'error',
          message: data.message || 'Failed to send message. Please try again.'
        });
      }
    } catch (error) {
      onShowToast({
        show: true,
        type: 'error',
        message: 'Network error or server unavailable. Please email or call directly.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      data-space-section="contact"
      className="relative py-24 sm:py-28 overflow-hidden border-t border-[#C4B5FD]/20"
    >
      <ContactSpaceBg />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 space-y-12">
        <FramedHeading
          title="CONTACT ME"
          subtitle={
            <p className="neon-solid-text font-extrabold uppercase text-base sm:text-xl tracking-[0.08em]">
              SEND A TRANSMISSION FROM YOUR CORNER OF THE GALAXY
            </p>
          }
          compact
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Info Cards */}
          <ScrollPopOut delay={0} className="lg:col-span-5">
            <div className="space-hud-panel rounded-[2px] p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="font-condensed font-bold uppercase tracking-[0.1em] text-2xl text-white">
                  Direct Channels
                </h3>
                <p className="text-xs text-[#DDD6FE]/85 leading-relaxed mt-1">
                  Have a role, project, or collaboration in mind? Reach out directly or transmit a message using the form.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="p-3.5 rounded-[2px] bg-[#0B061B]/65 border border-[#DDD6FE]/35 hover:border-cyan-300 transition-colors flex items-center gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-[2px] bg-[#2E1065]/70 border border-[#DDD6FE]/45 flex items-center justify-center text-cyan-300 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-[#DDD6FE]/70 uppercase tracking-wider">Email</div>
                    <div className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors truncate">
                      {personal.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                  className="p-3.5 rounded-[2px] bg-[#0B061B]/65 border border-[#DDD6FE]/35 hover:border-cyan-300 transition-colors flex items-center gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-[2px] bg-[#2E1065]/70 border border-[#DDD6FE]/45 flex items-center justify-center text-cyan-300 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-[#DDD6FE]/70 uppercase tracking-wider">Phone</div>
                    <div className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {personal.phone}
                    </div>
                  </div>
                </a>

                <div className="p-3.5 rounded-[2px] bg-[#0B061B]/65 border border-[#DDD6FE]/35 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-[2px] bg-[#2E1065]/70 border border-[#DDD6FE]/45 flex items-center justify-center text-cyan-300 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-[#DDD6FE]/70 uppercase tracking-wider">Base</div>
                    <div className="text-sm font-semibold text-white">{personal.location}</div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollPopOut>

          {/* Right Form Card */}
          <ScrollPopOut delay={140} className="lg:col-span-7">
            <div className="relative">
              <span className="pointer-events-none absolute -top-2 -left-2 w-7 h-7 border-t-2 border-l-2 border-[#E9D5FF]" />
              <span className="pointer-events-none absolute -bottom-2 -right-2 w-7 h-7 border-b-2 border-r-2 border-[#E9D5FF]" />

              <div className="space-hud-panel rounded-[2px] p-6 sm:p-7 space-y-5">
                <h3 className="font-condensed font-bold uppercase tracking-[0.1em] text-2xl text-white">
                  Send a Message
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-[#DDD6FE]">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-[2px] bg-[#0B061B]/75 border border-[#DDD6FE]/40 text-white placeholder-[#C4B5FD]/40 text-sm focus:outline-none focus:border-cyan-300 transition-colors"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-[#DDD6FE]">Your Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-[2px] bg-[#0B061B]/75 border border-[#DDD6FE]/40 text-white placeholder-[#C4B5FD]/40 text-sm focus:outline-none focus:border-cyan-300 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#DDD6FE]">Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                      className="w-full px-3.5 py-2.5 rounded-[2px] bg-[#0B061B]/75 border border-[#DDD6FE]/40 text-white placeholder-[#C4B5FD]/40 text-sm focus:outline-none focus:border-cyan-300 transition-colors"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#DDD6FE]">Message *</label>
                    <textarea
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className="w-full px-3.5 py-2.5 rounded-[2px] bg-[#0B061B]/75 border border-[#DDD6FE]/40 text-white placeholder-[#C4B5FD]/40 text-sm focus:outline-none focus:border-cyan-300 transition-colors resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-[2px] border border-cyan-300/80 bg-[#4C1D95]/75 hover:bg-cyan-400/25 text-white font-condensed font-bold uppercase tracking-[0.14em] text-base shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_24px_rgba(34,211,238,0.45)] transition-all disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-cyan-300" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </ScrollPopOut>
        </div>
      </div>
    </section>
  );
};

export default Contact;
