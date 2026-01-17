
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <div className="pt-40 pb-32 px-8 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            <div className="lg:col-span-5">
              <span className="text-[#c5a059] font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Get in Touch</span>
              <h1 className="text-6xl md:text-7xl font-bold text-slate-900 mb-10 serif leading-none">Express <br /> your <span className="italic font-normal">interest.</span></h1>
              <p className="text-slate-500 text-xl leading-relaxed mb-16 font-medium">
                Whether you are looking for an investment or a dream home, our consultants are here to guide you through our elite portfolio.
              </p>

              <div className="space-y-12">
                <div className="flex items-start space-x-8">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md text-[#c5a059]">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black tracking-widest uppercase mb-1">Direct Line</p>
                    <p className="text-2xl font-bold text-slate-900 tracking-tight">+91 8989 72 4545</p>
                  </div>
                </div>
                <div className="flex items-start space-x-8">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md text-[#c5a059]">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black tracking-widest uppercase mb-1">Email Inquiry</p>
                    <p className="text-2xl font-bold text-slate-900 tracking-tight">admin@nexusestates.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-12 md:p-16 rounded-[3rem] shadow-2xl border border-slate-100"
              >
                {submitted ? (
                  <div className="text-center py-20">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 text-green-500">
                      <i className="fa-solid fa-check text-4xl"></i>
                    </div>
                    <h3 className="text-4xl font-bold text-slate-900 mb-4 serif">Thank You</h3>
                    <p className="text-slate-500 text-lg">Our relationship manager will contact you shortly.</p>
                    <button onClick={() => setSubmitted(false)} className="mt-10 text-[#c5a059] font-bold hover:underline tracking-widest text-xs">SEND ANOTHER MESSAGE</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                        <input type="text" required placeholder="John Doe" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-slate-900 focus:ring-2 focus:ring-[#c5a059]/30 transition-all outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                        <input type="email" required placeholder="john@company.com" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-slate-900 focus:ring-2 focus:ring-[#c5a059]/30 transition-all outline-none" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact Number</label>
                      <input type="tel" required placeholder="+91 XXX XXX XXXX" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-slate-900 focus:ring-2 focus:ring-[#c5a059]/30 transition-all outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Purpose of Interest</label>
                      <div className="relative">
                        <select className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-slate-900 focus:ring-2 focus:ring-[#c5a059]/30 transition-all outline-none appearance-none cursor-pointer">
                          <option>Ongoing Developments</option>
                          <option>Upcoming Launches</option>
                          <option>Resale / Leasing</option>
                          <option>General Inquiry</option>
                        </select>
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
                          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Message</label>
                      <textarea rows={4} placeholder="Your thoughts..." className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-slate-900 focus:ring-2 focus:ring-[#c5a059]/30 transition-all outline-none resize-none"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-slate-900 text-white font-black py-6 rounded-2xl text-[11px] tracking-[0.3em] hover:bg-[#c5a059] transition-all duration-500 shadow-xl shadow-slate-900/10">
                      SUBMIT ENQUIRY
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Contact;
