import React from "react";
import Navbar from "../Nav/Nav"; // adjust path if needed

export default function Faq() {
  const faqs = [
    {
      q: "Can I use my own domain with AutoMartX?",
      a: "Yes! You can connect your custom domain to your AutoMartX site in the dashboard under Settings → Domains.",
    },
    {
      q: "Does AutoMartX support car comparisons?",
      a: "Absolutely—our Compare feature lets you select multiple models and view side‑by‑side specs, features, and pricing.",
    },
    {
      q: "Can I collaborate with my team?",
      a: "Yes—team collaboration is supported on all paid plans. Invite members under Settings → Team to manage together.",
    },
    {
      q: "Do you offer financing options?",
      a: "We integrate with multiple finance partners to offer you flexible payment plans. Check our Finance page for details.",
    },
    {
      q: "Is support available if I need assistance?",
      a: "Our support team is available 24/7 via live chat, email, and phone. You’ll never be left waiting.",
    },
    {
      q: "How do I update my billing information?",
      a: "Go to your Account → Billing section to update credit card details or download invoices at any time.",
    },
    {
      q: "Can I export my site data?",
      a: "Yes—AutoMartX offers full data export in CSV and JSON formats from the dashboard under Settings → Export Data.",
    },
    {
      q: "What security measures are in place?",
      a: "We use industry‑standard SSL encryption, regular security audits, and SOC‑2 compliant hosting to keep your data safe.",
    },
    {
      q: "Does AutoMartX offer an API?",
      a: "Yes—we provide a RESTful API for advanced integrations. Visit our Developers section for docs and API keys.",
    },
    {
      q: "Can I switch between plans at any time?",
      a: "You can upgrade, downgrade, or cancel your plan anytime from the Account → Plans page without penalty.",
    },
    {
      q: "Can I customize my car listings?",
      a: "Yes, you can customize car listings with detailed descriptions, images, and specifications in the dashboard under Inventory → Edit Listings.",
    },
    {
      q: "Is there a mobile app for AutoMartX?",
      a: "Yes, we offer iOS and Android apps for managing your inventory and browsing cars on the go. Download from the App Store or Google Play.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept credit/debit cards, bank transfers, and select digital wallets. Visit the Payment Settings in your account for more options.",
    },
    {
      q: "How often is the car inventory updated?",
      a: "Our inventory is updated daily to reflect the latest available models and prices. Check the dashboard for real-time updates.",
    },
    {
      q: "What happens if I cancel my subscription?",
      a: "Upon cancellation, your access will continue until the end of the billing cycle. Data export is available before cancellation takes effect.",
    },
  ];

  return (
    <div className="bg-white text-gray-800 min-h-screen">
      <Navbar className="fixed top-0 left-0 w-full z-50" />

      {/* Hero */}
      <section className="bg-gray-900 text-white pt-32 pb-20 text-center px-4">
        <p className="uppercase text-green-400 font-semibold tracking-wide mb-2">
          Support
        </p>
        <h1 className="text-4xl font-bold mb-4">
          How can we <span className="text-green-500">help?</span>
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Find answers to your questions, step-by-step tutorials, and access
          resources to help you make the most of AutoMartX.
        </p>
      </section>

      {/* Info Cards */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6">
          <div className="bg-gray-50 p-6 rounded-xl shadow text-center">
            <div className="text-green-600 text-xl font-bold mb-2">✔</div>
            <h3 className="font-semibold text-lg">Knowledge Base</h3>
            <p className="text-sm text-gray-600 mt-2">
              Browse tutorials, manuals, and tips to support your journey with
              AutoMartX.
            </p>
            <a href="#" className="mt-4 inline-block text-green-600 underline">
              See Documentation
            </a>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl shadow text-center">
            <div className="text-green-600 text-xl font-bold mb-2">✔</div>
            <h3 className="font-semibold text-lg">Contact Us</h3>
            <p className="text-sm text-gray-600 mt-2">
              Get in touch with our friendly support team for any assistance or
              feedback.
            </p>
            <a
              href="/contact"
              className="mt-4 inline-block text-green-600 underline"
            >
              Contact Us
            </a>
          </div>
          <div className="bg-gray-900 text-white p-6 rounded-xl shadow text-center">
            <div className="text-green-400 text-xl font-bold mb-2">✔</div>
            <h3 className="font-semibold text-lg">AutoMartX Community</h3>
            <p className="text-sm text-gray-300 mt-2">
              Join our car-loving community to connect, ask, and share with
              other AutoMartX users.
            </p>
            <a href="#" className="mt-4 inline-block text-green-400 underline">
              Join Community
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Frequently
              <br />
              Asked Questions
            </h2>
            <p className="text-sm text-gray-600">
              Get answers to commonly asked questions about AutoMartX, its
              features, and how to get the most out of our platform.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map(({ q, a }, i) => (
              <div
                key={i}
                className="collapse collapse-arrow border border-base-300 bg-gray-50 rounded-xl"
              >
                <input type="checkbox" />
                <div className="collapse-title font-medium">{q}</div>
                <div className="collapse-content text-gray-800">
                  <p>{a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 mt-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div>
            <h4 className="font-semibold mb-2">AutoMartX</h4>
            <ul>
              <li>
                <a href="#" className="hover:underline">
                  Our World
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Models
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Owners
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Dealers</h4>
            <ul>
              <li>
                <a href="#" className="hover:underline">
                  Enquiry
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:underline">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Corporate</h4>
            <ul>
              <li>
                <a href="#" className="hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Careers
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Support</h4>
            <ul>
              <li>
                <a href="#" className="hover:underline">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-gray-400 mt-8">
          © 2025 AutoMartX. All rights reserved.
        </div>
      </footer>
    </div>
  );
}