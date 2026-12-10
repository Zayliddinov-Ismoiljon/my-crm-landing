import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

const Logo = ({ locale, label }: { locale: Locale; label: string }) => (
  <Link href={`/${locale}`} aria-label={label} className="group inline-flex items-center gap-2.5">
    <Image src="/logo-mark.png" alt="" width={40} height={40} priority className="size-10 drop-shadow-[0_4px_14px_rgba(58,109,255,0.45)]" />
    <span className="text-[17px] leading-none font-bold tracking-tight whitespace-nowrap text-fg">
      Markaz <span className="text-brand-300">EDU</span> <span className="text-gold-300">CRM</span>
    </span>
  </Link>
);

export default Logo;
