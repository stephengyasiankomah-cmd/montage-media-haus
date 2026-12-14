import Link from "next/link";
import { ArrowUpRight, Camera, Clapperboard, RadioTower, Palette, Plane, Music2, Building2 } from "lucide-react";

export const services = [
  { slug: "videography", name: "Videography & Film", tag: "FILM PRODUCTION", desc: "Brand films, documentaries, music videos and event coverage.", detail: "From concept development and filming to editing and delivery, we create purposeful visual stories.", icon: Clapperboard },
  { slug: "photography", name: "Photography", tag: "VISUAL STORYTELLING", desc: "Studio portraits, weddings, corporate events, products and occasions.", detail: "Expressive photographs that preserve meaningful moments and present brands at their best.", icon: Camera },
  { slug: "livestreaming", name: "Livestreaming", tag: "LIVE BROADCAST", desc: "Multi-camera live production for churches, conferences and concerts.", detail: "Camera direction, clear audio, graphics and platform delivery for engaging live experiences.", icon: RadioTower },
  { slug: "graphic-design", name: "Graphic Design", tag: "VISUAL COMMUNICATION", desc: "Brand identity, event artwork, social media and promotional materials.", detail: "We translate ideas into strong visual identities and communication materials.", icon: Palette },
  { slug: "drone-services", name: "Drone Services", tag: "AERIAL STORYTELLING", desc: "Aerial photography and video for events and commercial productions.", detail: "A fresh perspective through carefully planned aerial visuals, subject to location permissions.", icon: Plane },
  { slug: "music-production", name: "Music Production", tag: "SOUND & MUSIC", desc: "Music recording, production and audio support.", detail: "Audio production support for artists, programmes, events and media productions.", icon: Music2 },
  { slug: "corporate-production", name: "Corporate Production", tag: "BUSINESS STORIES", desc: "Interviews, conferences and corporate films.", detail: "Professional photography, video and event media for organisations.", icon: Building2 },
  { slug: "event-management", name: "Event Management", tag: "LIVE EXPERIENCES", desc: "Creative planning and media coordination for special events.", detail: "We coordinate the creative and production elements that help events run smoothly and look exceptional.", icon: RadioTower },
];

export function Intro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <section className="intro"><div className="wrap"><small>{eyebrow}</small><h1>{title}</h1><p>{copy}</p></div></section>;
}

export function Grid() {
  return <div className="cards">{services.map((service, index) => {
    const Icon = service.icon;
    return <Link href={"/services/" + service.slug} className="card" key={service.slug}>
      <small>{String(index + 1).padStart(2, "0")} / {service.tag}</small>
      <Icon size={27} aria-hidden="true" />
      <h3>{service.name}</h3>
      <p>{service.desc}</p>
      <b>Explore service <ArrowUpRight size={15} /></b>
    </Link>;
  })}</div>;
}

export function CTA() {
  return <section className="cta"><div className="wrap">
    <small>HAVE A PROJECT IN MIND?</small>
    <h2>Let&apos;s create something<br />remarkable together.</h2>
    <p>Tell us what you are planning. We would love to help bring it to life.</p>
    <Link className="button light" href="/contact">Start a conversation <ArrowUpRight size={16} /></Link>
  </div></section>;
}
