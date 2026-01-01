import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ParentAnswers — Calm, practical parenting guidance",
  description:
    "Find reassuring, evidence-informed answers to your parenting questions. Calm guidance for every stage of your child's journey.",
};

const FEATURED_QUESTIONS = [
  {
    question: "Is it normal for my baby to wake up multiple times at night?",
    excerpt: "Night waking is completely normal for babies. Understanding sleep cycles can help you feel more confident about your baby's patterns.",
    slug: "baby-night-waking-normal",
    topic: "Sleep",
  },
  {
    question: "When should I introduce solid foods to my baby?",
    excerpt: "Most babies are ready for solids around 6 months. Look for signs of readiness like sitting with support and showing interest in food.",
    slug: "when-to-start-solids",
    topic: "Feeding",
  },
  {
    question: "How do I handle toddler tantrums calmly?",
    excerpt: "Tantrums are a normal part of development. Staying calm, validating feelings, and offering comfort can help your child learn to regulate emotions.",
    slug: "handling-toddler-tantrums",
    topic: "Behaviour",
  },
  {
    question: "Is my child's speech development on track?",
    excerpt: "Speech development varies widely. Understanding typical milestones while remembering every child is different can ease your concerns.",
    slug: "speech-development-milestones",
    topic: "Development",
  },
  {
    question: "How can I help my anxious child feel more secure?",
    excerpt: "Anxiety in children is common and manageable. Creating predictable routines and validating their feelings builds resilience over time.",
    slug: "helping-anxious-child",
    topic: "Wellbeing",
  },
  {
    question: "What's the best approach to screen time for young children?",
    excerpt: "Quality matters more than quantity. Co-viewing, setting boundaries, and balancing with other activities supports healthy development.",
    slug: "screen-time-young-children",
    topic: "Daily life",
  },
];

const GUIDES = [
  {
    title: "The First Year: What to Expect",
    description: "A gentle month-by-month overview of your baby's first year, covering development, sleep, and feeding.",
    slug: "first-year-guide",
  },
  {
    title: "Navigating the Toddler Years",
    description: "Practical strategies for the joys and challenges of parenting a toddler, from independence to boundaries.",
    slug: "toddler-years-guide",
  },
  {
    title: "Building Healthy Sleep Habits",
    description: "Evidence-based approaches to sleep that respect your family's needs and your child's development.",
    slug: "healthy-sleep-guide",
  },
];

const TOPICS = [
  "Sleep",
  "Feeding",
  "Development",
  "Behaviour",
  "Wellbeing",
  "Daily life",
  "Health",
  "Relationships",
];

export default function Home() {
  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="section py-12 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h1
            className="text-3xl md:text-4xl font-semibold leading-tight tracking-tight text-balance"
            style={{ color: "var(--color-text)" }}
          >
            Calm, practical answers to your parenting questions
          </h1>
          <p
            className="mt-4 text-lg text-balance"
            style={{ color: "var(--color-text-muted)" }}
          >
            Evidence-informed guidance you can trust. Because parenting is hard enough without the noise.
          </p>
        </div>

        {/* Search */}
        <div className="mt-8 max-w-xl mx-auto">
          <div className="relative">
            <input
              type="search"
              placeholder="Search parenting questions..."
              className="input pl-11 pr-4 py-3 text-base"
              aria-label="Search parenting questions"
            />
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5"
              style={{ color: "var(--color-text-muted)" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Topics */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {TOPICS.map((topic) => (
            <Link
              key={topic}
              href={`/questions?topic=${encodeURIComponent(topic.toLowerCase())}`}
              className="tag"
            >
              {topic}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Questions */}
      <section className="section py-10">
        <div className="flex items-baseline justify-between mb-6">
          <h2
            className="text-xl font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            Popular questions
          </h2>
          <Link
            href="/questions"
            className="text-sm transition-colors link-brand"
          >
            View all →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {FEATURED_QUESTIONS.map((item) => (
            <Link
              key={item.slug}
              href={`/questions/${item.slug}`}
              className="card-interactive group"
            >
              <span className="tag mb-3">{item.topic}</span>
              <h3
                className="text-base font-medium transition-colors"
                style={{ color: "var(--color-text)" }}
              >
                {item.question}
              </h3>
              <p
                className="mt-2 text-sm line-clamp-2"
                style={{ color: "var(--color-text-muted)" }}
              >
                {item.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Guides Section */}
      <section className="section py-10">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <h2
              className="text-xl font-semibold"
              style={{ color: "var(--color-text)" }}
            >
              In-depth guides
            </h2>
            <p
              className="mt-1 text-sm"
              style={{ color: "var(--color-text-muted)" }}
            >
              Longer reads for when you want to go deeper
            </p>
          </div>
          <Link
            href="/guides"
            className="text-sm transition-colors link-brand"
          >
            All guides →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="card-interactive group"
            >
              <h3
                className="text-base font-medium transition-colors"
                style={{ color: "var(--color-text)" }}
              >
                {guide.title}
              </h3>
              <p
                className="mt-2 text-sm"
                style={{ color: "var(--color-text-muted)" }}
              >
                {guide.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="section py-10">
        <div
          className="rounded-2xl p-8 md:p-10 text-center max-w-2xl mx-auto"
          style={{ backgroundColor: "var(--color-background-soft)" }}
        >
          <h2
            className="text-lg font-medium"
            style={{ color: "var(--color-text)" }}
          >
            Trusted by parents
          </h2>
          <p
            className="mt-3"
            style={{ color: "var(--color-text-muted)" }}
          >
            Our answers are reviewed for accuracy and written with care. 
            We believe in calm, supportive guidance—no judgment, no fear-mongering.
          </p>
        </div>
      </section>
    </div>
  );
}
