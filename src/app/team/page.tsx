"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Award, GraduationCap, Briefcase, Calendar, ArrowRight, ShieldCheck } from "lucide-react";
import { TriangularMotif } from "@/components/TriangularMotif";
import { BookingModal } from "@/components/BookingModal";

export default function TeamPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Hero Header */}
      <section className="bg-gradient-to-r from-brand-navy via-brand-navy-light to-brand-slate text-white py-16 px-4 sm:px-8 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="inline-flex items-center space-x-2 bg-brand-orange/20 text-brand-orange px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-brand-orange/30">
            <Award className="w-3.5 h-3.5" />
            <span>Leadership & Credentials</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Owner &amp; CEO
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed mb-8">
            Meet Craig Mellendorf, Founder and CEO of SFC Estate Coaching, bringing decades of educational dedication, athletics coaching, and specialized estate planning guidance.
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

      {/* Main Profile & Detailed Bio Preserving Exact Content */}
      <section className="py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Photo & Badges */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <Image
                  src="/assets/craig_mellendorf_new.jpg"
                  alt="Craig Mellendorf of SFC Estate Coaching"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-top"
                />
              </div>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2">
                <div className="flex items-center space-x-2 text-xs font-bold text-brand-navy">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Certified Gift Planning Professional (2017)</span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-bold text-brand-navy">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Christian Gift Planner (2018)</span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-bold text-brand-navy">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Elementary Education Degree, Concordia (1981)</span>
                </div>
              </div>
            </div>

            {/* Complete Bio Copy */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <div className="flex items-center space-x-2 text-xs font-bold text-brand-orange uppercase tracking-wider mb-1">
                  <TriangularMotif size="sm" variant="orange" direction="right" />
                  <span>Profile Overview</span>
                </div>
                <h2 className="text-3xl font-extrabold text-brand-navy">
                  Craig Mellendorf
                </h2>
                <p className="text-sm font-semibold text-brand-slate mt-1">
                  Founder &amp; Chief Executive Officer | Certified Gift Planning Professional | Christian Gift Planner
                </p>
              </div>

              <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-700 leading-relaxed space-y-4">
                <h3 className="text-lg font-bold text-brand-navy">
                  A Lifetime of Educating, Coaching &amp; Serving Others
                </h3>
                <p>
                  Craig's journey to founding SFC Estate Coaching began long before he entered the world of estate planning. Throughout his professional life, his passion has been helping others through education, coaching, and encouragement.
                </p>
                <p>
                  Craig graduated from Concordia College in Seward, Nebraska, in 1981 with a degree in Elementary Education. He spent the next 28 years in Christian education, serving in a variety of teaching, coaching, and leadership positions.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                  <li>
                    <strong>Word of Life Lutheran School, St. Louis, Missouri (1981-1987):</strong> Seventh-grade teacher, athletic director, and coach.
                  </li>
                  <li>
                    <strong>Concordia University (1987-1991):</strong> Instructor in elementary and middle school education, assistant basketball coach, and director of student activities.
                  </li>
                  <li>
                    <strong>Martin Luther High School (1991-2009):</strong> Taught 18 different subjects across six departments, served as Business and Technology Education Department Chair, directed student activities, and coached boys' basketball, girls' basketball, and girls' tennis.
                  </li>
                </ul>
                <p>
                  Following his career in education, Craig continued his passion for coaching by becoming a professional health coach, lifestyle and weight management coach, and personal trainer at the Wisconsin Athletic Club. He also shared his knowledge through appearances on TMJ4's Ask the Expert television segment.
                </p>

                <h3 className="text-lg font-bold text-brand-navy pt-2">
                  The Beginning of a New Chapter
                </h3>
                <p>
                  In January 2013, Craig entered the world of estate and charitable gift planning as a Gift Planning Counselor with Gift Planning Services in Eau Claire, Wisconsin.
                </p>
                <p>
                  It was during this time that he recognized two significant needs. Many individuals and families wanted to complete their estate plans but didn't know where to begin. At the same time, nonprofit organizations were looking for ways to create lasting financial resources to support their missions.
                </p>
                <p>
                  Craig believed there was a way to meet both needs while always putting families first.
                </p>
                <p className="font-semibold text-brand-navy bg-slate-50 p-4 rounded-xl border border-slate-200">
                  On January 1, 2015, he founded SFC Estate Coaching. He went on to earn his Certified Gift Planning Professional designation in January 2017 and his Christian Gift Planner designation in May 2018.
                </p>

                <h3 className="text-lg font-bold text-brand-navy pt-2">
                  From a Simple Idea to a National Vision
                </h3>
                <p>
                  What began as a desire to help families and nonprofit organizations has grown into a nationally expanding business. SFC Estate Coaching has had the privilege of serving more than 1,300 families and helping them identify over $200 million in future charitable gift intentions benefiting more than 600 nonprofit organizations.
                </p>
                <p>
                  In 2026, SFC Estate Coaching entered an exciting new chapter by launching its national franchise program. Craig's vision is to bring the benefits of estate coaching to even more families and nonprofit organizations throughout the country by equipping and training others who share his passion for serving people.
                </p>

                <h3 className="text-lg font-bold text-brand-navy pt-2">
                  Still a Teacher. Still a Coach.
                </h3>
                <p>
                  Although Craig's career has taken him in several different directions, the foundation of what he does has never really changed. He is still a teacher. He is still a coach. And he still finds great joy in helping people accomplish things they may not have thought possible.
                </p>
                <p>
                  Today, rather than coaching from the sidelines of a basketball court or teaching in a classroom, Craig walks alongside families as they make some of the most important decisions of their lives. His philosophy remains simple: Take care of your family first, understand your opportunities, and leave a legacy that reflects what is important to you.
                </p>
                <p>
                  For Craig, SFC Estate Coaching is more than a business. It is an opportunity to serve others and make a lasting difference for generations to come.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setBookingOpen(true)}
                  className="inline-flex items-center px-6 py-3 rounded-xl font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-hover shadow-lg transition-all"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>Book an Appointment with Craig</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}

