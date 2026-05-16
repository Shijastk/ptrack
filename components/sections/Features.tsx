import {
  Boxes,
  BellRing,
  Route,
  Share2,
  ListChecks,
  ShieldCheck,
} from 'lucide-react'
import { ReactNode } from 'react'

const benefits: {
  icon: ReactNode
  title: string
  body: string
}[] = [
  {
    icon: <Boxes strokeWidth={1.5} />,
    title: 'Every courier under one roof',
    body: 'FedEx, UPS, DHL, USPS, Aramex, BlueDart, Delhivery and 3,200+ more — type once, see everything.',
  },
  {
    icon: <BellRing strokeWidth={1.5} />,
    title: 'Alerts that actually fire',
    body: 'Push the moment a label is scanned, a hub is reached, or your driver is two stops out.',
  },
  {
    icon: <Route strokeWidth={1.5} />,
    title: 'Every checkpoint, every scan',
    body: 'Pickup, port-of-entry, customs, last-mile — precise timestamps and locations.',
  },
  {
    icon: <Share2 strokeWidth={1.5} />,
    title: 'Share with one link',
    body: 'A clean live URL anyone can open — over WhatsApp, SMS or email. No app install.',
  },
  {
    icon: <ListChecks strokeWidth={1.5} />,
    title: 'Many parcels, one queue',
    body: 'Active and delivered grouped, searchable, sorted by ETA — never lose an Amazon order again.',
  },
  {
    icon: <ShieldCheck strokeWidth={1.5} />,
    title: 'Free. No card. No data sold.',
    body: 'No subscription, no upsells, no third-party brokers reading your shipping habits.',
  },
]

export const Features = () => {
  return (
    <>
    </>
    // <section
    //   className="relative bg-[#0B0E14] px-6 py-24 text-white"
    //   id="features"
    //   aria-labelledby="features-title"
    // >
    //   <div className="mx-auto max-w-[1100px]">
    //     <div className="mx-auto max-w-[680px] text-center">
    //       <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/60">
    //         What you get
    //       </div>
    //       <h2
    //         id="features-title"
    //         className="mt-5 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px]"
    //       >
    //         Built for the person waiting,
    //         <br />
    //         <span className="text-white/40">not the warehouse.</span>
    //       </h2>
    //     </div>

    //     <ul
    //       className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[14px] border border-white/[0.08] bg-white/[0.06] md:grid-cols-3"
    //       role="list"
    //     >
    //       {benefits.map((b) => (
    //         <li
    //           key={b.title}
    //           className="group relative bg-[#0B0E14] p-8 transition-colors hover:bg-white/[0.02]"
    //         >
    //           <div className="text-orange [&_svg]:h-7 [&_svg]:w-7">
    //             {b.icon}
    //           </div>
    //           <h3 className="mt-5 text-[16px] font-semibold tracking-tight text-white">
    //             {b.title}
    //           </h3>
    //           <p className="mt-2 text-[13.5px] leading-relaxed text-white/55">
    //             {b.body}
    //           </p>
    //         </li>
    //       ))}
    //     </ul>
    //   </div>
    // </section>
  )
}
