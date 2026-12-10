import Image from "next/image";
import Icon from "@/components/icon";
import type { Dictionary } from "@/i18n/dictionaries";

const TelegramMockup = ({ m }: { m: Dictionary["bot"]["mock"] }) => (
  <div className="relative mx-auto w-full max-w-[340px]">
    <div aria-hidden="true" className="absolute inset-0 -z-10 scale-110 rounded-full bg-[#2aabee]/25 blur-[80px]" />

    {/* Telefon korpusi */}
    <div className="rounded-[46px] bg-gradient-to-b from-white/25 to-white/5 p-[1.5px] shadow-[0_50px_100px_-30px_var(--color-shade)]">
      <div className="rounded-[44px] bg-[#0b0f19] p-2.5">
        <div className="relative overflow-hidden rounded-[36px] bg-[#0e1621]">
          <div className="absolute top-2 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />

          {/* Chat sarlavhasi */}
          <div className="flex items-center gap-3 bg-[#17212b] px-4 pt-11 pb-3">
            <Icon name="arrow" className="size-4 rotate-180 text-[#6ab3f3]" />
            <span className="grid size-9 place-items-center rounded-full bg-white">
              <Image src="/logo-mark.png" alt="" width={28} height={28} className="size-7" />
            </span>
            <div>
              <p className="text-sm leading-tight font-semibold text-white">{m.name}</p>
              <p className="text-xs text-[#6d7f8f]">{m.status}</p>
            </div>
          </div>

          {/* Xabarlar */}
          <div className="space-y-2.5 bg-[radial-gradient(circle_at_30%_20%,rgba(42,171,238,0.08),transparent_60%)] px-3 py-4">
            {m.messages.map((msg) => (
              <div key={msg.time} className="max-w-[92%] rounded-2xl rounded-bl-md bg-[#182533] px-3.5 py-2.5 shadow-sm">
                <p className="text-[13px] font-semibold text-white">
                  {msg.icon} {msg.title}
                </p>
                {msg.lines.map((line) => (
                  <p key={line} className="text-[12.5px] leading-snug text-[#d5dde6]">
                    {line}
                  </p>
                ))}
                <p className="mt-1 text-right text-[10px] text-[#6d8299]">{msg.time}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 bg-[#17212b] px-3 py-3">
            <div className="h-8 flex-1 rounded-full bg-[#0e1621]" />
            <span className="grid size-8 place-items-center rounded-full bg-[#2aabee] text-white">
              <Icon name="send" className="size-4" />
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default TelegramMockup;
