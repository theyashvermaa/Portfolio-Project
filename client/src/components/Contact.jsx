import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Mail, Phone, MapPin, Send, Loader2, MessageSquare } from 'lucide-react';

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
    <section id="contact" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-[#4A423D]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181C26] border border-blue-500/60 text-xs font-mono text-[#FDF0D5] shadow-sm shadow-blue-950/40">
            <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Get In <span className="text-gradient-red">Touch</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Have a project in mind, a job opportunity, or want to discuss technical ideas? Drop a message below!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8 rounded-3xl border border-[#2A3447] hover:border-blue-500/50 transition-colors space-y-6">
              <h3 className="text-xl font-bold text-white">Contact Information</h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Reach out directly via email, phone, or LinkedIn. Messages sent via the form are securely delivered and answered promptly.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={`mailto:${personal.email}`}
                  className="p-4 rounded-2xl bg-[#09090B] border border-[#2A3447] hover:border-blue-500/60 transition-colors flex items-center gap-4 group"
                >
                  <div className="p-3 rounded-xl bg-[#181C26] text-[#FDF0D5] border border-[#2A3447] group-hover:border-blue-500/50 group-hover:text-blue-400 group-hover:scale-110 transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">EMAIL ADDRESS</div>
                    <div className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                      {personal.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${personal.phone}`}
                  className="p-4 rounded-2xl bg-[#09090B] border border-[#2A3447] hover:border-blue-500/60 transition-colors flex items-center gap-4 group"
                >
                  <div className="p-3 rounded-xl bg-[#181C26] text-[#FDF0D5] border border-[#2A3447] group-hover:border-blue-500/50 group-hover:text-blue-400 group-hover:scale-110 transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">PHONE / WHATSAPP</div>
                    <div className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                      {personal.phone}
                    </div>
                  </div>
                </a>

                <div className="p-4 rounded-2xl bg-[#09090B] border border-[#2A3447] flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#181C26] text-blue-400 border border-[#2A3447]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">LOCATION</div>
                    <div className="text-sm font-semibold text-white">
                      {personal.location}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 rounded-3xl border border-[#2A3447] hover:border-blue-500/50 transition-colors space-y-6">
              <h3 className="text-xl font-bold text-white">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 font-medium">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ajay Kumar (Engineering Manager)"
                      className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-[#2A3447] text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      required
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 font-medium">Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="ajay.kumar@techcorp.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-[#2A3447] text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      required
                    />
                  </div>

                </div>

                {/* Subject Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-300 font-medium">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Full-Stack Engineer Opportunity"
                    className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-[#2A3447] text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>

                {/* Message Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-300 font-medium">Message *</label>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi Yash, I explored your portfolio and was impressed by your MERN projects and problem-solving background. We would love to discuss a developer role..."
                    className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-[#2A3447] text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#002366] via-[#1D4ED8] to-[#002366] text-white font-extrabold text-sm shadow-xl shadow-blue-950/60 hover:shadow-blue-600/80 hover:scale-[1.01] transition-all disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message to Yash</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
