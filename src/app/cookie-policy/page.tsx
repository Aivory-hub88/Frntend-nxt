import type { Metadata } from "next"
import Navbar from "@/components/home/Navbar"
import Footer from "@/components/Footer"
import { JsonLd, createBreadcrumbList, absoluteUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Cookie Policy for the Aivory AI platform explaining which essential, analytics, advertising, and attribution cookies we use and how to manage your settings.",
  alternates: {
    canonical: "/cookie-policy",
  },
  openGraph: {
    title: "Cookie Policy | Aivory",
    description: "How Aivory uses cookies and how you can control them.",
    url: "/cookie-policy",
  },
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[22px] font-light leading-[1.15] tracking-[-0.02em] text-[#11110f]">
      {children}
    </h2>
  )
}

export default function CookiePolicyPage() {
  const leadClass = "text-black/70 leading-relaxed text-[16px] font-light"
  const strongClass = "text-[#11110f] font-medium"
  const linkClass = "text-[#11110f] underline underline-offset-2 hover:opacity-60 transition-opacity"

  return (
    <div className="flex min-h-screen flex-col bg-[#050505] font-manrope">
      <Navbar />
      <main
        className="flex-1 bg-[#E4E6E8] text-[#11110f]"
        style={{
          fontFamily: "var(--font-manrope), 'Manrope', sans-serif",
          fontWeight: 300,
          background:
            "linear-gradient(to bottom, #050505 0, #050505 64px, #E4E6E8 64px, #E4E6E8 100%)",
        }}
      >
        <JsonLd
          data={createBreadcrumbList([
            { name: "Home", item: absoluteUrl("/") },
            { name: "Cookie Policy", item: absoluteUrl("/cookie-policy") },
          ])}
        />

        <section className="mx-auto max-w-[1480px] px-6 pb-16 pt-40 md:px-12 lg:px-24 md:pb-24 md:pt-52">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/60">
            Policy
          </p>
          <h1 className="mt-5 text-[44px] font-light leading-[1.15] tracking-[-0.02em] md:text-[64px] lg:text-[80px]">
            Cookie Policy
          </h1>
        </section>

        <section className="mx-auto max-w-[1480px] px-6 pb-24 md:px-12 lg:px-24 md:pb-36">
          <div className="max-w-3xl space-y-14">
            <section className="space-y-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/60">
                Last updated: 5 December 2026
              </p>
              <p className={leadClass}>
                We use essential cookies to run Aivory™. With your permission, we also use analytics and advertising cookies to understand how people use our website and to measure and show our ads. Those stay off until you accept them.
              </p>
            </section>

            <section className="space-y-5">
              <SectionTitle>1. What are cookies?</SectionTitle>
              <p className={leadClass}>
                Cookies are small text files stored on your device when you visit a website. They help websites remember who you are, what you&apos;ve done, and what you prefer. Some features also use your browser&apos;s local storage, which works in a similar way.
              </p>
            </section>

            <section className="space-y-5">
              <SectionTitle>2. The cookies we use</SectionTitle>
              <div className="space-y-5">
                <div>
                  <strong className={`${strongClass} block mb-2`}>Essential (always on)</strong>
                  <p className={leadClass}>
                    Sign-in cookies (aivory_access_token, aivory_session_token, aivory_user, aivory_refresh_token) keep you signed in. av_consent remembers your cookie choice for 180 days. Cloudflare, which protects and delivers our website, may set security cookies such as cf_clearance. Our app also keeps workspace data and settings in local storage.
                  </p>
                </div>
                <div>
                  <strong className={`${strongClass} block mb-2`}>Analytics (only if you accept)</strong>
                  <p className={leadClass}>
                    Google Analytics sets _ga and _ga_XYJ0EDEYS8, usually for up to 400 days, to tell visits apart and show us which pages and features are used.
                  </p>
                </div>
                <div>
                  <strong className={`${strongClass} block mb-2`}>Advertising (only if you accept)</strong>
                  <p className={leadClass}>
                    Google Ads sets cookies such as _gcl_au (90 days), and Google&apos;s DoubleClick service may set its own. They are used to measure whether our ads work and to show Aivory ads to past visitors on other websites.
                  </p>
                </div>
                <div>
                  <strong className={`${strongClass} block mb-2`}>Attribution (only if you accept)</strong>
                  <p className={leadClass}>
                    Our own av_attr cookie (90 days) records how you first and most recently found us: campaign tags, the referring website, and the first page you opened. If you create an account, we may save this with it.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-5">
              <SectionTitle>3. Third parties</SectionTitle>
              <p className={leadClass}>
                These providers may process data when you use our website:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-black/70 leading-relaxed text-[16px] font-light">
                <li>Google, for analytics and advertising, only if you accept</li>
                <li>Cloudflare, for delivery, security and cookie-free traffic measurement</li>
                <li>Payment processors, to handle transactions when you buy</li>
              </ul>
              <p className={leadClass}>
                Google handles data under its own terms, described in{" "}
                <a href="https://policies.google.com/technologies/partner-sites" className={linkClass}>how Google uses information from sites that use its services</a>.
              </p>
            </section>

            <section className="space-y-5">
              <SectionTitle>4. Your choices</SectionTitle>
              <div className="space-y-5">
                <div>
                  <strong className={`${strongClass} block mb-2`}>Cookie banner</strong>
                  <p className={leadClass}>
                    When you first visit, you can accept all cookies or reject the non-essential ones. Your choice does not affect your ability to use Aivory™.
                  </p>
                </div>
                <div>
                  <strong className={`${strongClass} block mb-2`}>Change your mind</strong>
                  <p className={leadClass}>
                    Select &quot;Cookie Preferences&quot; in the footer of our website at any time. Rejecting removes the analytics, advertising and attribution cookies stored for aivory.uk. Cookies already set on Google&apos;s own domains can be removed in your browser.
                  </p>
                </div>
                <div>
                  <strong className={`${strongClass} block mb-2`}>Browser settings</strong>
                  <p className={leadClass}>
                    You can also block or delete cookies in your browser. Turning off essential cookies will affect how Aivory™ works.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-5">
              <SectionTitle>5. Your rights under GDPR and UK GDPR</SectionTitle>
              <p className={leadClass}>
                If you&apos;re based in the EU or UK, you have specific rights around how we
                use cookies and the data they collect:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-black/70 leading-relaxed text-[16px] font-light">
                <li>The right to be informed about what cookies Aivory™ uses and why</li>
                <li>The right to withdraw consent at any time, without affecting anything that happened before you withdrew it</li>
                <li>The right to access, correct, or delete personal data collected via cookies</li>
                <li>The right to object to processing based on legitimate interests</li>
              </ul>
              <p className={leadClass}>
                To exercise any of these rights, email us at{" "}
                <a href="mailto:hello@aivory.uk" className={linkClass}>hello@aivory.uk</a>
                . We&apos;ll respond within 7 days.
              </p>
            </section>

            <section className="space-y-5">
              <SectionTitle>6. Changes to this policy</SectionTitle>
              <p className={leadClass}>
                If we make meaningful changes to how Aivory™ uses cookies, we&apos;ll update
                this page and notify you where required. The &quot;last updated&quot; date at
                the top always reflects the current version.
              </p>
            </section>

            <section className="space-y-5">
              <SectionTitle>7. Questions?</SectionTitle>
              <p className={leadClass}>
                Email:{" "}
                <a href="mailto:hello@aivory.uk" className={linkClass}>hello@aivory.uk</a>
                <br />
                Website:{" "}
                <a href="https://aivory.uk/contact" className={linkClass}>aivory.uk/contact</a>
              </p>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}