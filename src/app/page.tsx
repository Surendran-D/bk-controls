"use client";

import { FormEvent } from "react";

export default function Home() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Thanks for reaching out to BK Controls. We will contact you soon!");
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      {/* Top nav */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/40">
              BK
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide text-slate-50">
                BK Controls
              </p>
              <p className="text-xs text-slate-400">
                Custom Electrical Panel Solutions
              </p>
            </div>
          </div>
          <div className="hidden gap-6 text-sm font-medium text-slate-200 sm:flex">
            <a href="#services" className="hover:text-emerald-400">
              Services
            </a>
            <a href="#projects" className="hover:text-emerald-400">
              Projects
            </a>
            <a href="#why-us" className="hover:text-emerald-400">
              Why BK Controls
            </a>
            <a href="#contact" className="hover:text-emerald-400">
              Contact
            </a>
          </div>
          <a
            href="https://wa.me/91XXXXXXXXXX?text=Hi%20BK%20Controls%2C%20I%20need%20a%20panel%20quotation"
            target="_blank"
            className="hidden rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-400 sm:inline-flex"
          >
            WhatsApp Now
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.16),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(59,130,246,0.18),_transparent_55%)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-20 pt-12 sm:px-6 sm:pt-20 lg:flex-row lg:items-center lg:px-8">
          <div className="flex-1 space-y-7">
            <span className="inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              Safe · Reliable · Custom-Built
            </span>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
              Custom Electrical Control Panels
              <span className="block text-emerald-400">
                for Homes, Shops & Small Industries
              </span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              BK Controls designs and builds high-quality electrical panel boxes
              tailored to your exact load, layout and safety requirements. From
              residential distribution boards to shop and small industrial
              panels, we deliver clean, organised and future-ready solutions in
              and around Nallampalayam, Coimbatore.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-400"
              >
                Get a Free Quote
              </a>
              <a
                href="tel:+91XXXXXXXXXX"
                className="text-sm font-medium text-slate-200 underline-offset-4 hover:text-emerald-300 hover:underline"
              >
                Call BK Controls
              </a>
            </div>
            <div className="flex flex-wrap gap-6 pt-3 text-xs text-slate-300 sm:text-sm">
              <div>
                <p className="font-semibold text-slate-100">10+ Years</p>
                <p className="text-slate-400">Panel design experience</p>
              </div>
              <div>
                <p className="font-semibold text-slate-100">On‑site Survey</p>
                <p className="text-slate-400">We measure before we build</p>
              </div>
              <div>
                <p className="font-semibold text-slate-100">Branded Parts</p>
                <p className="text-slate-400">Schneider, L&T, Siemens, etc.</p>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="flex-1">
            <div className="relative mx-auto max-w-md rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-5 shadow-[0_0_80px_rgba(16,185,129,0.35)]">
              <div className="flex items-center justify-between pb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  BK Controls Panel
                </p>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold text-emerald-300">
                  Load Balanced
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 rounded-2xl bg-slate-950/60 p-3 ring-1 ring-slate-800">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex h-10 items-center justify-center rounded-md border border-slate-800 bg-slate-900/80"
                  >
                    <div className="h-6 w-3 rounded bg-emerald-400/90 shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap justify-between gap-3 text-[11px] text-slate-300">
                <p>MCBs grouped by load type</p>
                <p className="text-emerald-300">
                  Overload & short‑circuit protection
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="border-t border-slate-800 bg-slate-950/60"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
                Services we provide
              </h2>
              <p className="mt-1 max-w-xl text-sm text-slate-400 sm:text-base">
                End‑to‑end panel solutions from site survey and design to
                fabrication, wiring, testing and installation.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm shadow-slate-950/60 transition hover:border-emerald-500/60 hover:shadow-emerald-500/25">
              <h3 className="text-sm font-semibold text-slate-50 sm:text-base">
                Residential Distribution Boards
              </h3>
              <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                Neat, labelled DBs for apartments, villas and independent
                houses. Proper separation of lighting, power, AC and heavy
                loads.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                <li>• Single / three‑phase panels</li>
                <li>• ELCB / RCCB integration</li>
                <li>• Surge protection device (SPD) options</li>
              </ul>
            </div>

            <div className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm shadow-slate-950/60 transition hover:border-emerald-500/60 hover:shadow-emerald-500/25">
              <h3 className="text-sm font-semibold text-slate-50 sm:text-base">
                Shop & Commercial Panels
              </h3>
              <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                Compact, high‑capacity panels for shops, showrooms, restaurants
                and small industrial units with future expansion in mind.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                <li>• Load study & balancing</li>
                <li>• Metering & indication lamps</li>
                <li>• Feeder segregation for critical loads</li>
              </ul>
            </div>

            <div className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm shadow-slate-950/60 transition hover:border-emerald-500/60 hover:shadow-emerald-500/25">
              <h3 className="text-sm font-semibold text-slate-50 sm:text-base">
                Upgrades, Retrofits & Maintenance
              </h3>
              <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                Replace old fuse boxes and unsafe wiring with modern breaker
                panels, without disturbing your daily operations.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                <li>• Rewiring & ferruling</li>
                <li>• Thermal & safety checks</li>
                <li>• Panel cleaning & labelling</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="border-t border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
                Recent installations
              </h2>
              <p className="mt-1 max-w-xl text-sm text-slate-400 sm:text-base">
                A quick look at some of our recent residential and commercial
                panels. Your panel will be designed with the same attention to
                detail.
              </p>
            </div>
            <p className="text-xs text-slate-400 sm:text-sm">
              Photos are placeholders – swap with your real project images.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "2BHK Apartment Main DB",
                subtitle: "12‑way DB · 8 kW load",
                detail: "RCCB, SPD, AC & geyser circuits separated.",
              },
              {
                title: "Retail Shop Panel – Nallampalayam",
                subtitle: "25 kW load",
                detail: "Lighting, AC and signage circuits isolated.",
              },
              {
                title: "Small Workshop Panel – Coimbatore",
                subtitle: "Three‑phase · 32A feeders",
                detail: "Motor starters and emergency stop integration.",
              },
            ].map((p) => (
              <article
                key={p.title}
                className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80"
              >
                <div className="h-32 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.5),_transparent),radial-gradient(circle_at_bottom,_rgba(15,23,42,1),_transparent)]" />
                <div className="border-t border-slate-800 p-4">
                  <h3 className="text-sm font-semibold text-slate-50">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-emerald-300">
                    {p.subtitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{p.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section
        id="why-us"
        className="border-t border-slate-800 bg-slate-950/70"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-start">
            <div>
              <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
                Why customers trust BK Controls
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
                We combine practical on‑site experience with neat workmanship
                and high‑quality components so your electrical system stays safe
                and reliable for years.
              </p>

              <dl className="mt-7 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                    Safety first
                  </dt>
                  <dd className="mt-2 text-xs text-slate-300 sm:text-sm">
                    Correct cable sizing, proper earthing, tight terminations
                    and adherence to local electrical codes in every build.
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                    Transparent pricing
                  </dt>
                  <dd className="mt-2 text-xs text-slate-300 sm:text-sm">
                    Clear bill of materials and labour charges. No hidden
                    surprises after installation.
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                    Clean workmanship
                  </dt>
                  <dd className="mt-2 text-xs text-slate-300 sm:text-sm">
                    Straight wiring, ferrules, labels and colour coding make
                    future service easier and faster.
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                    Support & warranty
                  </dt>
                  <dd className="mt-2 text-xs text-slate-300 sm:text-sm">
                    Post‑installation checks and support. Component warranties
                    as per manufacturer.
                  </dd>
                </div>
              </dl>
            </div>

            {/* Testimonials */}
            <div className="space-y-4 rounded-2xl border border-emerald-500/40 bg-gradient-to-br from-emerald-500/10 via-slate-900 to-slate-950 p-5">
              <h3 className="text-sm font-semibold text-emerald-200">
                Customer feedback
              </h3>
              <div className="space-y-4 text-xs text-slate-100 sm:text-sm">
                <div>
                  <p>
                    “Our old fuse box was a mess. BK Controls redesigned the
                    full panel and now everything is labelled and protected.
                    Highly recommended.”
                  </p>
                  <p className="mt-1 text-[11px] text-emerald-200">
                    – Ramesh, Apartment Owner, Coimbatore
                  </p>
                </div>
                <div>
                  <p>
                    “They suggested a proper panel layout for our shop and
                    balanced the load between AC, lighting and signage. No more
                    frequent tripping.”
                  </p>
                  <p className="mt-1 text-[11px] text-emerald-200">
                    – Priya, Shop Owner, Nallampalayam
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="border-t border-slate-800 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-start">
            <div>
              <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
                Request a free site visit or quotation
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
                Share a few details about your requirement. We’ll get in touch
                to understand your load, visit the site in Nallampalayam or
                nearby Coimbatore areas, and share a clear quotation.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-5"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-200">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-500/0 transition focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-200">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-500/0 transition focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/40"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-200">
                      Location / Area
                    </label>
                    <input
                      type="text"
                      required
                      className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-500/0 transition focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/40"
                      placeholder="e.g. Nallampalayam, Coimbatore"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-200">
                      Requirement type
                    </label>
                    <select
                      className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-500/0 transition focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/40"
                      defaultValue="home"
                    >
                      <option value="home">Home / Apartment Panel</option>
                      <option value="shop">Shop / Commercial Panel</option>
                      <option value="industry">
                        Small Industrial / Workshop Panel
                      </option>
                      <option value="upgrade">
                        Upgrade / Replace Old Panel
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-200">
                    Approximate load / details
                  </label>
                  <textarea
                    rows={4}
                    className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-500/0 transition focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/40"
                    placeholder="Example: 2 BHK flat with 2 ACs, geysers, kitchen appliances. Or: 20 kW shop with 5 AC units and lighting."
                  />
                </div>

                <p className="text-[11px] text-slate-400">
                  You can also share photos of your existing panel directly on
                  WhatsApp after we contact you.
                </p>

                <button
                  type="submit"
                  className="mt-1 w-full rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-400"
                >
                  Submit request
                </button>
              </form>
            </div>

            <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-950/80 p-5 text-sm text-slate-200">
              <div>
                <h3 className="text-sm font-semibold text-slate-50">
                  Direct contact
                </h3>
                <p className="mt-2 text-xs text-slate-300">
                  Phone: <span className="font-semibold">+91 XXXXX XXXXX</span>
                  <br />
                  Email:{" "}
                  <span className="font-semibold">bkcontrols@example.com</span>
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-50">
                  WhatsApp
                </h3>
                <p className="mt-2 text-xs text-slate-300">
                  Tap the button below to start a WhatsApp chat and send us
                  photos of your existing panel or site.
                </p>
                <a
                  href="https://wa.me/91XXXXXXXXXX?text=Hi%20BK%20Controls%2C%20I%20need%20help%20with%20an%20electrical%20panel."
                  target="_blank"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-400"
                >
                  Chat on WhatsApp
                </a>
              </div>

              <div className="border-t border-slate-800 pt-4 text-xs text-slate-400">
                <p>
                  Service areas: Nallampalayam, Coimbatore and surrounding
                  neighbourhoods.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-4 py-5 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} BK Controls. All rights reserved.</p>
          <p>Custom electrical panel design &amp; fabrication.</p>
        </div>
      </footer>
    </main>
  );
}
