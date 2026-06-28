import SplitReveal from "@/components/SplitReveal";

const COPY = {
  privacy: {
    title: "Privacy Policy",
    intro:
      "We collect the minimum personal data needed to run the studio — name, email and project notes you send us — and we never sell it.",
    sections: [
      ["What we collect", "Contact form submissions, newsletter sign-ups, anonymous analytics."],
      ["How we use it", "To reply to you, send newsletters you opted into, and improve our website."],
      ["Sharing", "We do not sell or share your data with third parties for marketing."],
      ["Your rights", "Email support.framevora@gmail.com to request deletion of any data we hold."],
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro:
      "By engaging FRAMEVORA you agree to these terms. They are intentionally short and human.",
    sections: [
      ["Scope of work", "Defined in your monthly SOW. Out-of-scope work is quoted separately."],
      ["Revisions", "Two revision rounds per deliverable. Additional rounds billed at ₹2,500/hr."],
      ["Ownership", "All final deliverables transfer to you on payment. We keep portfolio rights."],
      ["Termination", "Either party may terminate with 30 days notice. No long lock-ins."],
    ],
  },
  refund: {
    title: "Refund Policy",
    intro:
      "We back our work. If you are not happy with a deliverable, we will revise it or refund it.",
    sections: [
      ["Eligibility", "First-month engagements are 100% refundable within 14 days of kickoff."],
      ["Ongoing", "Pause or cancel anytime with 30 days notice. We pro-rate the final invoice."],
      ["Process", "Email support.framevora@gmail.com. We respond within 48 hours, refund within 7 days."],
    ],
  },
};

export default function Legal({ kind = "privacy" }) {
  const c = COPY[kind];
  return (
    <div className="bg-[--bg] text-white">
      <section className="pt-40 pb-16 bg-radial-purple relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 relative">
          <p className="overline mb-6">Legal</p>
          <SplitReveal as="h1" className="font-display text-[12vw] md:text-[7vw] leading-[0.95] tracking-tighter">
            {c.title}
          </SplitReveal>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mt-8">{c.intro}</p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[900px] px-6 md:px-10 space-y-10">
          {c.sections.map(([h, b]) => (
            <div key={h} className="surface rounded-3xl p-7 md:p-10">
              <h2 className="font-display text-2xl md:text-3xl">{h}</h2>
              <p className="text-white/70 mt-3 leading-relaxed">{b}</p>
            </div>
          ))}
          <p className="text-white/45 text-sm">Last updated: February 2026.</p>
        </div>
      </section>
    </div>
  );
}
