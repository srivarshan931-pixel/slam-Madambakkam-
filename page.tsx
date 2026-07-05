"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import { ShieldCheck, Heart, Sparkles, Star } from "lucide-react";
import { submitPassRequest } from "./actions";

export default function Home() {
  const [activeVideo, setActiveVideo] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [contactData, setContactData] = useState({ name: "", phone: "", email: "", program: "General Gym membership" });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactData.name || !contactData.phone) return;

    setLoading(true);
    setSubmitError(null);

    try {
      const result = await submitPassRequest(contactData);
      
      if (!result.success) {
        throw new Error(result.error || "Failed to submit request.");
      }

      setFormSubmitted(true);
    } catch (err: any) {
      console.error("Webhook submission error:", err);
      setSubmitError(err.message || "Failed to submit request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const programs = [
    {
      title: "Strength & Conditioning",
      desc: "Develop explosive power and lean muscle mass using world-class lifting racks, dumbbells up to 50kg, and expert coaching guidelines.",
      image: "🏋️‍♂️",
    },
    {
      title: "45-Day Weight Loss Challenge",
      desc: "Our legendary transformation boot camp! Personal diet charts, custom progress mapping, and everyday accountability to help you shed fat quickly.",
      badge: "Most Popular",
      image: "🔥",
    },
    {
      title: "HIIT & Functional Training",
      desc: "High-intensity metabolic conditioning circuits, kettlebell drills, and rope work to supercharge your stamina and core stability.",
      image: "⚡",
    },
    {
      title: "Personal Coaching (PT)",
      desc: "Get 1-on-1 private attention from certified instructors like Arvind Sir to correct your forms, break plateaus, and hit targets.",
      image: "📋",
    },
  ];

  const testimonials = [
    {
      name: "Sathiesh Arunachalam",
      role: "45-Day Challenge Member",
      rating: 5,
      text: "I joined the 45-day fitness challenge at SLAM Fitness starting at 136.9 kg and successfully finished at 121.8 kg, reducing a total of 15.10 kg. This transformation truly changed my lifestyle and mindset. Highly recommend coach Arvind Sir and the team!",
    },
    {
      name: "P Hemalatha",
      role: "Weight Loss Program",
      rating: 5,
      text: "Had an amazing experience at SLAM! Special thanks to Arvind Sir for coaching and motivating me throughout the 45 days weight loss program. His guidance, support, and encouragement really helped me stay consistent and focused.",
    },
    {
      name: "KNC Talkies",
      role: "Transformation Challenge",
      rating: 5,
      text: "Outstanding Transformation Journey at SLAM Fitness! I joined the 45-day challenge, and the results have been phenomenal. The trainers are friendly, push you to reach your goals, and keep the environment highly motivating.",
    },
  ];

  return (
    <div className="relative min-h-screen selection:bg-brand-red selection:text-zinc-950" id="hero">
      <Navbar />

      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image / Placeholder Video Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/gym_reception.png"
            alt="SLAM Fitness Madambakkam Luxury Interior"
            fill
            className="object-cover opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-zinc-950/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6 pt-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-brand-red/15 text-brand-red border border-brand-red/30">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-ping"></span>
            Chennai's Premium Fitness Destination
          </span>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none text-zinc-100 font-heading">
            STOP BURNING TOKENS<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-300 to-zinc-500">
              START BURNING FAT
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-400 font-normal leading-relaxed">
            Welcome to SLAM Fitness Madambakkam. Equip yourself with top-tier training modules, certified coaches, and body transformation programs that guarantee results.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-wider text-zinc-950 bg-brand-red hover:bg-brand-red/90 transition-all duration-200 font-heading"
            >
              Start Transformation
            </a>
            <button
              onClick={() => setActiveVideo(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-wider border border-zinc-700 hover:border-brand-red text-zinc-300 hover:text-zinc-100 bg-zinc-900/50 hover:bg-zinc-900 transition-all duration-200 font-heading"
            >
              <svg className="w-4 h-4 mr-2 text-brand-red fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch Video Tour
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 animate-bounce">
          <span className="text-[10px] uppercase font-bold tracking-widest">Scroll Down</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Video Modal Popup */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <div className="relative w-full max-w-4xl aspect-video bg-zinc-900 border border-zinc-800">
            <button
              onClick={() => setActiveVideo(false)}
              className="absolute -top-12 right-0 text-zinc-400 hover:text-zinc-100 text-sm font-semibold uppercase tracking-wider flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Close
            </button>
            {/* Embedded video player layout */}
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="SLAM Fitness Video Tour"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* 2. About / Culture Section */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900/60" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Text details */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-red">Our Philosophy</h2>
              <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-heading leading-tight">
                MORE THAN JUST A GYM. <br />
                A COMMUNITY OF CHAMPIONS.
              </h3>
              <p className="text-zinc-400 leading-relaxed text-base sm:text-lg">
                At SLAM Fitness Madambakkam, we combine high-energy conditioning with heartfelt support. Our spacious unisex gym hosts an incredible range of facilities—including steam rooms, sauna baths, individual locker suites, and Olympic-grade lifting decks.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                Whether your goal is targeted fat loss via our celebrated 45-day challenge, building peak conditioning, or mastering powerlifting forms, you will find your place here under the tutelage of expert personal trainers.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="border-l-2 border-brand-red pl-4 space-y-1">
                  <h4 className="text-3xl font-black font-heading text-zinc-100">550+</h4>
                  <p className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Happy Members</p>
                </div>
                <div className="border-l-2 border-brand-red pl-4 space-y-1">
                  <h4 className="text-3xl font-black font-heading text-zinc-100">4.3 ★</h4>
                  <p className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Google rating</p>
                </div>
              </div>
            </div>

            {/* Showcase Image with mural */}
            <div className="lg:col-span-5 relative h-[380px] sm:h-[450px] border border-zinc-800/80 p-2 bg-zinc-900/40">
              <div className="relative w-full h-full overflow-hidden border border-zinc-800">
                <Image
                  src="/images/zeus_mural.png"
                  alt="SLAM Gym Zeus Wall Mural Artwork"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-brand-red text-zinc-950 p-4 font-heading font-bold uppercase text-xs tracking-wider">
                Featuring the Zeus Mural
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Programs Section */}
      <section className="py-24 bg-zinc-900/20 border-t border-zinc-900" id="programs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-red">Workout Modules</h2>
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-heading">
              Tailored Programs for Serious Results
            </h3>
            <p className="text-zinc-400">
              Our training schemas are built by elite sports scientists and trainers to ensure maximum safety, motivation, and effectiveness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((prog, index) => (
              <div
                key={index}
                className="group relative bg-zinc-950 border border-zinc-800/60 p-8 flex flex-col justify-between hover:border-brand-red/50 transition-all duration-300"
              >
                {prog.badge && (
                  <span className="absolute -top-3 left-6 bg-brand-red text-zinc-950 text-[10px] font-black uppercase tracking-widest px-3 py-1 font-heading">
                    {prog.badge}
                  </span>
                )}
                <div className="space-y-4">
                  <span className="text-4xl block">{prog.image}</span>
                  <h4 className="text-xl font-bold text-zinc-100 font-heading">{prog.title}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">{prog.desc}</p>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-brand-red mt-6 group-hover:text-brand-platinum transition-colors"
                >
                  Inquire Now
                  <svg className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-red">Why Choose Us</h2>
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-heading">
              Our Core Strengths
            </h3>
            <p className="text-zinc-400">
              We provide a balanced ecosystem of high-performance coaching, customized fitness strategies, and post-workout recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Point 1: Licensed Trainers */}
            <div className="bg-zinc-900/30 border border-zinc-800/80 p-8 space-y-4 hover:border-brand-red/30 transition-all duration-300">
              <div className="w-12 h-12 bg-brand-red/10 flex items-center justify-center text-brand-red">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold font-heading text-zinc-100">Licensed Trainers</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Work out safely under certified, first-aid trained fitness coaches who prioritize form, technique, and injury prevention above all else.
              </p>
            </div>

            {/* Point 2: Personalized Care */}
            <div className="bg-zinc-900/30 border border-zinc-800/80 p-8 space-y-4 hover:border-brand-red/30 transition-all duration-300">
              <div className="w-12 h-12 bg-brand-red/10 flex items-center justify-center text-brand-red">
                <Heart className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold font-heading text-zinc-100">Personalized Care</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                No cookie-cutter routines here. Get progress tracking, posture reviews, and nutrition frameworks tailored to your unique biology.
              </p>
            </div>

            {/* Point 3: Calming Environment */}
            <div className="bg-zinc-900/30 border border-zinc-800/80 p-8 space-y-4 hover:border-brand-red/30 transition-all duration-300">
              <div className="w-12 h-12 bg-brand-red/10 flex items-center justify-center text-brand-red">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold font-heading text-zinc-100">Calming Environment</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Wind down after training. Our clean, premium facilities feature individual locker suites, steam rooms, and sauna baths for recovery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Trainers Section */}
      <section className="py-24 bg-zinc-900/10 border-t border-zinc-900" id="trainers">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-red">Elite Coaching</h2>
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-heading">
              Meet The Trainers
            </h3>
            <p className="text-zinc-400">
              Our licensed, experienced trainers are committed to guiding you safely toward your lifestyle and fitness transformations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Trainer 1 */}
            <div className="bg-zinc-950 border border-zinc-800/60 p-6 flex flex-col items-center text-center space-y-4 hover:border-brand-red/30 transition-colors duration-300">
              <div className="w-24 h-24 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center font-heading text-brand-red font-bold text-2xl">
                AS
              </div>
              <div>
                <h4 className="text-lg font-bold text-zinc-100 font-heading">Arvind Sir</h4>
                <p className="text-xs text-brand-red uppercase tracking-wider font-semibold font-heading">Head Trainer</p>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Certified personal trainer with 10+ years of bodybuilding and metabolic transformation experience. Expert in posture restoration and sports nutrition.
              </p>
            </div>

            {/* Trainer 2 */}
            <div className="bg-zinc-950 border border-zinc-800/60 p-6 flex flex-col items-center text-center space-y-4 hover:border-brand-red/30 transition-colors duration-300">
              <div className="w-24 h-24 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center font-heading text-brand-red font-bold text-2xl">
                RK
              </div>
              <div>
                <h4 className="text-lg font-bold text-zinc-100 font-heading">Ramya K.</h4>
                <p className="text-xs text-brand-red uppercase tracking-wider font-semibold font-heading">Senior Fitness Coach</p>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Specialist in functional movement, strength conditioning, and postpartum recovery. Highly client-focused and dedicated to sustainable lifestyle shifts.
              </p>
            </div>

            {/* Trainer 3 */}
            <div className="bg-zinc-950 border border-zinc-800/60 p-6 flex flex-col items-center text-center space-y-4 hover:border-brand-red/30 transition-colors duration-300">
              <div className="w-24 h-24 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center font-heading text-brand-red font-bold text-2xl">
                DM
              </div>
              <div>
                <h4 className="text-lg font-bold text-zinc-100 font-heading">Daniel M.</h4>
                <p className="text-xs text-brand-red uppercase tracking-wider font-semibold font-heading">Functional HIIT Specialist</p>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Certified in high-intensity circuit coaching, agility conditioning, and active injury rehabilitation. Keeps sessions intense, safe, and highly motivating.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section (Additional client stories) */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900" id="social-proof">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-red">Social Proof</h2>
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-heading">
              Client Testimonials
            </h3>
            <p className="text-zinc-400">
              Here is what our members say about our certified coaching team and training care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-zinc-900/30 border border-zinc-800/80 p-8 flex flex-col justify-between hover:border-brand-red/20 transition-all duration-300">
              <div className="space-y-4">
                <div className="flex text-brand-red">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-sm text-zinc-300 italic leading-relaxed">
                  "The active rehabilitation and posture correction guidance at SLAM has been top notch. The trainers helped me gradually build strength after months of stiff back issues."
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center font-heading text-zinc-400 font-bold text-xs">RK</div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-200">Dr. Rajesh Kumar</h4>
                  <p className="text-[10px] text-zinc-500 font-medium">Orthopedic Surgeon</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-zinc-900/30 border border-zinc-800/80 p-8 flex flex-col justify-between hover:border-brand-red/20 transition-all duration-300">
              <div className="space-y-4">
                <div className="flex text-brand-red">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-sm text-zinc-300 italic leading-relaxed">
                  "I was experiencing constant shoulder stiffness. The trainers designed a personalized mobility routine that got me pain-free in four sessions while improving my posture."
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center font-heading text-zinc-400 font-bold text-xs">MK</div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-200">Meera Krishnan</h4>
                  <p className="text-[10px] text-zinc-500 font-medium">Software Architect</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-zinc-900/30 border border-zinc-800/80 p-8 flex flex-col justify-between hover:border-brand-red/20 transition-all duration-300">
              <div className="space-y-4">
                <div className="flex text-brand-red">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-sm text-zinc-300 italic leading-relaxed">
                  "A truly premium, clean environment. The trainers are highly experienced, focused, and design programs matching one's exact recovery requirements."
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center font-heading text-zinc-400 font-bold text-xs">SD</div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-200">Captain Sunil Dev</h4>
                  <p className="text-[10px] text-zinc-500 font-medium">Retired Defense Personnel</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Gallery Section */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900" id="gallery">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-red">Gym Showcase</h2>
              <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-heading">
                Step Inside the Studio
              </h3>
            </div>
            <p className="max-w-md text-zinc-400 text-sm">
              Our gym features premium imported gear, high-energy LED lighting setups, and the legendary hand-painted Greek deity wall mural.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Gallery Item 1 */}
            <div className="group relative h-[350px] overflow-hidden border border-zinc-800 bg-zinc-900">
              <Image
                src="/images/hero_gym.png"
                alt="SLAM Fitness Madambakkam Studio Interior View"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h4 className="font-heading text-lg font-bold text-zinc-100">Main Workout Deck</h4>
                  <p className="text-xs text-brand-red">Premium equipment and custom lights</p>
                </div>
              </div>
            </div>

            {/* Gallery Item 2 */}
            <div className="group relative h-[350px] overflow-hidden border border-zinc-800 bg-zinc-900">
              <Image
                src="/images/zeus_mural.png"
                alt="Zeus wall artwork at SLAM Fitness Adambakkam"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h4 className="font-heading text-lg font-bold text-zinc-100">Zeus Wall Mural</h4>
                  <p className="text-xs text-brand-red">Hand-painted motivative art deck</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section className="py-24 bg-zinc-900/10 border-t border-zinc-900" id="testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-red">Success Stories</h2>
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-heading">
              Stories from our transformations
            </h3>
            <p className="text-zinc-400">
              Read real Google Reviews from members who achieved their health targets with coach Arvind Sir and the team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <div
                key={index}
                className="bg-zinc-950 border border-zinc-800/80 p-8 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="space-y-4">
                  <div className="flex text-brand-red">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <span key={i} className="text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-sm text-zinc-300 italic leading-relaxed">
                    "{test.text}"
                  </p>
                </div>
                <div className="mt-8 flex items-center space-x-3 pt-4 border-t border-zinc-900/60">
                  <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center font-heading text-zinc-400 font-bold text-sm">
                    {test.name[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-200">{test.name}</h4>
                    <p className="text-xs text-zinc-500 font-medium">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact & Google Map Section */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Form */}
            <div className="lg:col-span-6 bg-zinc-900/30 border border-zinc-800/60 p-8 sm:p-10 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold font-heading text-zinc-100">Claim Your Free Pass</h3>
                <p className="text-sm text-zinc-400">
                  Fill out your name, contact phone number, and preferred program to request a trial.
                </p>
              </div>

              {formSubmitted ? (
                <div className="bg-brand-red/10 border border-brand-red/30 p-6 rounded-none text-center space-y-2">
                  <h4 className="font-heading text-lg font-bold text-brand-red">REQUEST SUBMITTED!</h4>
                  <p className="text-sm text-zinc-300">
                    Thank you {contactData.name}. Coach Arvind Sir or the desk team will phone you shortly at <span className="font-bold text-zinc-100">{contactData.phone}</span>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5">Name</label>
                      <input
                        type="text"
                        required
                        value={contactData.name}
                        onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-850 text-zinc-100 px-4 py-3 text-sm focus:border-brand-red outline-none transition-colors"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={contactData.phone}
                        onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-850 text-zinc-100 px-4 py-3 text-sm focus:border-brand-red outline-none transition-colors"
                        placeholder="Enter mobile number"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5">Email (Optional)</label>
                    <input
                      type="email"
                      value={contactData.email}
                      onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-850 text-zinc-100 px-4 py-3 text-sm focus:border-brand-red outline-none transition-colors"
                      placeholder="name@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5">Select Program</label>
                    <select
                      value={contactData.program}
                      onChange={(e) => setContactData({ ...contactData, program: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-850 text-zinc-400 focus:text-zinc-100 px-4 py-3 text-sm focus:border-brand-red outline-none transition-colors"
                    >
                      <option>General Gym membership</option>
                      <option>45-Day Weight Loss Challenge</option>
                      <option>HIIT & Functional Circuit</option>
                      <option>Personal Coaching (PT)</option>
                      <option>Sports Physiotherapy & Rehab</option>
                      <option>Wellness & Recovery Therapy</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-brand-red text-zinc-950 font-bold uppercase tracking-wider font-heading py-3.5 hover:bg-brand-red/90 transition-all duration-200 disabled:opacity-50"
                  >
                    {loading ? "Submitting..." : "Submit Request"}
                  </button>
                  {submitError && (
                    <p className="text-xs text-red-500 font-bold uppercase mt-2">{submitError}</p>
                  )}
                </form>
              )}
              <p className="text-xs text-zinc-500 mt-4 leading-relaxed border-t border-zinc-800/40 pt-4">
                Note: After you submit, our staff will contact you via phone or email within 24 hours to set up your onboarding session and activate your trial pass.
              </p>
            </div>

            {/* Maps & Info details */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold font-heading text-zinc-100">Madambakkam Branch</h3>
                <p className="text-sm text-zinc-400">
                  Easily accessible branch. Parking spots, steam, and sauna amenities available on site.
                </p>
              </div>

              {/* Embedded interactive Google Map */}
              <div className="relative w-full h-[300px] border border-zinc-800 bg-zinc-900 overflow-hidden">
                <iframe
                  className="absolute inset-0 w-full h-full opacity-80"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.038234381831!2d80.15651407597541!3d12.905231116246327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525fd331b40fb1%3A0xdf17d9cfb77a1142!2sSLAM%20Lifestyle%20and%20Fitness%20Studio%2C%20Madambakkam%20(Best%20GYM%20in%20Madambakkam)!5e0!3m2!1sen!2sin!4v1782296183900!5m2!1sen!2sin"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SLAM Fitness Madambakkam Google Maps Map"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
}
