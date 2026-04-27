import React from "react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Top bar */}
      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="text-lg font-semibold">Axa</div>
          <div className="text-sm text-gray-500">Privacy</div>
        </div>
      </div>

      {/* Header */}
      <div className="max-w-4xl mx-auto px-4 pt-10 pb-6">
        <h1 className="text-4xl font-semibold tracking-tight">Privacy Policy</h1>
        <p className="text-gray-500 mt-2">Effective Date: April 22, 2026</p>
      </div>

      {/* Content Card */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        <div className="bg-white rounded-2xl shadow-sm border p-8 leading-7 text-[15px]">
          <p className="mb-6 text-gray-700">
            This Privacy Policy explains how <strong>Reva Aqua</strong> ("we", "our", or "us") collects, uses, and protects your information when you use our services.
          </p>

          <Section title="1. Information We Collect">
            <p className="mb-2">We may collect the following categories of information:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Personal identification information (name, email, phone number)</li>
              <li>Address and location data</li>
              <li>Usage data (log data, IP address, browser type)</li>
              <li>Content you upload (images, documents)</li>
            </ul>
          </Section>

          <Divider />

          <Section title="2. How We Use Information">
            <p className="mb-2">We use the collected information to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Provide, operate, and maintain our services</li>
              <li>Improve and personalize user experience</li>
              <li>Communicate updates and support</li>
              <li>Ensure platform security</li>
            </ul>
          </Section>

          <Divider />

          <Section title="3. Legal Basis">
            <p>
              We process your data based on your consent, contractual necessity, and legitimate business interests.
            </p>
          </Section>

          <Divider />

          <Section title="4. Sharing and Disclosure">
            <ul className="list-disc pl-6 space-y-1">
              <li>With trusted service providers</li>
              <li>To comply with legal obligations</li>
              <li>To protect rights and prevent misuse</li>
            </ul>
          </Section>

          <Divider />

          <Section title="5. Data Security">
            <p>
              We use encryption (HTTPS), access control, and secure storage practices to protect your information.
            </p>
          </Section>

          <Divider />

          <Section title="6. Cookies">
            <p>
              Cookies help improve performance and user experience. You can manage them via browser settings.
            </p>
          </Section>

          <Divider />

          <Section title="7. Your Rights">
            <ul className="list-disc pl-6 space-y-1">
              <li>Access your data</li>
              <li>Request corrections</li>
              <li>Request deletion</li>
              <li>Withdraw consent</li>
            </ul>
          </Section>

          <Divider />

          <Section title="8. Data Retention">
            <p>
              We retain your data only as long as necessary for operational and legal purposes.
            </p>
          </Section>

          <Divider />

          <Section title="9. Third-Party Services">
            <p>
              We may use third-party tools such as analytics, maps, and hosting services, each governed by their own policies.
            </p>
          </Section>

          <Divider />

          <Section title="10. Children's Privacy">
            <p>
              Our services are not intended for users under 18 years of age.
            </p>
          </Section>

          <Divider />

          <Section title="11. Changes to This Policy">
            <p>
              We may update this policy periodically. Changes will be reflected on this page.
            </p>
          </Section>

          <Divider />

          <Section title="12. Contact">
            <p>If you have questions, contact us:</p>
            <p className="mt-2">Email: support@axa.com</p>
          </Section>

          <p className="mt-10 text-xs text-gray-500 border-t pt-6">
            By using our services, you agree to this Privacy Policy.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t bg-white">
        <div className="max-w-5xl mx-auto px-4 py-6 text-sm text-gray-500 flex justify-between">
          <span>© 2026 Axa</span>
          <span>All rights reserved</span>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      <div className="text-gray-700">{children}</div>
    </section>
  );
}

function Divider() {
  return <div className="border-t my-6" />;
}