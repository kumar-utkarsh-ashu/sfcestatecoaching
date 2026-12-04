"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_INFO } from "@/data/siteData";
import {
  Calendar,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  Radio,
  ExternalLink,
  Award
} from "lucide-react";
import { TriangularMotif } from "@/components/TriangularMotif";
import { BookingModal } from "@/components/BookingModal";
import { AudioPlayer } from "@/components/AudioPlayer";

export default function AboutSFCEstatePage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Hero Header */}
      <section className="bg-gradient-to-r from-brand-navy via-brand-navy-light to-brand-slate text-white py-16 px-4 sm:px-8 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="inline-flex items-center space-x-2 bg-brand-orange/20 text-brand-orange px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-brand-orange/30">
            <TriangularMotif size="sm" variant="orange" direction="right" />
            <span>Mission, Values & Leadership</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            About SFC Estate Coaching
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed mb-8">
            Our only interest is creating a personalized plan for the potential donor that works for them, their loved ones and any charity they wish to contribute. You will find that interest reflected in our Mission and Core Values. We look forward to helping you and your supporters through the estate coaching process.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact-us"
              className="inline-flex items-center px-6 py-3 rounded-xl font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-hover shadow-lg transition-all"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <button
              onClick={() => setBookingOpen(true)}
              className="inline-flex items-center px-6 py-3 rounded-xl font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
            >
              <Calendar className="w-4 h-4 mr-2" />
              <span>Schedule Free Appointment</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Narrative Preserving Exact Content */}
      <section className="py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Hello! from Craig Mellendorf */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="md:col-span-4 md:sticky md:top-28 space-y-4">
              <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <Image
                  src="/assets/craig_mellendorf_new.jpg"
                  alt="Craig Mellendorf, Founder & CEO"
                  fill
                  sizes="(max-width: 768px) 100vw, 350px"
                  className="object-cover object-top"
                />
              </div>

              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
                <div>
                  <h3 className="text-base font-bold text-brand-navy">Craig Mellendorf</h3>
                  <p className="text-xs font-semibold text-brand-orange">
                    Founder, CEO &amp; Certified Gift Planning Professional
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 text-center">
                  <div className="bg-white rounded-lg p-2 border border-slate-200">
                    <div className="text-sm font-extrabold text-brand-navy">1,300+</div>
                    <div className="text-[10px] text-slate-500 font-medium">Families</div>
                  </div>
                  <div className="bg-white rounded-lg p-2 border border-slate-200">
                    <div className="text-sm font-extrabold text-brand-navy">600+</div>
                    <div className="text-[10px] text-slate-500 font-medium">Non-Profits</div>
                  </div>
                  <div className="bg-white rounded-lg p-2 border border-slate-200">
                    <div className="text-sm font-extrabold text-brand-orange">$200M+</div>
                    <div className="text-[10px] text-slate-500 font-medium">Gifts</div>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                  <div className="flex items-center space-x-2">
                    <Award className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                    <span>Founded SFC Estate Coaching (Jan 2015)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>CGPP (2017) &amp; Christian Gift Planner (2018)</span>
                  </div>
                </div>

                <button
                  onClick={() => setBookingOpen(true)}
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-orange hover:bg-brand-orange-hover shadow transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  Schedule Consultation
                </button>
              </div>
            </div>

            <div className="md:col-span-8 space-y-3.5">
              <div>
                <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-orange uppercase tracking-wider mb-1">
                  <TriangularMotif size="sm" variant="orange" direction="right" />
                  <span>Founder's Welcome</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy">
                  Hello!
                </h2>
              </div>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                My name is Craig Mellendorf, Founder, CEO, and Certified Gift Planning Professional with SFC Estate Coaching.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                When I founded SFC Estate Coaching in January of 2015, I saw two very important needs. Individuals and families needed someone to walk alongside them through the estate planning process, and nonprofit organizations needed a way to create lasting financial resources to support their missions. I believed we could meet both needs through one meaningful service.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                What started as a simple idea has grown into something much greater than I could have imagined. We have had the privilege of working with more than 1,300 families, helping them identify over $200 million in future charitable gift intentions benefiting more than 600 nonprofit organizations.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                But as meaningful as those numbers are, it has always been about the families.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                I firmly believe that estate planning should be about taking care of the people you love first. Once that is accomplished, we help you understand the opportunities you have to leave a lasting legacy to the organizations that have made a difference in your life.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                We are not attorneys, financial advisors, or fundraisers. We are estate coaches. Our role is to educate, encourage, and walk alongside families as they make important decisions. We offer suggestions, not recommendations, and every decision remains theirs.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Today, through our growing national franchise network, we are expanding our ability to serve individuals, families, churches, schools, universities, healthcare organizations, foundations, and other nonprofit organizations throughout the country.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Although our business continues to grow, our commitment remains the same: to provide a personal, confidential, and meaningful experience for every family we have the privilege of serving.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                I truly enjoy what I do. There is something extremely rewarding about helping families accomplish something they may have been putting off for years, while also creating opportunities to make a difference in the lives of others for generations to come.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Thank you for taking the time to learn more about SFC Estate Coaching. I look forward to the opportunity to serve you.
              </p>
              <div className="pt-2 text-sm text-brand-navy font-semibold">
                <p>Blessings,</p>
                <p className="font-bold">Craig Mellendorf</p>
                <p className="text-xs text-slate-600">Founder &amp; CEO | SFC Estate Coaching</p>
              </div>
            </div>
          </div>

          {/* Our Guiding Compass: Mission, Core Values & Scripture */}
          <div className="bg-slate-50 rounded-2xl p-8 sm:p-12 border border-slate-200 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-orange block mb-1">
                Our Guiding Compass
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mb-4">
                Our Mission
              </h2>
              <blockquote className="text-base sm:text-lg font-medium text-slate-800 italic border-l-4 border-brand-orange pl-4 bg-white p-4 rounded-r-xl border border-slate-200">
                "{SITE_INFO.mission}"
              </blockquote>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 mb-4">
                Our Core Values - Everything we do at SFC Estate Coaching is built upon five core values:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {[
                  { name: "Honesty", desc: "Being truthful and transparent in everything we do." },
                  { name: "Confidentiality", desc: "Respecting and protecting the personal information entrusted to us." },
                  { name: "Empathy", desc: "Understanding that every family and every situation is different." },
                  { name: "Integrity", desc: "Doing what is right, even when no one is watching." },
                  { name: "Encouragement", desc: "Helping families move forward with confidence and peace of mind." }
                ].map((val) => (
                  <div
                    key={val.name}
                    className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm space-y-1.5"
                  >
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-orange flex-shrink-0" />
                      <span className="text-xs font-bold text-brand-navy">{val.name}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{val.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-orange block">
                Our Guiding Scripture
              </span>
              <blockquote className="text-base sm:text-lg font-bold text-brand-navy italic">
                "To act justly and to love mercy and to walk humbly with your God." - Micah 6:8
              </blockquote>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                This verse serves as a personal reminder to me of how we should conduct ourselves, how we should treat others, and how we should approach every opportunity we have to serve.
              </p>
            </div>
          </div>

          {/* Craig Mellendorf Interview & Audio Player */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-xs font-bold text-brand-orange uppercase tracking-wider">
              <Radio className="w-4 h-4 text-brand-orange" />
              <span>Media & Podcasting</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy">
              Craig Mellendorf Interview
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Author Jeff Meyer interviewed Craig on his popular podcast series recently. Check it out to really get to know Craig and his heart for helping others.
            </p>

            <AudioPlayer
              title="Craig Mellendorf Interview with Dr. Dave Borst & Jeff Meyer"
              subtitle="Listen to Craig discuss the principles of Christian gift planning, donor empowerment, and estate coaching."
            />
          </div>

          {/* About Jeff Meyer Section */}
          <div className="bg-slate-50 rounded-2xl p-6 sm:p-10 border border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 flex items-center justify-center space-x-4">
                <div className="relative w-28 h-36 rounded-xl overflow-hidden shadow border border-slate-200">
                  <Image
                    src="/assets/jeff_meyer.jpg"
                    alt="Jeff Meyer, Author"
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div className="relative w-28 h-36 rounded-xl overflow-hidden shadow border border-slate-200">
                  <Image
                    src="/assets/fear_not_book.png"
                    alt="Fear Not, Dream Big & Execute book cover"
                    fill
                    sizes="112px"
                    className="object-contain bg-white"
                  />
                </div>
              </div>

              <div className="md:col-span-8 space-y-3">
                <h3 className="text-xl font-bold text-brand-navy">About Jeff Meyer</h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Jeff is a gifted author, podcaster, and business leader. His book <em>Fear Not, Dream Big &amp; Execute</em> is packed with life lessons and tools. Full of actionable exercises, this must-have tool kit is much more than information ABOUT dreams and their pursuit. It will help you focus your dream and change your mind about what you can accomplish.
                </p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Get this must-have resource and launch your dream forward{" "}
                  <a
                    href="https://www.jeffmeyer.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-orange font-bold hover:underline inline-flex items-center"
                  >
                    here <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Bottom CTA Preserving Exact Button */}
          <div className="bg-brand-navy text-white rounded-2xl p-8 sm:p-10 text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold">Connect with SFC Estate Coaching</h2>
            <p className="text-sm text-slate-200 max-w-xl mx-auto">
              We look forward to helping you and your supporters through the estate coaching process.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center px-6 py-3 rounded-xl font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-hover shadow-lg transition-all"
              >
                <span>Contact Us Today</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <button
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center px-6 py-3 rounded-xl font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
              >
                <Calendar className="w-4 h-4 mr-2" />
                <span>Schedule Free Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}

