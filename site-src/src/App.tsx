import { useEffect, useState, type ReactNode } from "react"
import { BlurFade } from "@/components/magicui/blur-fade"
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button"
import { MagicCard } from "@/components/magicui/magic-card"
import { TextReveal } from "@/components/magicui/text-reveal"
import logo from "@/assets/logo-light.webp"

const WHATSAPP = "https://wa.me/966595923889"
const MAIN_ACTION = "راسل على واتساب"

const nav = [
  { href: "#services", label: "الخدمات" },
  { href: "#process", label: "طريقة العمل" },
  { href: "#trust", label: "الترخيص" },
  { href: "#contact", label: "التواصل" },
]

const services = [
  { n: "١", title: "يسعّر عقارك بعد مقارنة السوق", body: "أقارن عروض الحي والعقارات المشابهة لأحدد سعراً يجذب المشتري أو المستأجر دون أن تخسر قيمة عقارك." },
  { n: "٢", title: "يصوّر عقارك ويسوّقه بفيديو", body: "أنتج فيديو عمودياً للعقار وأنشره على إنستغرام وتيك توك ويوتيوب شورتس ليصل إلى جمهور أوسع." },
  { n: "٣", title: "يفاوض المشتري أو المستأجر نيابةً عنك", body: "أستقبل الاستفسارات وأفرز الجادّ منها، وأتفاوض على السعر والشروط حتى تصل إلى اتفاق واضح." },
  { n: "٤", title: "يتابع الصفقة حتى الإغلاق", body: "أرتّب المعاينات والمستندات والتواصل بين الطرفين إلى أن تكتمل الصفقة." },
]

const steps = [
  { title: "ترسل بيانات العقار", body: "الموقع والمساحة والسعر المطلوب وصور العقار، عبر واتساب." },
  { title: "نحدد السعر وخطة التسويق", body: "أعرض عليك السعر المقترح والمنصات التي سننشر عليها." },
  { title: "أنشر الإعلان بالفيديو", body: "أصوّر العقار وأنشره وأتابع الاستفسارات الواردة." },
  { title: "نتفاوض ونغلق الصفقة", body: "أرتّب المعاينات وأتفاوض حتى يتفق الطرفان." },
]

const districts = ["الصفا", "الوفاء", "الرحمانية", "السلامة"]

const social = [
  { label: "انستقرام", href: "https://www.instagram.com/Barqtybe4" },
  { label: "تيك توك", href: "https://www.tiktok.com/@mohammedalialbarq" },
  { label: "يوتيوب", href: "https://www.youtube.com/@BarqAqar1397" },
]

const btnBase =
  "inline-flex min-h-12 items-center justify-center rounded-full border-2 px-8 text-[17px] font-semibold no-underline transition duration-150 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none"
const btnMain = `${btnBase} border-accent bg-accent text-white hover:border-accent-deep hover:bg-accent-deep`

