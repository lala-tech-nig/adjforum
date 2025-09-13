"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * ADJ FORUM — Single-file preview page
 * - Next.js (app/page.js)
 * - TailwindCSS + Framer Motion
 * - Pure JavaScript (no TypeScript)
 * - Remote images (Unsplash) so the page previews without local assets
 *
 * How to preview:
 * 1. Create a Next.js app and install Tailwind CSS and framer-motion.
 * 2. Replace `app/page.js` with this file and run `npm run dev`.
 * 3. Ensure your globals.css imports a font (Inter or Poppins) and Tailwind directives.
 */

const BRAND = { orange: "#ff6a00", white: "#ffffff", black: "#0b0b0b" };

const SLIDES = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1520975910036-7f83f0c6b9b6?q=80&w=1600&auto=format&fit=crop",
    title: "Unite — Mobilize — Empower",
    subtitle: "Join ADJ FORUM to be part of the change in our community",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1508385082359-f3a7a0e0d9f3?q=80&w=1600&auto=format&fit=crop",
    title: "Community First",
    subtitle: "Grassroots initiatives that deliver real results",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1600&auto=format&fit=crop",
    title: "Youth & Leadership",
    subtitle: "Empowering young voices for tomorrow",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop",
    title: "Volunteer & Act",
    subtitle: "Get hands-on with local projects and campaigns",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1600&auto=format&fit=crop",
    title: "Stand Together",
    subtitle: "Strength in unity — ADJ FORUM",
  },
];

