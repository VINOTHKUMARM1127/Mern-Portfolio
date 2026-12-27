import { memo } from "react";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { TbBrandLinkedin, TbBrandWhatsapp } from "react-icons/tb";
import { usePortfolio } from "../hooks/usePortfolio";
import SectionHeader from "../components/ui/SectionHeader";
import CopyButton from "../components/ui/CopyButton";
import { getMailtoUrl, getWhatsAppUrl } from "../utils/contactUtils";

function ContactSection({ standalone = false }) {
  const { contact, social } = usePortfolio();
  const { email, phone } = contact;
  const channels = [
    { label: "Email", icon: Mail, value: email, href: getMailtoUrl(email), copy: "email address" },
    { label: "Phone", icon: Phone, value: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}`, copy: "phone number" },
    { label: "WhatsApp", icon: TbBrandWhatsapp, value: "Start a chat", href: getWhatsAppUrl(social.whatsapp || phone) },
    { label: "LinkedIn", icon: TbBrandLinkedin, value: "View profile", href: social.linkedin },
  ];

  return (
    <section id="contact" className="section-block" aria-label="Contact options">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader headingLevel={standalone ? "h1" : "h2"} title="Connect with Me" />
        <ul className="contact-panel">
          {channels.map(({ label, icon: Icon, value, href, copy }) => (
            <li key={label} className="contact-channel">
              <a href={href} className="contact-link" target={copy ? undefined : "_blank"} rel={copy ? undefined : "noopener noreferrer"}>
                <span className="contact-channel__icon"><Icon size={19} aria-hidden="true" /></span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{label}</span>
                  <span className="contact-address">{value}</span>
                </span>
                {!copy && <ArrowUpRight className="ml-auto shrink-0 text-brand" size={16} aria-hidden="true" />}
              </a>
              {copy && <CopyButton value={value} label={copy} />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default memo(ContactSection);