function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-[min(1120px,100%-36px)] md:w-[min(1120px,100%-48px)] ${className}`}>{children}</div>
}

function Head({ title, children, dark }: { title: string; children?: ReactNode; dark?: boolean }) {
  return (
    <div className="mb-10 max-w-[40em]">
      <h2 className="text-[clamp(28px,3.6vw,42px)]">{title}</h2>
      {children && <p className={`mt-3 ${dark ? "text-[#DDE1F0]" : "text-muted"}`}>{children}</p>}
    </div>
  )
}

function HejaziFacade() {
  return (
    <svg viewBox="0 0 400 480" role="img" aria-label="رسم لواجهة بيت حجازي قديم بالروشان الخشبي" className="block h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="lat" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0L12 12M12 0L0 12" stroke="#25294A" strokeWidth="1.2" /></pattern>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CD5C7" /><stop offset="1" stopColor="#DDF3EF" /></linearGradient>
      </defs>
      <rect width="400" height="480" fill="url(#sky)" />
      <circle cx="318" cy="84" r="34" fill="#F2F2ED" />
      <rect x="52" y="60" width="296" height="380" fill="#4FA9B8" />
      <g stroke="#3C93A6" strokeWidth="2"><path d="M52 140h296M52 220h296M52 300h296M52 380h296" /></g>
      {[82, 232].map((y) => (
        <g key={y}>
          {[76, 220].map((x) => (
            <g key={x}>
              <rect x={x} y={y} width="104" height="104" fill="#353B63" />
              <rect x={x + 10} y={y + 12} width="84" height="82" fill="#118AB2" />
              <rect x={x + 10} y={y + 12} width="84" height="82" fill="url(#lat)" />
              <rect x={x - 6} y={y - 10} width="116" height="14" fill="#25294A" />
            </g>
          ))}
        </g>
      ))}
      <path d="M160 440V368a40 40 0 0 1 80 0v72z" fill="#25294A" />
      <path d="M172 440V372a28 28 0 0 1 56 0v68z" fill="#464B71" />
      <rect x="0" y="440" width="400" height="40" fill="#25294A" />
    </svg>
  )
}

export default function App() {
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : ""
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menu])

  return (
    <>
      <a href="#main" className="absolute start-3 -top-16 z-[100] rounded-lg bg-ink px-4 py-2.5 text-white focus:top-3">انتقل إلى المحتوى</a>

      <header className="on-dark sticky top-0 z-50 border-b-[3px] border-teal bg-ink text-paper">
        <Wrap className="flex min-h-[72px] items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 text-[17px] leading-[1.35] font-bold text-inherit no-underline md:text-[19px]">
            <img src={logo} alt="" width={43} height={46} className="h-[46px] w-[43px]" />
            <span>البارقي للوساطة<br />والتسويق العقاري</span>
          </a>
          <nav aria-label="التنقل الرئيسي" className="hidden gap-[26px] md:flex">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="bg-[linear-gradient(#7cd5c7,#7cd5c7)] bg-[length:0_2px] bg-[position:100%_100%] bg-no-repeat py-1 font-medium text-paper no-underline transition-[background-size] duration-300 hover:bg-[length:100%_2px] motion-reduce:transition-none">{l.label}</a>
            ))}
          </nav>
          <a href={WHATSAPP} className={`${btnMain} min-h-11 px-5 text-base max-md:hidden`}>{MAIN_ACTION}</a>
          <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-teal px-4 font-semibold md:hidden" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((m) => !m)}>
            {menu ? "إغلاق" : "القائمة"}
          </button>
        </Wrap>
      </header>

      {menu && (
        <div id="mobile-menu" className="on-dark fixed inset-0 top-[75px] z-40 flex flex-col gap-2 overflow-auto bg-ink p-6 text-paper md:hidden">
          {nav.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenu(false)} className="border-b border-white/15 py-4 text-2xl font-semibold text-paper no-underline">{l.label}</a>
          ))}
          <a href={WHATSAPP} className={`${btnMain} mt-6 w-full`}>{MAIN_ACTION}</a>
        </div>
      )}

      <main id="main">
        {/* 1. Hero */}
        <section id="top" className="flex min-h-[calc(100svh-75px)] items-center py-12 md:py-16">
          <Wrap className="grid items-stretch gap-8 md:grid-cols-[1.05fr_.95fr] md:gap-14">
            <div className="flex flex-col justify-center">
              <BlurFade delay={0.05} duration={0.6} offset={14} direction="up">
                <h1 className="text-[clamp(34px,5vw,58px)] leading-[1.25] font-bold tracking-[-0.01em]">وسيط عقاري مرخّص في جدة</h1>
              </BlurFade>
              <BlurFade delay={0.18} duration={0.6} offset={14} direction="up">
                <span className="mt-5 inline-block self-start rounded-full border border-border bg-white px-4 py-2 font-semibold text-accent">رخصة فال رقم 1100052397</span>
              </BlurFade>
              <BlurFade delay={0.3} duration={0.6} offset={14} direction="up">
                <p className="mt-5 max-w-[34em] text-[19px] text-muted">أساعدك على بيع عقارك أو تأجيره أو شراء عقار جديد: أسعّر بعد مقارنة السوق، أسوّق بالفيديو، وأتفاوض نيابةً عنك حتى الإغلاق.</p>
              </BlurFade>
              <BlurFade delay={0.42} duration={0.6} offset={14} direction="up">
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <a href={WHATSAPP} className={btnMain}>{MAIN_ACTION}</a>
                  <InteractiveHoverButton href="/add-property/">اعرض عقارك</InteractiveHoverButton>
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={0.2} duration={0.8} offset={18} direction="up" className="min-h-[340px] md:min-h-[520px]">
              <div className="h-full min-h-[340px] overflow-hidden rounded-[22px] border border-border md:min-h-[520px]"><HejaziFacade /></div>
            </BlurFade>
          </Wrap>
        </section>

        {/* 2. Services */}
        <section id="services" className="flex min-h-[calc(100svh-75px)] items-center border-y border-border bg-white py-16">
          <Wrap>
            <Head title="الخدمات العقارية">من تسعير العقار إلى توقيع الصفقة، أتولى الخطوات التي تستهلك وقتك وأبقيك على اطلاع في كل مرحلة.</Head>
            <div className="grid gap-5 md:grid-cols-2">
              {services.map((s) => (
                <MagicCard key={s.n} gradientSize={260} gradientColor="#DDF3EF" gradientOpacity={0.9} gradientFrom="#7CD5C7" gradientTo="#118AB2" className="rounded-xl border border-border bg-paper transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none">
                  <article className="p-7">
                    <span className="inline-grid h-10 w-10 place-items-center rounded-full bg-accent text-[17px] font-semibold text-white">{s.n}</span>
                    <h3 className="mt-4 text-[21px]">{s.title}</h3>
                    <p className="mt-2 text-muted">{s.body}</p>
                  </article>
                </MagicCard>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-stretch justify-between gap-5 border-t border-border pt-8 md:flex-row md:items-center">
              <p className="max-w-[34em] text-[19px] leading-relaxed font-semibold">هل لديك عقار تريد بيعه أو تأجيره؟ عبّئ بياناته في نموذج قصير وأتواصل معك.</p>
              <a href="/add-property/" className={`${btnMain} shrink-0`}>اعرض عقارك</a>
            </div>
          </Wrap>
        </section>

        {/* 3. Scroll moment: the one contrasting band */}
        <section aria-label="أسلوب العمل" className="on-dark bg-ink">
          <TextReveal screens={2}>أسعّر بعد مقارنة السوق، وأسوّق عقارك بالفيديو، وأتفاوض نيابةً عنك، وأتابع معك حتى تُغلق الصفقة.</TextReveal>
        </section>

        {/* 4. Process */}
        <section id="process" className="flex min-h-[calc(100svh-75px)] items-center py-16">
          <Wrap>
            <Head title="طريقة العمل">أربع خطوات واضحة من أول رسالة إلى إغلاق الصفقة.</Head>
            <ol className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-accent pt-5">
                  <span aria-hidden="true" className="block text-[46px] leading-none font-bold text-sky">{["١", "٢", "٣", "٤"][i]}</span>
                  <h3 className="mt-3.5 text-xl">{s.title}</h3>
                  <p className="mt-2 text-base text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </Wrap>
        </section>

        {/* 5. Trust */}
        <section id="trust" className="flex min-h-[calc(100svh-75px)] items-center border-t border-border bg-white py-16">
          <Wrap className="grid items-start gap-8 md:grid-cols-2 md:gap-14">
            <div>
              <Head title="مجال العمل في جدة">أعمل في بيع وإيجار العقارات السكنية داخل جدة، ومن الأحياء التي عملت عليها عروضي:</Head>
              <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
                {districts.map((d) => (
                  <li key={d} className="rounded-full border border-border bg-paper px-[18px] py-2 font-medium">{d}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-paper p-8">
              <h3 className="text-[22px]">بيانات الترخيص</h3>
              <dl className="mt-[18px] grid gap-3.5">
                {[
                  ["الاسم", "محمد البارقي"],
                  ["الصفة", "وسيط ومسوّق عقاري مرخّص"],
                  ["رخصة فال رقم", "1100052397"],
                  ["المدينة", "جدة، المملكة العربية السعودية"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[15px] text-muted">{k}</dt>
                    <dd className="m-0 text-xl font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Wrap>
        </section>

        {/* 6. Contact */}
        <section id="contact" className="flex min-h-[calc(100svh-75px)] items-center py-16">
          <Wrap>
            <div className="mx-auto max-w-[36em] text-center">
              <h2 className="text-[clamp(28px,3.6vw,42px)]">تواصل معي لتقييم عقارك</h2>
              <p className="mt-3.5 text-muted">أرسل موقع العقار ونوعه والسعر الذي تتوقعه، وأرد عليك بالخطوة التالية.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                <a href={WHATSAPP} className={btnMain}>{MAIN_ACTION}</a>
                <a href="tel:+966595923889" className={`${btnBase} border-accent text-accent hover:bg-accent hover:text-white`}>اتصل بالرقم</a>
              </div>
              <p dir="ltr" className="mt-5 text-[22px] font-semibold">0595923889</p>
              <ul aria-label="حساباتنا على المنصات" className="m-0 mt-6 flex list-none flex-wrap justify-center gap-2.5 p-0">
                {social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className="inline-flex min-h-11 items-center rounded-full border border-border bg-white px-[18px] font-medium text-ink no-underline transition duration-150 hover:-translate-y-0.5 hover:border-accent motion-reduce:transition-none">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </Wrap>
        </section>
      </main>

      <footer className="on-dark bg-ink py-7 text-[15px] text-[#DDE1F0]">
        <Wrap className="flex flex-wrap justify-between gap-2.5">
          <span>© البارقي للوساطة والتسويق العقاري — جدة</span>
          <span>وسيط عقاري مرخّص برخصة فال رقم 1100052397 باسم محمد البارقي</span>
        </Wrap>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-paper/95 px-4 py-2.5 md:hidden">
        <a href={WHATSAPP} className={`${btnMain} w-full`}>{MAIN_ACTION}</a>
      </div>
      <div className="h-[72px] md:hidden" aria-hidden="true" />
    </>
  )
}
