import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// Shared questions data (same as listing page)
const QUESTIONS = [
  {
    question: "Is it normal for my baby to wake up multiple times at night?",
    slug: "baby-night-waking-normal",
    topic: "Sleep",
    content: `Night waking is completely normal for babies and is actually a sign of healthy development. Babies have shorter sleep cycles than adults, typically lasting 50-60 minutes compared to our 90-minute cycles.

**Why babies wake at night:**
- They need frequent feeding, especially in the early months
- Their sleep cycles are naturally shorter
- They may need comfort or reassurance
- Developmental leaps can temporarily disrupt sleep

**What you can do:**
- Create a consistent bedtime routine
- Keep night feeds calm and quiet
- Avoid stimulating activities during night wakings
- Trust that this phase will pass

Most babies gradually sleep for longer stretches as they grow. By 6 months, many can sleep 6-8 hours at a stretch, though every baby is different.

Remember: frequent night waking in the first year is biologically normal and doesn't mean you're doing anything wrong.`,
  },
  {
    question: "When should I introduce solid foods to my baby?",
    slug: "when-to-start-solids",
    topic: "Feeding",
    content: `Most babies are developmentally ready for solid foods around 6 months of age. The NHS recommends waiting until around 6 months before introducing solids, as your baby's digestive system needs time to develop.

**Signs your baby is ready:**
- Can sit up and hold their head steady
- Can coordinate eyes, hands and mouth
- Can swallow food (rather than pushing it back out)
- Shows interest in what you're eating

**First foods to try:**
- Soft vegetables like broccoli, carrot or sweet potato
- Soft fruits like banana, avocado or mango
- Baby rice or porridge mixed with breast milk or formula

**Tips for starting:**
- Start with small amounts once a day
- Let your baby set the pace
- Expect mess – it's part of learning!
- Continue breast or formula milk alongside solids

There's no need to rush. Every baby develops at their own pace, and some may not be ready until a little after 6 months.`,
  },
  {
    question: "How do I handle toddler tantrums calmly?",
    slug: "handling-toddler-tantrums",
    topic: "Behaviour",
    content: `Tantrums are a normal part of toddler development. They happen because young children haven't yet developed the skills to manage big emotions – not because they're being "naughty."

**Why tantrums happen:**
- Frustration at not being able to communicate
- Overwhelming emotions they can't control
- Hunger, tiredness or overstimulation
- Testing boundaries (a normal developmental need)

**How to stay calm:**
- Take a breath before responding
- Get down to their level
- Speak in a calm, low voice
- Remember: this is a phase, not a personality

**During a tantrum:**
- Stay close and present (if safe to do so)
- Don't try to reason – they can't access logic right now
- Offer simple comfort: "I'm here. You're safe."
- Wait for the storm to pass

**After the tantrum:**
- Offer a hug or comfort
- Name the emotion: "You were really frustrated"
- Move on without dwelling

With time and your patient support, your child will develop better emotional regulation skills.`,
  },
  {
    question: "Is my child's speech development on track?",
    slug: "speech-development-milestones",
    topic: "Development",
    content: `Speech development varies enormously between children. While milestones give us a general guide, many perfectly healthy children reach them at different times.

**General milestones:**
- **12 months**: A few simple words like "mama" or "dada"
- **18 months**: Around 10-20 words
- **2 years**: 50+ words, starting to combine two words
- **3 years**: Sentences of 3-4 words, mostly understandable

**When to seek advice:**
- No babbling by 12 months
- No words by 18 months
- Not combining words by 2 years
- Losing language skills at any age

**How to support speech:**
- Talk to your child throughout the day
- Read together daily
- Respond to their communication attempts
- Give them time to respond
- Avoid correcting – just model the right way

Remember: late talkers often catch up. If you're concerned, your health visitor or GP can refer you to a speech and language therapist for assessment.`,
  },
  {
    question: "How can I help my anxious child feel more secure?",
    slug: "helping-anxious-child",
    topic: "Wellbeing",
    content: `Anxiety in children is common and, in many cases, a normal part of development. With your support, most anxious children can learn to manage their worries effectively.

**Signs of anxiety in children:**
- Frequent worries about everyday things
- Physical symptoms (tummy aches, headaches)
- Difficulty sleeping or bad dreams
- Avoidance of certain situations
- Seeking constant reassurance

**How to help:**
- **Validate their feelings**: "I can see you're worried. That's okay."
- **Create predictability**: Routines help anxious children feel safe
- **Teach coping skills**: Deep breathing, counting, or a comfort object
- **Avoid excessive reassurance**: This can reinforce anxiety
- **Model calm behaviour**: Children learn from watching us

**What not to do:**
- Don't dismiss their fears ("There's nothing to worry about")
- Don't force them into scary situations without support
- Don't show your own anxiety about their anxiety

If anxiety is significantly affecting daily life, speak to your GP. They can refer you to specialist support if needed.`,
  },
  {
    question: "What's the best approach to screen time for young children?",
    slug: "screen-time-young-children",
    topic: "Daily life",
    content: `Screen time is a source of worry for many parents, but the quality of screen use matters more than strict time limits.

**General guidance:**
- **Under 2**: Avoid screens except for video calls with family
- **2-5 years**: Limit to 1 hour of quality content per day
- **5+ years**: Consistent limits that allow time for other activities

**What makes "quality" screen time:**
- Educational programmes designed for children
- Interactive apps that encourage creativity
- Co-viewing with a parent who talks about what's happening
- Content that sparks real-world play afterwards

**Healthy habits:**
- No screens during meals
- No screens in the hour before bed
- Create screen-free zones (bedrooms, dining table)
- Balance with plenty of physical play, outdoor time and reading

**Don't panic if:**
- You occasionally use screens as a babysitter
- Your child watches more during illness or difficult periods
- They prefer tablets to toys sometimes

The goal isn't perfection – it's balance and being intentional about when and how screens are used.`,
  },
  {
    question: "How do I establish a bedtime routine that works?",
    slug: "bedtime-routine-tips",
    topic: "Sleep",
    content: `A consistent bedtime routine signals to your child that sleep time is approaching and helps their body and mind wind down.

**Key principles:**
- **Consistency**: Do the same things in the same order each night
- **Timing**: Start 30-45 minutes before desired sleep time
- **Calm**: Keep activities relaxing, not stimulating

**A sample routine:**
1. Bath time (warm, not too long)
2. Pyjamas and nappy/toilet
3. Quiet play or stories in the bedroom
4. Milk or water
5. Teeth brushing
6. Into bed with a story or song
7. Goodnight and lights out

**Tips for success:**
- Keep the bedroom cool, dark and quiet
- Avoid screens in the hour before bed
- Use a consistent wake time too
- Be patient – routines take time to establish

**If bedtime is a struggle:**
- Check they're not overtired (earlier bedtime may help)
- Make sure they've had enough physical activity
- Stay calm and boring during any protests
- Stick with it – consistency is key

Most children thrive with predictable routines. It may take 2-3 weeks for a new routine to feel established.`,
  },
  {
    question: "When should I worry about my child's eating habits?",
    slug: "picky-eating-when-to-worry",
    topic: "Feeding",
    content: `Picky eating is extremely common in toddlers and young children. Most grow out of it without any intervention.

**What's normal:**
- Refusing foods they previously liked
- Only eating a limited range of foods
- Being suspicious of new foods
- Preferring bland or beige foods
- Eating well one day, barely anything the next

**When to seek help:**
- Significant weight loss or failure to gain weight
- Only eating fewer than 10 foods total
- Extreme distress around mealtimes
- Gagging or vomiting at the sight of food
- Eating affecting their health or energy

**Helpful approaches:**
- Keep offering variety without pressure
- Eat together as a family when possible
- Let them see you enjoying different foods
- Involve them in food preparation
- Make mealtimes relaxed, not battles

**What doesn't help:**
- Forcing or bribing them to eat
- Making separate "child" meals
- Showing anxiety about their eating
- Restricting snacks to make them hungry for meals

Trust that most children eat enough over the course of a week, even if individual meals seem inadequate.`,
  },
  {
    question: "How do I talk to my child about difficult topics?",
    slug: "difficult-conversations-children",
    topic: "Wellbeing",
    content: `Children are often more aware of difficult things than we realise. Honest, age-appropriate conversations help them make sense of the world and know they can come to you with questions.

**General principles:**
- Follow your child's lead – answer what they ask
- Use simple, clear language
- Be honest but not overwhelming
- Check what they already know or think
- Reassure them of their safety

**Talking about death:**
- Use clear words: "died" not "passed away" or "lost"
- Keep explanations simple and concrete
- Answer questions as they come
- It's okay to show your own sadness

**Talking about illness:**
- Explain what's happening in simple terms
- Focus on what's being done to help
- Reassure them it's not their fault
- Let them know their routine will continue

**Talking about scary news:**
- Limit their exposure to news coverage
- Focus on the helpers and what's being done
- Reassure them about their safety
- Turn off the TV if it's distressing

**After the conversation:**
- Check in with them over the coming days
- Watch for changes in behaviour
- Be available for more questions
- Keep their routine as normal as possible`,
  },
  {
    question: "What are the signs of developmental delays?",
    slug: "developmental-delay-signs",
    topic: "Development",
    content: `Every child develops at their own pace, and there's a wide range of "normal." However, some signs may indicate it's worth seeking advice.

**When to speak to your GP or health visitor:**

**Movement:**
- Not sitting by 9 months
- Not crawling or bottom-shuffling by 12 months
- Not walking by 18 months
- Persistently walking on tiptoes

**Communication:**
- No babbling by 12 months
- No words by 18 months
- Not responding to their name
- Loss of previously acquired skills

**Social/Emotional:**
- Limited eye contact
- Not showing interest in other children
- Not pointing or waving by 12 months
- Difficulty with change or transitions

**What happens next:**
- Your GP or health visitor can refer you for assessment
- Early intervention makes a real difference
- A delay doesn't necessarily mean a disorder
- Many children catch up with support

**Important:**
- Trust your instincts – you know your child best
- Seeking advice is not overreacting
- Early support helps, even if there's no diagnosis
- Development is rarely linear – progress can be uneven`,
  },
  {
    question: "How do I manage sibling rivalry?",
    slug: "managing-sibling-rivalry",
    topic: "Behaviour",
    content: `Some conflict between siblings is normal and even healthy – it's how children learn to negotiate and resolve disputes. But constant fighting can be exhausting for everyone.

**Why siblings fight:**
- Competition for parents' attention
- Developmental stages (especially if one is a toddler)
- Lack of personal space or possessions
- Different temperaments clashing
- Boredom or tiredness

**Helpful strategies:**
- **Don't always intervene**: Let them try to solve minor conflicts
- **Avoid comparison**: "Why can't you be more like your sister?"
- **Ensure individual attention**: Quality one-on-one time with each child
- **Acknowledge feelings**: "It's hard when she takes your toys"
- **Teach problem-solving**: "What could you both do differently?"

**When to step in:**
- Physical aggression
- One child consistently dominating
- Bullying behaviour
- Persistent unkindness

**What doesn't help:**
- Taking sides
- Punishing both children regardless of fault
- Expecting them to be best friends
- Forcing sharing before they're ready

Remember: siblings who fight often grow up to be close. The relationship is what matters most, not daily harmony.`,
  },
  {
    question: "Is it okay for my baby to use a dummy/pacifier?",
    slug: "dummy-pacifier-guidance",
    topic: "Daily life",
    content: `Dummies (pacifiers) can be a helpful soothing tool for babies and are generally safe when used appropriately.

**Benefits:**
- Can help soothe a fussy baby
- May reduce SIDS risk during sleep (research suggests)
- Useful during painful procedures
- Provides comfort during stressful times

**Potential concerns:**
- May interfere with breastfeeding if introduced too early
- Can affect teeth if used beyond age 3
- May cause ear infections if overused
- Can become a sleep association

**Best practice:**
- If breastfeeding, wait until feeding is established (usually 4-6 weeks)
- Offer, don't force
- Keep dummies clean
- Never dip in sweet substances
- Check regularly for damage

**When to wean:**
- Ideally by age 1 for daytime use
- By age 3-4 at the latest
- Gradually reduce rather than going cold turkey
- Prepare them with stories about "giving away" the dummy

**Weaning tips:**
- Cut the tip to make it less satisfying
- Trade it for a special toy
- Use the "dummy fairy" concept
- Praise their bravery and maturity

Every family is different. If the dummy is helping your baby (and you) cope, there's no need to rush.`,
  },
];

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const question = QUESTIONS.find((q) => q.slug === slug);
  
  if (!question) {
    return {
      title: "Question not found | ParentAnswers",
    };
  }

  return {
    title: `${question.question} | ParentAnswers`,
    description: question.content.slice(0, 160).replace(/\n/g, " "),
  };
}

