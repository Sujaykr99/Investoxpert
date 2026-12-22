import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
export function Photo({
  name,
  alt = "",
  sizes = "(max-width: 680px) 100vw, 30vw",
}: {
  name: string;
  alt?: string;
  sizes?: string;
}) {
  return (
    <Image
      src={"/images/" + name + ".webp"}
      alt={alt}
      fill
      sizes={sizes}
      className="photo"
    />
  );
}
export function Logo() {
  return (
    <Link href="/" aria-label="InvestoXpert home">
      <Image
        width={145}
        height={63}
        src="/images/logo.webp"
        alt="InvestoXpert"
        className="logo"
      />
    </Link>
  );
}
export function Heading({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
export function Contact({
  label = "Contact Us",
  subject = "Free consultation",
}: {
  label?: string;
  subject?: string;
}) {
  return (
    <a
      className="button"
      href={
        "mailto:info@investoxpert.com?subject=" + encodeURIComponent(subject)
      }
    >
      {label}
      <ArrowRight size={17} />
    </a>
  );
}
