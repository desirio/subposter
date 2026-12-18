import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Desirio collects, uses and protects your data. Functional cookies only, no tracking.',
  alternates: { canonical: '/privacy' },
}

export default function Privacy() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <Link href="/" className="text-sm text-muted hover:text-ink">&larr; Back</Link>
      <h1 className="serif mt-6 text-4xl font-medium">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted">Last updated: 17 December 2026</p>

      <div className="legal mt-10 space-y-8 text-[15px] leading-relaxed text-muted">
        <section>
          <p>
            This policy explains what data Desirio collects, why, and who it is shared with. Desirio is operated by Desirio (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), the data controller. By using Desirio you agree to the practices described here and in our <Link href="/terms" className="underline hover:text-ink">Terms of Service</Link>.
          </p>
        </section>

        <section>
          <h2>1. What We Collect</h2>

          <h3>Information you provide</h3>
          <ul>
            <li><strong>Account details</strong> &mdash; email address and password when you sign up.</li>
            <li><strong>Profile information</strong> &mdash; display name, feed URL and content focus.</li>
            <li><strong>Payment information</strong> &mdash; billing details are collected and processed by Stripe. We store only your Stripe customer and subscription IDs, never your card number.</li>
            <li><strong>Connected accounts</strong> &mdash; when you connect X, Threads or LinkedIn, we receive OAuth tokens that let us post on your behalf. These tokens are encrypted at rest using AES-256-GCM.</li>
            <li><strong>Content</strong> &mdash; articles you import from your feed, drafts generated from them, and scheduled or published posts.</li>
            <li><strong>Assistant conversations</strong> &mdash; messages you exchange with the AI assistant.</li>
          </ul>

          <h3>Information collected automatically</h3>
          <ul>
            <li><strong>Usage data</strong> &mdash; pages visited and features used, collected by Vercel Analytics. This is cookie-free and does not track you across sites.</li>
            <li><strong>Performance data</strong> &mdash; Core Web Vitals collected by Vercel Speed Insights.</li>
            <li><strong>Error reports</strong> &mdash; crash data and stack traces sent to Sentry so we can fix bugs. These may include your user ID and browser information but not your content.</li>
            <li><strong>Server logs</strong> &mdash; IP address, user agent and timestamps, retained for rate limiting and security.</li>
          </ul>
        </section>

        <section>
          <h2>2. How We Use Your Data</h2>
          <ul>
            <li><strong>Provide the service</strong> &mdash; import your articles, generate drafts, publish posts on your behalf.</li>
            <li><strong>Process payments</strong> &mdash; manage your subscription through Stripe.</li>
            <li><strong>Improve the product</strong> &mdash; analyse usage patterns and fix errors.</li>
            <li><strong>Communicate with you</strong> &mdash; send service-related emails (password resets, billing receipts).</li>
            <li><strong>Enforce our terms</strong> &mdash; prevent abuse and comply with legal obligations.</li>
          </ul>
        </section>

        <section>
          <h2>3. Third-Party Services</h2>
          <p>We share data with the following providers, each bound by their own privacy policies and contractual obligations:</p>

          <div className="mt-4 space-y-3">
            <div>
              <strong>Supabase</strong> (database and authentication) &mdash; stores your account, profile, content, and encrypted social tokens. Hosted in the EU.
            </div>
            <div>
              <strong>Stripe</strong> (payments) &mdash; processes your payment information. We never see or store your card details. Stripe may send you payment receipts and failed-payment notices directly.
            </div>
            <div>
              <strong>Anthropic</strong> (AI content generation) &mdash; when you generate drafts, your article title and content are sent to Anthropic&rsquo;s Claude API. Anthropic does not use API inputs to train their models.
            </div>
            <div>
              <strong>X, Threads, LinkedIn</strong> (social publishing) &mdash; when you connect an account and publish, we send your post content to the respective platform via their official API. We store only the OAuth tokens needed to post, not your followers, DMs or other platform data.
            </div>
            <div>
              <strong>Vercel</strong> (hosting, analytics, speed insights) &mdash; serves the application and collects anonymous, cookie-free usage and performance data.
            </div>
            <div>
              <strong>Sentry</strong> (error monitoring) &mdash; receives crash reports and error data to help us diagnose and fix issues.
            </div>
          </div>
        </section>

        <section>
          <h2>4. Cookies</h2>
          <p>Desirio uses a small number of functional cookies:</p>
          <ul>
            <li><strong>Authentication cookies</strong> &mdash; managed by Supabase to keep you signed in.</li>
            <li><strong>OAuth state cookies</strong> &mdash; short-lived (10 minutes), used to protect against cross-site request forgery during social account connections.</li>
            <li><strong>Onboarding cookie</strong> &mdash; remembers that you completed onboarding so we don&rsquo;t check the database on every page load.</li>
          </ul>
          <p>We do not use advertising or tracking cookies. Vercel Analytics is cookie-free.</p>
        </section>

        <section>
          <h2>5. Data Retention</h2>
          <ul>
            <li><strong>Account data</strong> &mdash; retained for as long as your account is active.</li>
            <li><strong>Drafts and posts</strong> &mdash; retained until you delete them or close your account.</li>
            <li><strong>Usage counters</strong> &mdash; reset on a rolling 30-day cycle.</li>
            <li><strong>Server logs</strong> &mdash; retained for up to 30 days.</li>
          </ul>
          <p>When you delete your account, we delete your profile, content, social tokens and conversation history. Stripe retains payment records as required by financial regulations.</p>
        </section>

        <section>
          <h2>6. Data Security</h2>
          <p>We take reasonable measures to protect your data:</p>
          <ul>
            <li>Social media tokens are encrypted at rest using AES-256-GCM with a dedicated encryption key.</li>
            <li>All data is transmitted over HTTPS.</li>
            <li>Database access is protected by row-level security &mdash; each user can only access their own data.</li>
            <li>Passwords are hashed by Supabase Auth and never stored in plaintext.</li>
          </ul>
        </section>

        <section>
          <h2>7. Your Rights</h2>
          <p>Under UK GDPR and the Data Protection Act 2018, you have the right to:</p>
          <ul>
            <li><strong>Access</strong> your personal data.</li>
            <li><strong>Correct</strong> inaccurate data via your account settings.</li>
            <li><strong>Delete</strong> your account and all associated data.</li>
            <li><strong>Export</strong> your data &mdash; contact us and we will provide it in a portable format.</li>
            <li><strong>Object</strong> to or restrict processing in certain circumstances.</li>
            <li><strong>Withdraw consent</strong> at any time where processing is based on consent.</li>
          </ul>
          <p>To exercise any of these rights, email <a href="mailto:hello@desirio.co.uk" className="underline hover:text-ink">hello@desirio.co.uk</a>. We will respond within 30 days.</p>
        </section>

        <section>
          <h2>8. Legal Basis for Processing (UK GDPR)</h2>
          <ul>
            <li><strong>Contract</strong> &mdash; processing necessary to provide the service you signed up for.</li>
            <li><strong>Legitimate interests</strong> &mdash; improving the product, preventing abuse, ensuring security.</li>
            <li><strong>Consent</strong> &mdash; where you explicitly opt in (e.g. connecting social accounts).</li>
            <li><strong>Legal obligation</strong> &mdash; retaining billing records as required by law.</li>
          </ul>
        </section>

        <section>
          <h2>9. International Transfers</h2>
          <p>Your data may be processed outside the UK by our infrastructure providers (Vercel, Anthropic, Sentry). Where this happens, we rely on appropriate safeguards including Standard Contractual Clauses and the UK International Data Transfer Addendum.</p>
        </section>

        <section>
          <h2>10. Children</h2>
          <p>Desirio is not intended for anyone under 18. We do not knowingly collect data from children. If you believe a child has created an account, contact us and we will delete it.</p>
        </section>

        <section>
          <h2>11. Changes to This Policy</h2>
          <p>We may update this policy from time to time. If we make material changes we will notify you by email or through the service. The &ldquo;Last updated&rdquo; date at the top reflects the most recent revision.</p>
        </section>

        <section>
          <h2>12. Contact</h2>
          <p>For privacy questions or data requests, email <a href="mailto:hello@desirio.co.uk" className="underline hover:text-ink">hello@desirio.co.uk</a>.</p>
        </section>
      </div>
    </main>
  )
}