export function generateStaticParams() {
  return QUESTIONS.map((q) => ({ slug: q.slug }));
}

export default async function QuestionPage({ params }: PageProps) {
  const { slug } = await params;
  const question = QUESTIONS.find((q) => q.slug === slug);

  if (!question) {
    notFound();
  }

  // Simple markdown-like rendering for the content
  const renderContent = (content: string) => {
    return content.split("\n\n").map((paragraph, index) => {
      // Handle bold headers
      if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
        const text = paragraph.slice(2, -2);
        return (
          <h3 key={index} className="text-base font-semibold mt-6 mb-2" style={{ color: "var(--color-text)" }}>
            {text}
          </h3>
        );
      }
      
      // Handle lists
      if (paragraph.includes("\n- ")) {
        const lines = paragraph.split("\n");
        const header = lines[0];
        const items = lines.slice(1).filter((line) => line.startsWith("- "));
        
        return (
          <div key={index} className="mt-4">
            {header && (
              <p className="font-medium mb-2" style={{ color: "var(--color-text)" }}>
                {header.replace(/\*\*/g, "")}
              </p>
            )}
            <ul className="list-disc pl-5 space-y-1">
              {items.map((item, i) => (
                <li key={i} style={{ color: "var(--color-text-muted)" }}>
                  {item.slice(2).replace(/\*\*/g, "")}
                </li>
              ))}
            </ul>
          </div>
        );
      }

      // Handle numbered lists
      if (paragraph.match(/^\d\./)) {
        const items = paragraph.split("\n").filter((line) => line.match(/^\d\./));
        return (
          <ol key={index} className="list-decimal pl-5 space-y-1 mt-4">
            {items.map((item, i) => (
              <li key={i} style={{ color: "var(--color-text-muted)" }}>
                {item.replace(/^\d\.\s*/, "").replace(/\*\*/g, "")}
              </li>
            ))}
          </ol>
        );
      }

      // Regular paragraph with inline bold
      const parts = paragraph.split(/(\*\*[^*]+\*\*)/);
      return (
        <p key={index} className="mt-4" style={{ color: "var(--color-text-muted)" }}>
          {parts.map((part, i) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return (
                <strong key={i} style={{ color: "var(--color-text)" }}>
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <div className="pb-16">
      <article className="section py-12">
        {/* Back link */}
        <Link
          href="/questions"
          className="inline-flex items-center gap-1 text-sm mb-8 link-brand"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
          Back to questions
        </Link>

        {/* Topic tag */}
        <span className="tag mb-4">{question.topic}</span>

        {/* Question title */}
        <h1
          className="text-2xl md:text-3xl font-semibold leading-tight mt-2"
          style={{ color: "var(--color-text)" }}
        >
          {question.question}
        </h1>

        {/* Answer content */}
        <div className="mt-8 max-w-2xl">
          {renderContent(question.content)}
        </div>

        {/* Related questions */}
        <div className="mt-12 pt-8" style={{ borderTop: "1px solid var(--color-border-light)" }}>
          <h2 className="text-lg font-medium mb-4" style={{ color: "var(--color-text)" }}>
            Related questions
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {QUESTIONS.filter((q) => q.topic === question.topic && q.slug !== question.slug)
              .slice(0, 2)
              .map((related) => (
                <Link
                  key={related.slug}
                  href={`/questions/${related.slug}`}
                  className="card-interactive group"
                >
                  <span className="tag mb-2">{related.topic}</span>
                  <h3
                    className="text-sm font-medium"
                    style={{ color: "var(--color-text)" }}
                  >
                    {related.question}
                  </h3>
                </Link>
              ))}
          </div>
        </div>
      </article>
    </div>
  );
}


