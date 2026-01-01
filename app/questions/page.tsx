import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Questions | ParentAnswers",
  description: "Browse common parenting questions with calm, evidence-informed answers.",
};

const QUESTIONS = [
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
  {
    question: "How do I establish a bedtime routine that works?",
    excerpt: "Consistency is key. A predictable sequence of calming activities signals to your child that sleep time is approaching.",
    slug: "bedtime-routine-tips",
    topic: "Sleep",
  },
  {
    question: "When should I worry about my child's eating habits?",
    excerpt: "Picky eating is common in toddlers. Focus on offering variety without pressure, and trust your child's appetite cues.",
    slug: "picky-eating-when-to-worry",
    topic: "Feeding",
  },
  {
    question: "How do I talk to my child about difficult topics?",
    excerpt: "Age-appropriate honesty, simple language, and following your child's lead helps navigate sensitive conversations.",
    slug: "difficult-conversations-children",
    topic: "Wellbeing",
  },
  {
    question: "What are the signs of developmental delays?",
    excerpt: "Every child develops at their own pace. Knowing when to seek support versus when to wait and watch can ease parental anxiety.",
    slug: "developmental-delay-signs",
    topic: "Development",
  },
  {
    question: "How do I manage sibling rivalry?",
    excerpt: "Some conflict between siblings is normal. Teaching conflict resolution skills and ensuring individual attention helps reduce tension.",
    slug: "managing-sibling-rivalry",
    topic: "Behaviour",
  },
  {
    question: "Is it okay for my baby to use a dummy/pacifier?",
    excerpt: "Dummies can be soothing for babies and are generally safe. Understanding when and how to wean can help with the transition.",
    slug: "dummy-pacifier-guidance",
    topic: "Daily life",
  },
];

const TOPICS = [
  "All",
  "Sleep",
  "Feeding",
  "Development",
  "Behaviour",
  "Wellbeing",
  "Daily life",
];

interface SearchParams {
  topic?: string;
}

export default async function QuestionsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const selectedTopic = params.topic ?? "";
  
  const filteredQuestions = selectedTopic
    ? QUESTIONS.filter((q) => q.topic.toLowerCase() === selectedTopic.toLowerCase())
    : QUESTIONS;

  return (
    <div className="pb-16">
      <section className="section py-12">
        <header className="mb-10 text-center">
          <h1
            className="text-3xl md:text-4xl font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            Questions
          </h1>
          <p
            className="mt-3 max-w-xl mx-auto"
            style={{ color: "var(--color-text-muted)" }}
          >
            Browse common parenting questions with calm, evidence-informed answers.
          </p>
        </header>

        {/* Topic filters */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {TOPICS.map((topic) => {
            const isActive = topic === "All" 
              ? !selectedTopic 
              : topic.toLowerCase() === selectedTopic.toLowerCase();
            const href = topic === "All" 
              ? "/questions" 
              : `/questions?topic=${encodeURIComponent(topic.toLowerCase())}`;
            
            return (
              <Link
                key={topic}
                href={href}
                className="tag"
                style={{
                  backgroundColor: isActive ? "var(--color-accent)" : "var(--color-accent-light)",
                  color: isActive ? "white" : "var(--color-accent-dark)",
                }}
              >
                {topic}
              </Link>
            );
          })}
        </div>

        {/* Questions grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {filteredQuestions.map((item) => (
            <Link
              key={item.slug}
              href={`/questions/${item.slug}`}
              className="card-interactive group"
            >
              <span className="tag mb-3">{item.topic}</span>
              <h2
                className="text-base font-medium transition-colors"
                style={{ color: "var(--color-text)" }}
              >
                {item.question}
              </h2>
              <p
                className="mt-2 text-sm line-clamp-2"
                style={{ color: "var(--color-text-muted)" }}
              >
                {item.excerpt}
              </p>
            </Link>
          ))}
        </div>

        {filteredQuestions.length === 0 && (
          <div
            className="text-center py-12"
            style={{ color: "var(--color-text-muted)" }}
          >
            No questions found for this topic.
          </div>
        )}
      </section>
    </div>
  );
}


