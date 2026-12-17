import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, HelpCircle } from "lucide-react";

const kianLogo = "/assets/kian-prive-logo.png";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions — KIAN Privé" },
      {
        name: "description",
        content:
          "Expert GLP therapy Q&A with Carmen Teresa Ramirez, M.D., M.Sc., M.B.A., Board Certified Neurologist.",
      },
      {
        property: "og:title",
        content: "Frequently Asked Questions — KIAN Privé",
      },
      {
        property: "og:description",
        content:
          "Expert GLP therapy Q&A with Carmen Teresa Ramirez, M.D., M.Sc., M.B.A., Board Certified Neurologist.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/faq" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
  component: FAQ,
});

type QA = {
  question: string;
  answer: React.ReactNode;
};

const FAQS: QA[] = [
  {
    question: "What are GLP-1, GLP-2, and GLP-3 therapies?",
    answer:
      "These refer to GLP signaling pathways that help regulate metabolism, appetite, blood sugar, and related wellness goals. GLP-1 agonists are widely used for glycemic control and weight management; GLP-2 and related metabolic pathways may be considered when clinically appropriate. All protocols through KIAN Privé are individualized after physician review of your history and labs.",
  },
  {
    question:
      "What sparked your interest in physician-supervised metabolic and GLP-directed care?",
    answer:
      "As a neurologist, I have long focused on inflammation, energy, and resilience — factors that intersect deeply with metabolic health. Over the years I have seen patients struggle with fatigue, weight, and inflammatory burden despite conventional approaches. Supervised GLP-focused protocols, combined with nutrition, movement, and careful monitoring, offer a structured way to address metabolic goals with clinical oversight.",
  },
  {
    question:
      "Where have you seen the most compelling results with GLP-directed protocols?",
    answer:
      "The strongest outcomes I observe are in patients pursuing sustainable weight and metabolic goals under close medical supervision — improved appetite regulation, glycemic stability, and body-composition changes when protocols are titrated thoughtfully and paired with lifestyle support. Results vary; candidacy and dosing are determined individually.",
  },
  {
    question: "How do you determine the right GLP protocol for a specific patient?",
    answer:
      "It begins with history, symptoms, medications, and relevant labs. We clarify goals, screen contraindications, and select an appropriate GLP pathway and titration schedule. Follow-up visits adjust dose and supportive therapies as needed. This is never one-size-fits-all.",
  },
  {
    question: "What happens in the body when GLP receptor agonist therapy is used?",
    answer:
      "GLP agonists mimic or extend natural gut hormone signaling that slows gastric emptying, supports insulin response, and communicates satiety to the brain. Effects depend on the specific agent, dose, and individual physiology — which is why physician titration and monitoring matter.",
  },
  {
    question:
      "What are the dangers of sourcing GLP or metabolic compounds without physician guidance?",
    answer:
      "Unregulated products may be mislabeled, impure, or improperly stored. Without medical oversight, patients risk drug interactions, incorrect dosing, and serious adverse events. We use compounding pharmacies operating under USP 503A or 503B standards with pharmaceutical-grade quality controls. GLP therapy is medicine and requires licensed prescriber oversight.",
  },
];

function FAQ() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-12 sm:px-6 sm:py-20">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 self-start rounded-full border border-primary/30 px-4 py-2 text-sm tracking-wide text-foreground transition-colors hover:border-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>

        <img src={kianLogo} alt="KIAN Privé" className="h-auto w-full max-w-[220px] object-contain" />

        <div className="mt-10 flex flex-col items-center">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
            <div className="h-px w-16 bg-primary/40" />
          </div>
          <h1
            className="mt-6 text-center text-3xl text-foreground sm:text-4xl"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Frequently Asked Questions
          </h1>
          <p
            className="mt-3 max-w-lg text-center text-sm leading-relaxed text-foreground/80"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Expert GLP therapy Q&A with{" "}
            <span className="text-foreground">Carmen Teresa Ramirez, M.D., M.Sc., M.B.A.</span>
            <br />
            Board Certified Neurologist
          </p>
        </div>

        <section className="mt-12 w-full">
          <div className="space-y-6">
            {FAQS.map((qa, index) => (
              <article
                key={index}
                className="rounded-xl border border-primary/15 bg-card/60 p-5 shadow-lg shadow-primary/10 sm:p-7"
              >
                <h2
                  className="text-base font-medium leading-snug text-foreground sm:text-lg"
                  style={{ fontFamily: '"Cormorant Garamond", serif' }}
                >
                  <span className="mr-2 text-primary" aria-hidden="true">
                    Q{index + 1}.
                  </span>
                  {qa.question}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85 sm:text-[15px]">
                  {qa.answer}
                </p>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-col items-center">
          <div className="h-px w-24 bg-primary/40" />
          <p
            className="mt-6 text-center text-xs tracking-[0.2em] text-foreground/80 sm:tracking-[0.4em]"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            — KIAN PRIVÉ · MMXXVI —
          </p>
        </div>
      </div>
    </main>
  );
}
