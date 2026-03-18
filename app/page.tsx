"use client";

import { motion } from "framer-motion";
import { Camera, Instagram, ArrowUpRight } from "lucide-react";

const imageMap = {
  car01: "/images/car/car1.jpg",
  car02: "/images/car/car2.jpg",
  car03: "/images/car/car3.jpg",
  car04: "/images/car/car4.jpg",
  car05: "/images/car/car5.jpg",
  car06: "/images/car/car6.jpg",

  event01: "/images/event/event1.jpg",
  event02: "/images/event/event2.jpg",
  event03: "/images/event/event3.jpg",
  event04: "/images/event/event4.jpg",

  moto01: "/images/motorcycle/moto1.jpg",
  moto02: "/images/motorcycle/moto2.jpg",
  moto03: "/images/motorcycle/moto3.jpg",
  moto04: "/images/motorcycle/moto4.jpg",
  moto05: "/images/motorcycle/moto5.jpg",
  moto06: "/images/motorcycle/moto6.jpg",
  moto07: "/images/motorcycle/moto7.jpg",
  moto08: "/images/motorcycle/moto8.jpg",

  track01: "/images/track/track1.jpg",
  track02: "/images/track/track2.jpg",
  track03: "/images/track/track3.jpg",
  track04: "/images/track/track4.jpg",
  track05: "/images/track/track5.jpg",
  track06: "/images/track/track6.jpg",
  track07: "/images/track/track7.jpg",
  track08: "/images/track/track8.jpg",
  track09: "/images/track/track9.jpg",
};

const gallery = [
  { title: "Late Braking", category: "Track", image: imageMap.track01 },
  { title: "Red Apex", category: "Track", image: imageMap.track02 },
  { title: "Fast Sweep", category: "Track", image: imageMap.track03 },
  { title: "Track Texture", category: "Track", image: imageMap.track04 },
  { title: "Race Line", category: "Track", image: imageMap.track05 },
  { title: "Exit Speed", category: "Track", image: imageMap.track06 },
  { title: "Long Radius", category: "Track", image: imageMap.track07 },
  { title: "Weekend Pace", category: "Track", image: imageMap.track08 },
  { title: "Surface Detail", category: "Track", image: imageMap.track09 },

  { title: "CT5 BW", category: "Car", image: imageMap.car01 },
  { title: "Miata", category: "Car", image: imageMap.car02 },
  { title: "720S", category: "Car", image: imageMap.car03 },
  { title: "GT3", category: "Car", image: imageMap.car04 },
  { title: "Roma", category: "Car", image: imageMap.car05 },
  { title: "Track Ready", category: "Car", image: imageMap.car06 },

  { title: "Yamaha R1", category: "Motorcycle", image: imageMap.moto01 },
  { title: "Corner Entry", category: "Motorcycle", image: imageMap.moto02 },
  { title: "Panning Shot", category: "Motorcycle", image: imageMap.moto03 },
  { title: "Lean Angle", category: "Motorcycle", image: imageMap.moto04 },
  { title: "Track Exit", category: "Motorcycle", image: imageMap.moto05 },
  { title: "Say “Cheese”", category: "Motorcycle", image: imageMap.moto06 },
  { title: "Fast Sweep", category: "Motorcycle", image: imageMap.moto07 },
  { title: "Race Number", category: "Motorcycle", image: imageMap.moto08 },

  { title: "Paddock", category: "Event", image: imageMap.event01 },
  { title: "Pit Lane", category: "Event", image: imageMap.event02 },
  { title: "Grid Walk", category: "Event", image: imageMap.event03 },
  { title: "Race Weekend", category: "Event", image: imageMap.event04 },
];

const categories = ["Track", "Car", "Motorcycle", "Event"];

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.06),transparent_25%),radial-gradient(circle_at_85%_10%,rgba(180,20,20,0.16),transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-6 md:px-8 lg:px-10">
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
                <Camera className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium">JJ Luo</p>
                <p className="text-xs text-white/45">Motorsport Photography</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="#work"
                className="hidden text-sm text-white/70 transition hover:text-white md:inline"
              >
                Work
              </a>
              <a
                href="https://www.instagram.com/eleven11.y/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10"
              >
                Instagram
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.header>

        <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-white/60">
              Trackside
            </div>

            <h1 className="max-w-xl text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
              Motorsport photography with motion first.
            </h1>

            <p className="max-w-md text-sm leading-7 text-white/60 md:text-base">
              Cars, bikes, and race weekend moments.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#work"
                className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-white/90"
              >
                View gallery
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-red-500/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3">
              <img
                src={imageMap.track04}
                alt="JJ Luo hero"
                className="h-[34rem] w-full rounded-[1.4rem] object-cover md:h-[42rem]"
              />
            </div>
          </motion.div>
        </section>

        <section id="work" className="pt-20">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                Selected Work
              </p>
            </div>
          </div>

          <div className="space-y-14">
            {categories.map((category) => {
              const items = gallery.filter((item) => item.category === category);

              return (
                <div key={category} className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {category}
                    </h3>
                    <span className="text-sm text-white/40">
                      {items.length} photos
                    </span>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {items.map((item, index) => (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.42, delay: index * 0.04 }}
                        className="group"
                      >
                        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-[20rem] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                          />
                        </div>

                        <div className="pt-3">
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <h4 className="text-lg font-medium">{item.title}</h4>
                              <p className="text-sm text-white/45">{item.category}</p>
                            </div>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-white/35" />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="pt-16">
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg font-medium">JJ Luo</p>
              <p className="text-sm text-white/50">Motorsport Photography</p>
            </div>

            <a
              href="https://www.instagram.com/eleven11.y/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
            >
              Instagram
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}