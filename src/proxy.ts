import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

// Brauzer tili (Accept-Language) va cookie'ga qaralmaydi:
// tilsiz manzil har doim standart tilga (uz) yo'naltiriladi.
// Foydalanuvchi /ru ni faqat til almashtirgich orqali tanlaydi.
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\..*).*)"],
};