const MEMBERS = [
  { id: 1, name: "Aisha Ade", position: "Founder", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop" },
  { id: 2, name: "John Obi", position: "Secretary", img: "https://images.unsplash.com/photo-1531123414780-f6a8f0d0e5d8?q=80&w=800&auto=format&fit=crop" },
  { id: 3, name: "Rachel Kam", position: "Coordinator", img: "https://images.unsplash.com/photo-1545996124-1f1a58b0f3d2?q=80&w=800&auto=format&fit=crop" },
  { id: 4, name: "Bello Musa", position: "Treasurer", img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop" },
  { id: 5, name: "Ngozi Eze", position: "Communications", img: "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=800&auto=format&fit=crop" },
  { id: 6, name: "Emeka Uzo", position: "Organizer", img: "https://images.unsplash.com/photo-1545995947-1b5a8a3f0d6b?q=80&w=800&auto=format&fit=crop" },
  { id: 7, name: "Fatima Bello", position: "Events", img: "https://images.unsplash.com/photo-1541534401786-3f4a4c7f5b7e?q=80&w=800&auto=format&fit=crop" },
  { id: 8, name: "Samuel Okon", position: "Volunteer Lead", img: "https://images.unsplash.com/photo-1541753866388-0b4d3b8a7e4f?q=80&w=800&auto=format&fit=crop" },
  { id: 9, name: "Lilian Mark", position: "Policy", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop" },
  { id: 10, name: "Ibrahim Sani", position: "Media", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop" },
  { id: 11, name: "Grace Nwosu", position: "Logistics", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop" },
  { id: 12, name: "Prince Ade", position: "Strategy", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop" },
];

const EVENTS = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  title: `ADJ Forum Rally ${i + 1}`,
  description: `Memories from Rally ${i + 1}`,
  cover: `https://images.unsplash.com/photo-1542326237-94b6f3a9b0f3?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=${i}`,
  photos: [
    `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=${i}a`,
    `https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=${i}b`,
    `https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=${i}c`,
  ],
}));

/* ---------- Reusable small components ---------- */
function IconButton({ children, onClick, className = "" }) {
  return (
    <button onClick={onClick} className={`p-2 rounded-full shadow-sm bg-white/90 ${className}`}>
      {children}
    </button>
  );
}

/* ---------- Navbar ---------- */
function Navbar({ onOpenMembers }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 w-full z-40">
      <div className="backdrop-blur bg-white/60 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div style={{ background: `linear-gradient(135deg, ${BRAND.orange}, #ff8a3d)` }} className="h-12 w-12 rounded-full flex items-center justify-center shadow">
              <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1" />
                <path d="M7 12h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div className="font-semibold text-lg" style={{ color: BRAND.black }}>ADJ FORUM</div>
              <div className="text-xs text-gray-500">ADJ ICT CENTER · OLAMBE ROAD</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#home" className="hover:text-orange-600 transition">Home</a>
            <a href="#about" className="hover:text-orange-600 transition">About</a>
            <a href="#events" className="hover:text-orange-600 transition">Upcoming Event</a>
            <a href="#gallery" className="hover:text-orange-600 transition">Gallery</a>
            <button onClick={onOpenMembers} className="px-4 py-2 rounded-full text-white" style={{ background: BRAND.orange }}>Members</button>
            <a href="#register" className="px-4 py-2 border border-orange-200 rounded-full text-sm text-orange-600">Register</a>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setOpen((s) => !s)} className="p-2 rounded-md bg-white/90 shadow">
              {open ? "✕" : "☰"}
            </button>
            {open && (
              <div className="absolute right-4 mt-3 bg-white rounded-lg shadow-lg p-4 w-48">
                <a href="#home" className="block py-2">Home</a>
                <a href="#about" className="block py-2">About</a>
                <a href="#events" className="block py-2">Upcoming Event</a>
                <a href="#gallery" className="block py-2">Gallery</a>
                <a href="#register" className="block py-2">Register</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------- Carousel (autoplay + swipe) ---------- */
function Carousel() {
  const [idx, setIdx] = useState(0);
  const len = SLIDES.length;
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => setIdx((i) => (i + 1) % len), 4500);
    return () => clearInterval(timerRef.current);
  }, [len]);

  function go(n) {
    setIdx((i) => (n + len) % len);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setIdx((i) => (i + 1) % len), 4500);
  }

  return (
    <section id="home" className="mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-2xl overflow-hidden shadow-lg h-[70vh] bg-black">
          {SLIDES.map((s, i) => (
            <AnimatePresence key={s.id}>
              {i === idx && (
                <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="absolute inset-0">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center">
                    <div className="max-w-3xl ml-10 p-6 rounded backdrop-blur-sm bg-white/5">
                      <motion.h2 initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-4xl md:text-5xl font-extrabold text-white">{s.title}</motion.h2>
                      <motion.p initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.35 }} className="mt-4 text-lg text-white/90">{s.subtitle}</motion.p>
                      <div className="mt-6 flex gap-3">
                        <a href="#register" className="px-4 py-2 rounded-full font-semibold" style={{ background: BRAND.orange, color: BRAND.white }}>Join Us</a>
                        <a href="#about" className="px-4 py-2 rounded-full border border-white/20 text-white">Learn more</a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          ))}

          {/* controls */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <IconButton onClick={() => go(idx - 1)}>&larr;</IconButton>
          </div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <IconButton onClick={() => go(idx + 1)}>&rarr;</IconButton>
          </div>

          {/* dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {SLIDES.map((_, i) => (
              <button key={i} onClick={() => go(i)} className={`w-3 h-3 rounded-full ${i === idx ? "bg-white" : "bg-white/50"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="rounded-2xl overflow-hidden shadow-lg h-80">
          <img src="https://images.unsplash.com/photo-1520975910036-7f83f0c6b9b6?q=80&w=1200&auto=format&fit=crop" alt="About" className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="text-3xl font-bold" style={{ color: BRAND.black }}>About ADJ FORUM</h3>
          <p className="mt-4 text-gray-700">ADJ FORUM is a political support group dedicated to empowering citizens, advocating for sustainable policies, and mobilizing grassroots initiatives to improve local communities.</p>

          <div className="mt-6 grid grid-cols-1 gap-4">
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <h4 className="font-semibold">Mission</h4>
              <p className="text-gray-600 mt-2">To mobilize citizens, promote civic engagement and support policies that foster social justice and inclusive development.</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <h4 className="font-semibold">Vision</h4>
              <p className="text-gray-600 mt-2">A thriving, participatory democracy where every voice contributes to shaping the future of our communities.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Members preview + modal ---------- */
function Members({ onOpenAll }) {
  return (
    <section id="members" className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold">Our Members</h3>
          <button onClick={onOpenAll} className="px-4 py-2 rounded-full text-white" style={{ background: BRAND.orange }}>See full members</button>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {MEMBERS.slice(0, 3).map((m) => (
            <motion.div whileHover={{ scale: 1.02 }} key={m.id} className="rounded-2xl overflow-hidden bg-white shadow">
              <img src={m.img} alt={m.name} className="w-full h-56 object-cover" />
              <div className="p-4">
                <div className="font-semibold">{m.name}</div>
                <div className="text-sm text-gray-600">{m.position}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FullMembersModal({ onClose }) {
  const [page, setPage] = useState(1);
  const perPage = 12; // 4 cols x 3 rows
  const pages = Math.ceil(MEMBERS.length / perPage);
  const slice = MEMBERS.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 p-6 flex items-start justify-center overflow-auto">
      <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white w-full max-w-6xl rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <h4 className="text-xl font-bold">All Members</h4>
          <div className="flex items-center gap-3">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1 border rounded">Prev</button>
            <span>Page {page} / {pages}</span>
            <button onClick={() => setPage((p) => Math.min(pages, p + 1))} className="px-3 py-1 border rounded">Next</button>
            <button onClick={onClose} className="px-3 py-1 bg-red-500 text-white rounded">Close</button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {slice.map((m) => (
            <div key={m.id} className="rounded-2xl overflow-hidden shadow">
              <img src={m.img} alt={m.name} className="w-full h-40 object-cover" />
              <div className="p-3">
                <div className="font-semibold">{m.name}</div>
                <div className="text-sm text-gray-600">{m.position}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- Events gallery + modal ---------- */
function EventsGallery() {
  const [selected, setSelected] = useState(null);
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="gallery" className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold">Event Gallery</h3>
          <button onClick={() => setShowMore((s) => !s)} className="px-3 py-2 rounded-md border">{showMore ? 'Show Less' : 'View more events'}</button>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {(showMore ? EVENTS : EVENTS.slice(0, 3)).map((ev) => (
            <motion.div key={ev.id} whileHover={{ scale: 1.02 }} onClick={() => setSelected(ev)} className="rounded-2xl overflow-hidden shadow-lg cursor-pointer bg-white">
              <img src={ev.cover} alt={ev.title} className="w-full h-52 object-cover" />
              <div className="p-4">
                <div className="font-semibold">{ev.title}</div>
                <div className="text-sm text-gray-600 mt-2">{ev.description}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {selected && <EventModal event={selected} onClose={() => setSelected(null)} />}
      </div>
    </section>
  );
}

function EventModal({ event, onClose }) {
  const [i, setI] = useState(0);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 p-6 flex items-center justify-center">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-4xl rounded-2xl overflow-hidden shadow-lg">
        <div className="flex items-center justify-between p-4 border-b">
          <h4 className="font-bold">{event.title}</h4>
          <div className="flex items-center gap-2">
            <button onClick={() => setI((p) => Math.max(0, p - 1))} className="px-3 py-1 border rounded">Prev</button>
            <button onClick={() => setI((p) => Math.min(event.photos.length - 1, p + 1))} className="px-3 py-1 border rounded">Next</button>
            <button onClick={onClose} className="px-3 py-1 bg-red-500 text-white rounded">Close</button>
          </div>
        </div>
        <div className="p-4">
          <img src={event.photos[i]} alt="photo" className="w-full h-72 object-cover rounded" />
          <p className="mt-3 text-sm text-gray-600">{event.description}</p>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- Registration Form ---------- */
function RegistrationForm() {
  const [form, setForm] = useState({ name: '', address: '', ward: '', email: '', phone: '', house: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();
    // TODO: wire to API
    console.log('register', form);
    setSubmitted(true);
  }

  return (
    <section id="register" className="py-12 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-2xl font-bold">Become a Member</h3>
          <p className="text-sm text-gray-600 mt-2">Fill the form to register as a member of ADJ FORUM.</p>

          {submitted ? (
            <div className="mt-6 p-4 bg-green-50 border rounded">Thank you — registration received.</div>
          ) : (
            <form onSubmit={submit} className="mt-6 grid grid-cols-1 gap-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input required name="name" onChange={change} value={form.name} placeholder="Full name" className="p-3 border rounded" />
                <input name="ward" onChange={change} value={form.ward} placeholder="Ward" className="p-3 border rounded" />
              </div>

              <input name="address" onChange={change} value={form.address} placeholder="Home address" className="p-3 border rounded" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input name="email" type="email" onChange={change} value={form.email} placeholder="Email" className="p-3 border rounded" />
                <input name="phone" onChange={change} value={form.phone} placeholder="Phone number" className="p-3 border rounded" />
              </div>

              <input name="house" onChange={change} value={form.house} placeholder="House address" className="p-3 border rounded" />
              <textarea name="message" onChange={change} value={form.message} placeholder="Why you want to become a member" className="p-3 border rounded h-32" />

              <div className="flex gap-3">
                <button type="submit" className="px-4 py-2 rounded-full font-semibold" style={{ background: BRAND.orange, color: BRAND.white }}>Register</button>
                <button type="reset" onClick={() => setForm({ name: '', address: '', ward: '', email: '', phone: '', house: '', message: '' })} className="px-4 py-2 border rounded">Reset</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="bg-black text-white py-10 mt-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-center gap-3">
            <div style={{ background: `linear-gradient(135deg, ${BRAND.orange}, #ff8a3d)` }} className="h-12 w-12 rounded-full flex items-center justify-center shadow">
              <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1" />
                <path d="M7 12h10" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div className="font-bold">ADJ FORUM</div>
              <div className="text-sm">ADJ ICT CENTER OLAMBE ROAD</div>
            </div>
          </div>
        </div>

        <div>
          <h5 className="font-semibold">Connect</h5>
          <ul className="mt-3 text-sm space-y-2">
            <li>Twitter: @adjforum</li>
            <li>Facebook: ADJ Forum</li>
            <li>Instagram: @adj_forum</li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold">Newsletter</h5>
          <p className="text-sm mt-2">Subscribe — ADJ ICT CENTER OLAMBE ROAD</p>
          <form className="mt-3 flex gap-2">
            <input placeholder="Your email" className="p-2 rounded text-black" />
            <button className="px-3 py-2 rounded" style={{ background: BRAND.orange, color: BRAND.white }}>Subscribe</button>
          </form>
        </div>
      </div>

      <div className="text-center text-sm py-4 border-t border-white/10">© {new Date().getFullYear()} ADJ FORUM — All rights reserved</div>
    </footer>
  );
}

/* ---------- Page (single file) ---------- */
export default function Page() {
  const [membersOpen, setMembersOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar onOpenMembers={() => setMembersOpen(true)} />
      <main className="pt-24">
        <Carousel />
        <About />
        <Members onOpenAll={() => setMembersOpen(true)} />
        {membersOpen && <FullMembersModal onClose={() => setMembersOpen(false)} />}
        <EventsGallery />
        <RegistrationForm />
      </main>
      <Footer />

      {/* small global style for smooth visuals */}
      <style jsx global>{`
        html,body{ -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale; }
      `}</style>
    </div>
  );
}
