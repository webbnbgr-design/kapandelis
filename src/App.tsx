/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Scale, 
  Users, 
  ShieldCheck, 
  Clock, 
  Phone, 
  MapPin, 
  Menu, 
  X, 
  ChevronRight, 
  Gavel, 
  FileText, 
  HeartHandshake,
  MessageSquare,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Logo = () => (
  <div className="flex items-center gap-2 group cursor-pointer">
    <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform duration-300">
      <Scale size={24} />
    </div>
    <div className="flex flex-col leading-tight">
      <span className="font-serif font-bold text-xl text-brand-blue">ΚΑΠΑΝΔΕΛΗΣ - ΛΙΟΝΤΟΥ</span>
      <span className="text-[10px] tracking-[0.2em] font-medium text-brand-grey uppercase">ΔΙΚΗΓΟΡΙΚΟ ΓΡΑΦΕΙΟ</span>
    </div>
  </div>
);

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a 
    href={href} 
    className="relative text-sm font-medium text-brand-blue/80 hover:text-brand-blue transition-colors group py-2"
  >
    {children}
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-blue transition-all duration-300 group-hover:w-full"></span>
  </a>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans overflow-x-hidden selection:bg-brand-blue/10 selection:text-brand-blue">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'backdrop-blur-md bg-white/70 border-b border-gray-100 py-3' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Logo />
          </motion.div>

          <nav className="hidden lg:flex items-center gap-8">
            <NavLink href="#home">Αρχική</NavLink>
            <NavLink href="#team">Η Ομάδα μας</NavLink>
            <NavLink href="#specialization">Εξειδίκευση</NavLink>
            <NavLink href="#philosophy">Η Φιλοσοφία μας</NavLink>
            <NavLink href="#contact">Επικοινωνία</NavLink>
            <motion.a 
              href="tel:2321064917"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-blue text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-xl hover:shadow-brand-blue/20 transition-all flex items-center gap-2"
            >
              <Phone size={16} />
              <span>Καλέστε Τώρα</span>
            </motion.a>
          </nav>

          <button 
            className="lg:hidden text-brand-blue"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 lg:hidden"
          >
            <nav className="flex flex-col gap-6 text-center">
              <a href="#home" onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium text-brand-blue">Αρχική</a>
              <a href="#team" onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium text-brand-blue">Η Ομάδα μας</a>
              <a href="#specialization" onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium text-brand-blue">Τομείς Εξειδίκευσης</a>
              <a href="#philosophy" onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium text-brand-blue">Η Φιλοσοφία μας</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium text-brand-blue">Επικοινωνία</a>
              <div className="pt-6 flex flex-col gap-4">
                <a href="tel:2321064917" className="bg-brand-blue text-white py-4 rounded-xl font-medium">23210 64917</a>
                <a href="tel:6941456722" className="border border-brand-blue text-brand-blue py-4 rounded-xl font-medium">69414 56722</a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          {/* Animated Background Mesh */}
          <div className="absolute inset-0 -z-10 bg-white">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-blue/5 blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-blue/10 blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="container mx-auto px-6">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand-blue/5 border border-brand-blue/10 rounded-full text-brand-blue text-sm font-medium mb-8"
              >
                <div className="w-2 h-2 rounded-full bg-brand-blue animate-ping"></div>
                Άμεση & Συνεχής Ενημέρωση 5.0 ★
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-8"
              >
                Δικηγορικό Γραφείο <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-blue-400">
                  Καπανδέλη - Λιόντου
                </span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl text-brand-grey max-w-2xl mb-12 leading-relaxed"
              >
                Νομική υπεράσπιση με απόλυτη διαφάνεια. Μια ομάδα τριών εξειδικευμένων νομικών δίπλα σας σε κάθε στάδιο της υπόθεσής σας.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a 
                  href="tel:2321064917"
                  className="group relative bg-brand-blue text-white px-8 py-4 rounded-full font-semibold shadow-2xl hover:shadow-brand-blue/40 transition-all flex items-center justify-center gap-2 overflow-hidden"
                >
                  <span className="relative z-10">Ξεκινήστε τη Συνεργασία μας</span>
                  <ChevronRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </a>
                <a 
                  href="#philosophy"
                  className="px-8 py-4 rounded-full font-semibold text-brand-blue border border-brand-blue/20 hover:bg-brand-blue/5 transition-all text-center"
                >
                  Η Φιλοσοφία μας
                </a>
              </motion.div>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          >
            <div className="w-[1px] h-20 bg-gradient-to-b from-brand-blue/20 to-transparent"></div>
            <span className="text-[10px] uppercase tracking-widest text-brand-blue/40 font-bold">Discover</span>
          </motion.div>
        </section>

        {/* The Power of Three Section */}
        <section id="team" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-brand-blue font-bold tracking-widest text-xs uppercase mb-4 block"
              >
                The Power of Three
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-serif text-4xl md:text-5xl font-bold mb-6 text-brand-blue"
              >
                Η Ομάδα μας
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-brand-grey text-lg"
              >
                Τρεις διαφορετικές προσεγγίσεις, μία κοινή δέσμευση: Η απόλυτη στήριξη του εντολέα μέσα από σφαιρική νομική κάλυψη.
              </motion.p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Αλέξανδρος Μ. Καπανδέλης",
                  role: "Δικηγόρος",
                  desc: "Στρατηγική και εμπειρία σε σύνθετες νομικές υποθέσεις.",
                  icon: <ShieldCheck className="text-brand-blue" size={32} />
                },
                {
                  name: "Αθηνά Λιόντου",
                  role: "Δικηγόρος",
                  desc: "Εξειδίκευση και αφοσίωση στην επίλυση αστικών και διοικητικών θεμάτων.",
                  icon: <Scale className="text-brand-blue" size={32} />
                },
                {
                  name: "Δημήτριος Καπανδέλης",
                  role: "Δικηγόρος",
                  desc: "Δυναμική υπεράσπιση και σύγχρονη νομική προσέγγιση.",
                  icon: <Gavel className="text-brand-blue" size={32} />
                }
              ].map((member, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="p-10 rounded-2xl bg-brand-white border border-gray-100 shadow-[0_20px_50px_rgba(0,35,102,0.03)] hover:shadow-[0_20px_50px_rgba(0,35,102,0.08)] transition-all flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                    {member.icon}
                  </div>
                  <h3 className="text-xl font-bold text-brand-blue mb-2">{member.name}</h3>
                  <span className="text-sm font-medium text-brand-grey/60 uppercase tracking-widest mb-4 block">
                    {member.role}
                  </span>
                  <p className="text-brand-grey leading-relaxed">
                    {member.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy: Real-Time Reporting */}
        <section id="philosophy" className="py-24 bg-brand-blue relative overflow-hidden">
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white opacity-[0.05] -skew-x-12 translate-x-1/2"></div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-blue-300 font-bold tracking-widest text-xs uppercase mb-4 block">
                  Transparency First
                </span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-white leading-tight">
                  Real-Time Progress Reporting
                </h2>
                <p className="text-blue-100/80 text-xl mb-10 leading-relaxed">
                  Καταρρίπτουμε την εικόνα του «απρόσιτου» δικηγόρου. Δεσμευόμαστε να σας ενημερώνουμε άμεσα για κάθε εξέλιξη της υπόθεσής σας, χωρίς καθυστερήσεις.
                </p>
                
                <div className="space-y-6">
                  {[
                    "Άμεση ενημέρωση μετά από κάθε δικονομική ενέργεια",
                    "Πλήρης διαφάνεια στις χρεώσεις και τη στρατηγική",
                    "Συνεχής επικοινωνία (τηλέφωνο, email, Viber/WhatsApp)",
                    "Αναλυτική επεξήγηση κάθε σταδίου με απλά λόγια"
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="flex items-center gap-4 text-white"
                    >
                      <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 size={16} className="text-blue-300" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-blue shadow-lg">
                      <Clock size={28} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg">Συνεχής Υποστήριξη</h4>
                      <p className="text-blue-200 text-sm">Δεν είστε ποτέ μόνοι στην υπόθεσή σας.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-blue-200 text-xs font-bold uppercase tracking-wider">Status Update</span>
                        <span className="text-green-400 text-xs font-bold">Just Now</span>
                      </div>
                      <p className="text-white text-sm">Κατάθεση δικογράφου ολοκληρώθηκε με επιτυχία.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 opacity-50">
                      <p className="text-white text-sm">Προγραμματισμός ημερομηνίας εκδίκασης.</p>
                    </div>
                  </div>
                </div>
                
                {/* Decorative floating elements */}
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Bento Grid */}
        <section id="specialization" className="py-24 bg-brand-white">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-brand-blue">
                Τομείς Εξειδίκευσης
              </h2>
              <p className="text-brand-grey">
                Ολοκληρωμένη νομική υποστήριξη σε ένα ευρύ φάσμα δικαίου, προσαρμοσμένη στις δικές σας ανάγκες.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-6 min-h-[600px]">
              {/* Feature Card 1 - Civil Law */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-3 md:row-span-1 bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-brand-blue/5 rounded-2xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-500">
                  <HeartHandshake size={32} />
                </div>
                <h3 className="text-2xl font-bold text-brand-blue mb-4">Αστικό Δίκαιο</h3>
                <p className="text-brand-grey mb-6">
                  Οικογενειακό δίκαιο (διαζύγια, επιμέλεια), κληρονομικές διαφορές, συμβάσεις και ακίνητα.
                </p>
              </motion.div>

              {/* Feature Card 2 - Criminal Law */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-3 md:row-span-1 bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-brand-blue/5 rounded-2xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-500">
                  <Gavel size={32} />
                </div>
                <h3 className="text-2xl font-bold text-brand-blue mb-4">Ποινικό Δίκαιο</h3>
                <p className="text-brand-grey mb-6">
                  Υπεράσπιση σε κάθε στάδιο της ποινικής διαδικασίας, με έμφαση στα δικαιώματα του κατηγορουμένου.
                </p>
              </motion.div>

              {/* Feature Card 3 - Administrative */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-2 md:row-span-1 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-brand-blue/5 rounded-xl flex items-center justify-center text-brand-blue mb-4 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-500">
                  <FileText size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-blue mb-2">Διοικητικό Δίκαιο</h3>
                <p className="text-brand-grey text-sm">
                  Διαφορές με το δημόσιο, φορολογικά θέματα, προσφυγές και αιτήσεις ακυρώσεως.
                </p>
              </motion.div>

              {/* Feature Card 4 - Commercial */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-2 md:row-span-1 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-brand-blue/5 rounded-xl flex items-center justify-center text-brand-blue mb-4 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-500">
                  <Users size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-blue mb-2">Εμπορικό & Εταιρικό</h3>
                <p className="text-brand-grey text-sm">
                  Σύσταση εταιρειών, εμπορικές συμβάσεις και νομική κάλυψη επιχειρήσεων στη Μακεδονία.
                </p>
              </motion.div>

              {/* Feature Card 5 - Specialized */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-2 md:row-span-1 bg-brand-blue p-8 rounded-3xl border border-white/10 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-center text-white"
              >
                <h3 className="text-xl font-bold mb-4">Εξειδικευμένη Υποστήριξη</h3>
                <p className="text-blue-100/60 text-sm mb-6">
                  Κάθε υπόθεση αντιμετωπίζεται ως μοναδική πρόκληση που απαιτεί εξατομικευμένη λύση.
                </p>
                <a href="tel:2321064917" className="inline-flex items-center gap-2 text-white font-bold text-sm hover:translate-x-2 transition-transform">
                  Συζητήστε μαζί μας <ChevronRight size={16} />
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact section */}
        <section id="contact" className="py-24 bg-white relative">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-brand-blue">
                  Επικοινωνία & ραντεβού
                </h2>
                <div className="space-y-10">
                  <div className="flex gap-6">
                    <div className="w-14 h-14 bg-brand-white rounded-2xl flex items-center justify-center text-brand-blue shadow-sm flex-shrink-0">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-blue text-lg mb-1">Η Έδρα μας</h4>
                      <p className="text-brand-grey">Περιστέρη Κωστοπούλου 7, Σέρρες</p>
                      <p className="text-brand-blue font-bold mt-2">Εύκολη πρόσβαση στο κέντρο των Σερρών.</p>
                      <a 
                        href="https://www.google.com/maps/search/?api=1&query=Περιστέρη+Κωστοπούλου+7+Σέρρες" 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-brand-blue text-sm font-bold mt-4 hover:underline"
                      >
                        Οδηγίες Χάρτη <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="w-14 h-14 bg-brand-white rounded-2xl flex items-center justify-center text-brand-blue shadow-sm flex-shrink-0">
                      <Phone size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-blue text-lg mb-1">Τηλέφωνα</h4>
                      <div className="flex flex-col gap-2">
                        <a href="tel:2321064917" className="text-2xl font-bold text-brand-blue hover:text-blue-500 transition-colors tracking-tight">23210 64917</a>
                        <a href="tel:6941456722" className="text-2xl font-bold text-brand-blue hover:text-blue-500 transition-colors tracking-tight">69414 56722</a>
                      </div>
                      <p className="text-brand-grey/60 text-sm mt-2 font-medium uppercase tracking-widest leading-loose">
                        ΑΜΕΣΗ ΑΝΤΑΠΟΚΡΙΣΗ - ΞΕΚΙΝΗΣΤΕ ΤΗ ΣΥΝΕΡΓΑΣΙΑ ΜΑΣ
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="w-14 h-14 bg-brand-white rounded-2xl flex items-center justify-center text-brand-blue shadow-sm flex-shrink-0">
                      <MessageSquare size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-blue text-lg mb-1">Social Proof</h4>
                      <div className="flex items-center gap-1 mb-2">
                        {[1, 2, 3, 4, 5].map(i => (
                          <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                        <span className="ml-2 font-bold text-brand-blue">5/5 Αστέρια</span>
                      </div>
                      <p className="italic text-brand-grey">«Άμεση και συνεχή ενημέρωση - Απόλυτα ευχαριστημένος»</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-brand-white rounded-3xl p-1 items-center justify-center hidden lg:flex"
              >
                <div className="w-full h-full bg-gray-200 rounded-[22px] min-h-[400px] flex items-center justify-center relative overflow-hidden grayscale contrast-125">
                   {/* Placeholder for map - in real app would use Google Maps Embed */}
                   <div className="absolute inset-0 bg-brand-blue/5"></div>
                   <div className="relative z-10 text-center">
                     <MapPin size={48} className="text-brand-blue mb-4 mx-auto" />
                     <p className="font-bold text-brand-blue">Σέρρες, Κωστοπούλου 7</p>
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-blue pt-20 pb-10 text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 border-b border-white/10 pb-16 mb-10">
            <div className="flex flex-col gap-4">
              <Logo />
              <p className="text-blue-200 max-w-sm mt-4">
                Σύγχρονη νομική υπεράσπιση με επίκεντρο τον άνθρωπο και τη συνεχή ενημέρωση.
              </p>
            </div>
            <div className="flex gap-8">
              <div className="flex flex-col gap-3">
                <span className="font-bold text-blue-300 text-xs uppercase tracking-widest mb-2">Νομικές Σέρρες</span>
                <span className="text-blue-100/60 text-sm">Αλέξανδρος Καπανδέλης</span>
                <span className="text-blue-100/60 text-sm">Αθηνά Λιόντου</span>
                <span className="text-blue-100/60 text-sm">Δημήτριος Καπανδέλης</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-blue-100/40 text-xs">
              © {new Date().getFullYear()} Δικηγορικό Γραφείο Καπανδέλη - Λιόντου. All rights reserved.
            </p>
            <div className="flex gap-6 text-blue-100/40 text-xs font-bold uppercase tracking-widest">
              <span>Privacy Policy</span>
              <span>Legal Notice</span>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp/Call Floating Action */}
      <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4">
        <motion.a 
          href="tel:2321064917"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-16 h-16 bg-white text-brand-blue rounded-full shadow-2xl flex items-center justify-center border border-gray-100"
        >
          <Phone size={32} />
        </motion.a>
      </div>
    </div>
  );
}
