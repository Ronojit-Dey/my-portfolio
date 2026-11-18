import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How this site collects, uses, and protects visitor information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-container-max mx-auto px-margin-md py-margin-lg">
        <h1 className="font-display text-headline-lg uppercase mb-2">PRIVACY_POLICY</h1>
        <p className="font-mono text-label-mono text-on-surface-variant mb-margin-lg">
          LAST_UPDATED: NOVEMBER_2026
        </p>

        <div className="max-w-3xl space-y-margin-md font-body text-body-md">
          <section>
            <h2 className="font-display text-headline-md uppercase mb-3">Overview</h2>
            <p>
              This is a personal portfolio site operated by Ranajit Dey. This policy explains what
              information is collected when you visit, how it&apos;s used, and who it&apos;s shared
              with. There&apos;s no advertising on this site and your data is never sold.
            </p>
          </section>

          <section>
            <h2 className="font-display text-headline-md uppercase mb-3">Information Collected</h2>
            <p className="mb-3">
              <strong>Contact form:</strong> if you submit the form on this site, your email address
              and message are sent directly to my inbox via Resend, a transactional email provider.
              This information isn&apos;t stored in a database I control — it exists only as an
              email.
            </p>
            <p>
              <strong>Analytics:</strong> this site uses Google Analytics (GA4) and Microsoft Clarity
              to understand how visitors use it. These tools collect standard usage data — pages
              visited, approximate location (derived from IP address, not precise), device and
              browser type, and referral source. Microsoft Clarity additionally records session
              replays (mouse movement, clicks, scrolling) and heatmaps to help me understand
              navigation patterns; form fields are configured to be masked in these recordings.
            </p>
          </section>

          <section>
            <h2 className="font-display text-headline-md uppercase mb-3">How Information Is Used</h2>
            <p>
              Contact form submissions are used solely to respond to your inquiry. Analytics data is
              used only to understand site traffic and improve the site&apos;s design and content —
              it is not used for advertising, and is not linked to your contact form submissions.
            </p>
          </section>

          <section>
            <h2 className="font-display text-headline-md uppercase mb-3">Third-Party Services</h2>
            <p className="mb-3">This site relies on the following third-party services:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Resend</strong> — delivers contact form emails. See{" "}
                <a
                  href="https://resend.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary-container"
                >
                  Resend&apos;s privacy policy
                </a>
                .
              </li>
              <li>
                <strong>Google Analytics (GA4)</strong> — usage analytics. See{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary-container"
                >
                  Google&apos;s privacy policy
                </a>
                .
              </li>
              <li>
                <strong>Microsoft Clarity</strong> — session recording and heatmaps. See{" "}
                <a
                  href="https://privacy.microsoft.com/privacystatement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary-container"
                >
                  Microsoft&apos;s privacy statement
                </a>
                .
              </li>
               <li>
                <strong>OpenFreeMap</strong> — map tiles for the location map. Your browser requests
                map tiles directly from their servers, so they may receive your IP address and
                browser details. The map shows only a general city-level area and never requests
                your device location. See{" "}
                <a
                  href="https://openfreemap.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary-container"
                >
                  openfreemap.org
                </a>
                .
              </li>
              <li>
                <strong>Vercel</strong> — hosting. See{" "}
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary-container"
                >
                  Vercel&apos;s privacy policy
                </a>
                .
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-headline-md uppercase mb-3">Cookies</h2>
            <p>
              GA4 and Microsoft Clarity set cookies to distinguish returning visitors and measure
              usage. These are non-essential analytics cookies — you can block them at any time
              through your browser&apos;s privacy settings or a browser extension, and the site will
              continue to function normally without them.
            </p>
          </section>

          <section>
            <h2 className="font-display text-headline-md uppercase mb-3">Data Retention</h2>
            <p>
              Contact form messages exist only as emails in my personal inbox and are retained as
              long as needed to respond to you. Analytics data is retained according to Google and
              Microsoft&apos;s default retention periods for their respective platforms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-headline-md uppercase mb-3">Your Rights</h2>
            <p>
              You can request details of what information (if any) is held about you, or request its
              deletion, by reaching out through the contact form on this site or directly via email.
              I&apos;ll respond as quickly as I can.
            </p>
          </section>

          <section>
            <h2 className="font-display text-headline-md uppercase mb-3">Changes to This Policy</h2>
            <p>
              This policy may be updated as the site evolves. Material changes will update the
              &quot;Last updated&quot; date above.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}