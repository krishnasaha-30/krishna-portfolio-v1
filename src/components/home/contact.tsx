import { Mail, MessageCircle, Phone } from "lucide-react";
import { profile } from "@/lib/data";
import { monoLabel } from "@/lib/styles";
import { SocialLinks } from "@/components/social-links";
import { ContactForm } from "@/components/home/contact-form";

export function Contact() {
  const whatsappNumber = profile.whatsapp.replace(/\D/g, "");

  const channels = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      icon: Phone,
      external: false,
    },
    {
      label: "WhatsApp",
      value: profile.whatsapp,
      href: `https://wa.me/${whatsappNumber}`,
      icon: MessageCircle,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl border-t border-line px-6 py-24 md:py-28"
    >
      <p className={monoLabel}>05 — Contact</p>
      <h2 className="mb-10 mt-6 font-display text-[length:clamp(3.25rem,11vw,10rem)] font-extrabold uppercase leading-[0.95] tracking-tighter">
        Let&rsquo;s
        <br />
        <span className="text-accent">talk.</span>
      </h2>

      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div className="space-y-8">
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Have a project, a role or a question? Send me a message using the form or reach out through any channel below — I usually reply within a day.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="inline-block break-all border-b-[3px] border-accent pb-1.5 font-display text-[length:clamp(1.4rem,3.4vw,2.5rem)] font-extrabold tracking-tight transition-colors hover:text-accent"
          >
            {profile.email} ↗
          </a>

          <ul className="grid gap-3 pt-2">
            {channels.map((channel) => {
              const Icon = channel.icon;

              return (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-line-strong bg-surface/40 px-5 py-4 transition-colors hover:border-accent/60 hover:bg-surface/70"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-accent">
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        {channel.label}
                      </span>
                      <span className="block truncate text-[15px] font-semibold">
                        {channel.value}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="font-display text-xl text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="pt-2">
            <p className={`${monoLabel} mb-4`}>Elsewhere</p>
            <SocialLinks />
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
