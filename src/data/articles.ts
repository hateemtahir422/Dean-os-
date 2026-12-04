export interface PracticalExample {
  scenario: string;
  implementation: string;
}

export interface ArticleSection {
  heading: string;
  body: string;
  commonMistakes?: string[];
  practicalSteps?: string[];
  practicalExample?: PracticalExample;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  category: 'Daily Routines' | 'Habit Building' | 'Self-Discipline' | 'Personal Development';
  readTime: string;
  publishedDate: string;
  takeaways: string[];
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'how-to-build-a-daily-routine-that-works',
    title: 'How to Build a Daily Routine That Actually Works',
    excerpt: 'A good daily routine should make your life easier, not fill every hour with tasks. Yet many people create schedules that look perfect on paper and become difficult to follow after just a few days.',
    metaDescription: 'Build a daily routine that actually works by starting with your real responsibilities, using daily anchors, matching tasks to energy, and planning for disruptions.',
    category: 'Daily Routines',
    readTime: '6 min read',
    publishedDate: 'November 2026',
    takeaways: [],
    sections: [
      {
        heading: '',
        body: 'The problem is often that the routine is built around an ideal day rather than real life. Work takes longer than expected, family responsibilities appear, energy changes, and unexpected problems interrupt the plan.\n\nA routine that actually works needs to be realistic, flexible, and simple enough to repeat. Here is how to build one that supports your responsibilities without making your day feel controlled by a timetable.',
      },
      {
        heading: '1. Start With Your Actual Responsibilities',
        body: 'Before choosing a wake-up time or adding habits, understand what your day already requires.\n\nThink about the commitments you cannot easily change. These might include work, school, childcare, meals, commuting, household responsibilities, or regular appointments.\n\nWrite down the most important fixed commitments first. Then look at the time that remains.\n\nFor example, a student who attends classes in the morning should not copy a routine designed for someone who works from home. A parent with young children may need a different morning plan every day.\n\nYour routine should fit your circumstances instead of forcing you to live according to somebody else\'s schedule.\n\n**Try this:** Write down your three most important daily responsibilities. Build your routine around those before adding anything else.',
      },
      {
        heading: '2. Build Your Routine Around Anchors',
        body: 'An anchor is an activity that already happens at a fairly predictable time. It gives your routine a natural starting point.\n\nExamples include:\n\n- Waking up.\n- Eating breakfast.\n- Starting work or classes.\n- Having lunch.\n- Finishing work.\n- Going to bed.\n\nAttach small habits to these existing activities.\n\nFor example, you could review your priorities after breakfast, take a short walk after lunch, or prepare your clothes after dinner.\n\nThis is often easier than creating several new time slots because you are connecting new behaviors to activities that already belong in your day.\n\nStart with two or three useful habits. Once they become easier to repeat, consider adding another.',
      },
      {
        heading: '3. Match Important Tasks to Your Energy',
        body: 'Not every hour of the day feels the same. Some people concentrate best in the morning, while others become more productive later.\n\nPay attention to when you naturally feel alert and when your energy usually drops.\n\nTry placing demanding tasks during your stronger concentration periods. Leave simpler activities, such as organizing files or responding to routine messages, for times when you have less energy.\n\nFor example, if you focus better in the morning, use that time for studying, writing, or important work. If evenings are your strongest period, adjust your schedule accordingly.\n\nYou do not need to become a morning person to build a productive routine. You need to understand your own working patterns.',
      },
      {
        heading: '4. Leave Room for Unexpected Events',
        body: 'A routine with no flexibility can fall apart as soon as something takes longer than expected.\n\nIf you schedule every minute, a delayed meeting or an unexpected responsibility can disrupt the rest of your day.\n\nInstead, leave some open space between important activities. Avoid assuming that every task will take exactly the amount of time you expect.\n\nFor example, if you think a task will take one hour, do not immediately schedule another demanding task with no break afterward.\n\nAlso decide which activities can be moved if your day becomes busy.\n\nA flexible routine is not an excuse to avoid responsibilities. It is a way to make your plan realistic enough to survive ordinary interruptions.',
      },
      {
        heading: '5. Create a Simple Morning and Evening Routine',
        body: 'Your morning and evening habits can help give your day structure. They do not need to be complicated.\n\nA practical morning routine might include:\n\n- Getting out of bed.\n- Washing up and getting dressed.\n- Drinking water and having breakfast.\n- Reviewing your most important task.\n- Starting your first responsibility.\n\nYour evening routine should make the following day easier.\n\nYou might prepare your clothes, organize your workspace, check tomorrow\'s commitments, and reduce distractions before bedtime.\n\nAvoid filling these routines with too many habits. If your morning takes an hour to complete before you can start your actual responsibilities, it may be unnecessarily complicated.\n\nChoose activities that genuinely help you.',
      },
      {
        heading: '6. Know What to Do When Your Routine Falls Apart',
        body: 'Missing a habit does not mean your routine has failed.\n\nYou might wake up late, become sick, face an urgent responsibility, or simply have a difficult day. These things happen.\n\nThe mistake is treating one missed day as a reason to abandon the entire plan.\n\nInstead, create a smaller version of your routine for difficult days.\n\nFor example:\n\n- If you cannot complete a full workout, take a short walk.\n- If you cannot study for an hour, review your notes for ten minutes.\n- If you cannot complete your full evening routine, prepare one important thing for tomorrow.\n\nThe goal is not to perform perfectly every day. It is to maintain a reasonable connection with the habits that matter.\n\nWhen you return to your normal schedule, continue without trying to compensate for every missed activity.',
      },
      {
        heading: '7. Build and Adjust Your Routine One Week at a Time',
        body: 'Do not try to change your entire lifestyle overnight. Give yourself a simple starting plan.\n\n**Day 1:** Write down your fixed responsibilities and commitments.\n\n**Day 2:** Identify your most important daily task.\n\n**Day 3:** Choose two small habits to attach to existing activities.\n\n**Day 4:** Notice when your energy is highest and lowest.\n\n**Day 5:** Add some flexibility to your schedule.\n\n**Day 6:** Prepare a simple morning or evening routine.\n\n**Day 7:** Review what worked and what felt unrealistic.\n\nAfter the first week, keep the habits that helped and adjust the ones that created unnecessary pressure.\n\nA routine should improve as you learn more about your own needs.',
      },
      {
        heading: 'Frequently Asked Questions',
        body: '**How many habits should I include in my daily routine?**\n\nStart with two or three. Adding too many habits at once can make your routine difficult to maintain.\n\n**Should I wake up early to be productive?**\n\nNot necessarily. A consistent schedule that fits your responsibilities and sleep needs is more useful than waking up early simply because other people do.\n\n**How long does it take to build a routine?**\n\nThere is no universal timeline. It depends on the habit, your circumstances, and how consistently you practice it. Focus on repetition rather than a fixed number of days.\n\n**What should I do if I miss a day?**\n\nReturn to your routine when you can. Do not treat one missed day as a reason to stop.\n\n**Should I follow the same routine every day?**\n\nYour main habits can stay consistent, but your schedule may need to change depending on work, family responsibilities, energy, and other commitments.',
      },
      {
        heading: 'Final Thoughts',
        body: 'A useful daily routine is not the one with the most activities or the strictest timetable. It is the one that helps you manage your responsibilities while leaving enough room for real life.\n\nStart with what already matters, add a few manageable habits, and adjust your plan when something is not working.\n\nYou do not need a perfect day to make progress. You need a routine you can realistically return to, day after day.',
      },
    ],
  },
  {
    slug: 'how-to-develop-self-discipline-without-motivation',
    title: 'How to Develop Self-Discipline Without Depending on Motivation',
    excerpt: 'Motivation is a fickle feeling that disappears when work gets hard. Learn how to build reliable procedural discipline through environmental design and low-friction triggers.',
    metaDescription: 'Develop lasting self-discipline without relying on motivation through smart environment design, low-friction starts, and daily systems.',
    category: 'Self-Discipline',
    readTime: '6 min read',
    publishedDate: 'November 2026',
    takeaways: [
      'Motivation is an emotional state influenced by sleep, blood sugar, and stress; discipline is a procedural system.',
      'Disciplined people do not have superhuman willpower; they reduce environmental friction for good choices and increase friction for bad ones.',
      'Action produces motivation, not the other way around.',
      'Lowering your initiation threshold to a five-minute start makes showing up nearly effortless.',
    ],
    sections: [
      {
        heading: '1. The Motivation Myth: Why Waiting to "Feel Like It" Keeps You Stuck',
        body: 'We often believe that productive people possess an endless reservoir of drive and enthusiasm. In reality, motivation is a temporary neurological reaction to novelty or acute urgency. When you rely on feeling inspired to write, study, or handle client outreach, your output becomes as erratic as the weather. Self-discipline is the quiet decision to follow through on a commitment long after the initial excitement has faded.',
        commonMistakes: [
          'Waiting for the "right mood" or ideal conditions before opening your work.',
          'Interpreting a lack of enthusiasm as a sign that you are in the wrong career or field.',
          'Consuming endless motivational videos instead of taking the first physical step.',
        ],
      },
      {
        heading: '2. Environmental Architecture: Replacing Willpower With Friction',
        body: 'Every decision you make throughout the day drains mental energy. If you must use willpower to resist checking social media, ignore notifications, and find your study materials, you will exhaust yourself before you even begin. True discipline is engineered into your physical and digital surroundings before the workday starts.',
        practicalSteps: [
          'Prepare your workspace the night before: leave your notebook open to the exact page or your code editor to the relevant file.',
          'Increase friction on distractions: place your phone in another room or inside a drawer before your focus block starts.',
          'Establish a simple physical trigger to mark the start of work, such as putting on noise-cancelling headphones or filling a water glass.',
        ],
        practicalExample: {
          scenario: 'An independent creator intends to write client proposals from 1:00 PM to 2:00 PM. Their smartphone sits right next to the keyboard, buzzing with group chat notifications. They spend 45 minutes answering messages and accomplish nothing.',
          implementation: 'At 12:55 PM, they place the phone on silent in the kitchen. When they sit at the desk, only the proposal document is open on their screen. Without the visual cue and vibration, they complete two full proposals in 50 minutes.',
        },
      },
      {
        heading: '3. Lowering the Initiation Threshold (The 5-Minute Entry Rule)',
        body: 'The greatest resistance occurs in the seconds immediately before starting. The human brain naturally exaggerates the discomfort of an upcoming task. Once you cross the threshold into motion, psychological resistance drops dramatically. The secret to discipline is making the entry point absurdly small.',
        practicalSteps: [
          'Reduce the initial requirement: commit to reading just one page, writing three bullet points, or reviewing one problem.',
          'Tell yourself you are free to stop after five minutes if you genuinely wish to.',
          'Celebrate the act of starting: the victory is showing up at the appointed time, regardless of how modest the initial output appears.',
        ],
      },
      {
        heading: '4. Tracking Action Over Emotion',
        body: 'When reviewing your day, measure what you physically did rather than how you felt while doing it. A study session conducted while feeling sluggish and uninspired still counts 100% toward your mastery. Separating your identity from transient moods is the foundation of emotional resilience.',
        commonMistakes: [
          'Discounting solid work because it felt tedious or uninspiring.',
          'Allowing a single low-energy day to derail your long-term plan.',
        ],
      },
      {
        heading: '5. Conclusion: Discipline Is Freedom in Disguise',
        body: 'When you no longer depend on motivation, you gain true personal autonomy. You show up because you made a calm promise to yourself. By designing a clean environment and taking small initial steps, discipline transforms from an exhausting battle into a peaceful daily habit.',
      },
    ],
  },
  {
    slug: 'how-to-break-bad-habits-and-replace-them',
    title: 'How to Break Bad Habits and Replace Them With Better Ones',
    excerpt: 'Willpower alone rarely breaks an unwanted habit. Discover how to identify hidden triggers, substitute the reward, and track your streak separately for lasting behavioral change.',
    metaDescription: 'Break bad habits and replace them with healthy routines using trigger swapping, physical friction, and honest non-punitive tracking.',
    category: 'Habit Building',
    readTime: '7 min read',
    publishedDate: 'November 2026',
    takeaways: [
      'Bad habits cannot be erased into an empty void; they must be thoughtfully replaced.',
      'Every unwanted behavior satisfies a real emotional or physical need (stress relief, novelty, or decompression).',
      'Adding physical friction to the bad habit breaks the automatic subconscious loop.',
      'Keep habit cessation tracking strictly separate from daily productivity tasks to protect your self-worth.',
    ],
    sections: [
      {
        heading: '1. The Problem With Pure Prohibition: Why "Just Stop" Never Works',
        body: 'When attempting to quit an unwanted habit—whether it is late-night phone doomscrolling, compulsive snacking, or chronic avoidance of difficult tasks—our standard strategy is sheer prohibition: "I must never do this again." Yet behavioral psychology consistently shows that white-knuckled suppression only heightens mental fixation. When you banish a behavior without providing an alternative outlet for the underlying tension, your willpower eventually drains and the habit returns with greater force.',
        commonMistakes: [
          'Relying solely on willpower without altering the environment.',
          'Keeping the source of temptation within arm\'s reach.',
          'Believing that a single slip-up means you are incapable of change.',
        ],
      },
      {
        heading: '2. Deconstructing the Habit Loop: Cue, Routine, and Reward',
        body: 'Every automatic habit consists of three components: a Cue (the trigger that sparks the impulse), a Routine (the physical or digital behavior you perform), and a Reward (the emotional or neurochemical payoff your brain receives). Successful habit change preserves the cue and the reward, while inserting a harmless or positive routine in the middle.',
        practicalSteps: [
          'Identify the Cue: Pinpoint the precise time, location, emotional state, and preceding event when the urge occurs (e.g., feeling drained in bed at 10:45 PM).',
          'Uncover the True Reward: Ask yourself what the bad habit actually provides. Doomscrolling is rarely about the news; it is about cognitive numbness and temporary escape from daytime pressure.',
          'Design the Replacement Routine: Select an alternative action that provides calm decompression without the algorithmic addiction or blue light (such as a physical book, breathing exercises, or a warm cup of herbal tea).',
        ],
        practicalExample: {
          scenario: 'A professional spends 75 minutes every night doomscrolling social media feeds in bed, waking up groggy with dry eyes and regretting lost sleep.',
          implementation: 'They place the phone charger across the room in the hallway. On their bedside table, they place an engaging paperback fiction novel. When they get into bed, the cue (lying down) triggers opening the book. The brain receives the needed decompression and narrative escape, and they fall asleep naturally within 20 minutes.',
        },
      },
      {
        heading: '3. Adding Friction to the Unwanted Behavior',
        body: 'Unwanted habits flourish because modern apps and snacks are engineered to have zero friction. You can unlock your phone and begin scrolling within two seconds. By deliberately inserting physical delays and barriers, you force your conscious brain to wake up and make an intentional choice before the automated impulse finishes.',
        practicalSteps: [
          'Log out of social media apps and streaming accounts after every use.',
          'Use device grayscale mode in the evening to make screen content visually unappealing.',
          'Establish a mandatory 3-minute pause rule: whenever the craving hits, drink a full glass of water and wait three minutes before taking any action.',
        ],
        commonMistakes: [
          'Assuming you will remember your good intentions in the heat of a strong craving.',
          'Leaving easy access pathways intact and expecting discipline to prevail.',
        ],
      },
      {
        heading: '4. Why Habit Tracking Must Be Isolated From Daily Tasks',
        body: 'A fundamental design principle of TechSSP is keeping the Bad Habit Streak Tracker completely independent from your daily routine checklist. If you miss a study session, that is merely an unfinished to-do item to handle tomorrow. If you slip on your target habit, you log an honest NO, note the trigger, and rebuild your streak. Isolating the habit tracker protects your overall confidence from catastrophic collapse.',
        practicalSteps: [
          'Log your habit status honestly once per day during your evening review.',
          'When you answer YES, celebrate the quiet milestone without overconfidence.',
          'If you slip, log NO calmly, analyze what environmental friction failed, adjust the setup, and start fresh the next morning.',
        ],
      },
      {
        heading: '5. Conclusion: Rewiring Takes Patience, Not Punishment',
        body: 'Breaking an unwanted habit is not an indictment of your character; it is a design problem in your daily environment. Adjust the friction, honor the underlying need with a healthy surrogate, and allow your new neurological pathways to strengthen day by day.',
      },
    ],
  },
  {
    slug: 'how-to-stay-consistent-when-you-dont-feel-motivated',
    title: 'How to Stay Consistent When You Don\'t Feel Motivated',
    excerpt: 'Consistency is not about peak performance every day; it is about refusing to drop to zero. Learn the Minimum Viable Day rule and how to maintain momentum on low-energy days.',
    metaDescription: 'Stay consistent even when motivation disappears using the Minimum Viable Day method and simple task scaling without quitting.',
    category: 'Personal Development',
    readTime: '6 min read',
    publishedDate: 'November 2026',
    takeaways: [
      'Consistency does not require heroic output every day; it requires protecting your baseline.',
      'A Minimum Viable Day protocol allows you to make progress even during illness, exhaustion, or emotional stress.',
      'Scaling down the scope of a task preserves the identity of showing up.',
      'Perfectionism is the enemy of consistency: an average effort on a bad day is what creates long-term success.',
    ],
    sections: [
      {
        heading: '1. The Perfectionism Trap: Why All-or-Nothing Thinking Destroys Consistency',
        body: 'When people experience low energy, fatigue, or sadness, their standard reaction is total surrender: "I can\'t do my full two-hour study session or finish all five tasks, so today is completely wasted." This binary mindset—believing that anything less than 100% effort equals failure—is the primary reason people quit routines. Life is inherently uneven. Long-term consistency is maintained not by avoiding low-energy days, but by having a clear protocol for how to navigate them.',
        commonMistakes: [
          'Equating low energy with personal laziness.',
          'Canceling entire days because conditions are not ideal.',
          'Attempting to overcompensate the following day with exhausting 12-hour work marathons.',
        ],
      },
      {
        heading: '2. The "Minimum Viable Day" Protocol',
        body: 'Every resilient system has an emergency low-power mode. When your phone battery drops to 5%, it dims the screen and suspends background animations so critical calls still go through. You need the exact same mechanism for your personal routine. When energy is at 20%, you should not attempt 100% output. Instead, execute your pre-defined "Floor Version" of the routine.',
        practicalSteps: [
          'Define the Full Version and Floor Version for every major commitment.',
          'Full Study: 2 hours of deep problem-solving. Floor Version: 15 minutes of reviewing key summary flashcards.',
          'Full Workout: 45 minutes of heavy exercise. Floor Version: 10 minutes of gentle mobility stretches.',
          'Full Outreach: 10 personalized client messages. Floor Version: 1 follow-up message to an existing contact.',
        ],
        practicalExample: {
          scenario: 'An academy learner wakes up with a throbbing headache and sinus congestion. Their schedule calls for two hours of challenging mathematics practice. Overwhelmed by the thought, they stay in bed all day and fall three days behind schedule.',
          implementation: 'They activate their Minimum Viable Day rule: they sit up for 15 minutes, calmly review one page of formula summaries, tick the baseline box, and rest guilt-free. The habit of showing up is preserved, and they resume full study the next day with confidence.',
        },
      },
      {
        heading: '3. Detaching Physical Action From Emotional Weather',
        body: 'Professional writers, athletes, and craftsmen do not consult their feelings before beginning their work. They treat their commitments like professional appointments. You do not ask yourself if you "feel inspired" to brush your teeth before bed; it is an automatic hygiene habit. When you treat your daily anchors with the same calm neutrality, you stop negotiating with internal resistance.',
        practicalSteps: [
          'Stop asking yourself "how do I feel about doing this?" before sitting down.',
          'Tell yourself: "I am feeling tired today, and that is completely okay. I will still complete my 10-minute baseline."',
          'Acknowledge internal resistance without allowing it to control your hands and feet.',
        ],
      },
      {
        heading: '4. The Cumulative Power of Never Dropping to Zero',
        body: 'Maintaining a baseline preserves the psychological momentum chain. When you skip a task entirely, starting again tomorrow requires overcoming heavy static friction. When you complete even 15 minutes, tomorrow feels like a natural continuation. Consistency is a muscle that strengthens every time you show up under less-than-ideal conditions.',
        commonMistakes: [
          'Believing that a 15-minute session is "too small to matter."',
          'Feeling guilty for using the Floor Version instead of celebrating your resilience.',
        ],
      },
      {
        heading: '5. Conclusion: Average Days Win the Long Game',
        body: 'Anyone can be productive on days filled with high energy and sunshine. The people who achieve genuine mastery are those who show up quietly and execute their baseline on gray, uninspired Tuesday afternoons. Honor your floor, be gentle with your limits, and keep the chain unbroken.',
      },
    ],
  },
  {
    slug: 'how-to-plan-your-day-without-feeling-overwhelmed',
    title: 'How to Plan Your Day Without Feeling Overwhelmed',
    excerpt: 'Endless to-do lists create anxiety and paralysis. Learn the Rule of Three, how to time-block with breathing room, and how to end each day with peaceful clarity.',
    metaDescription: 'Plan your day without feeling overwhelmed using the Rule of Three, realistic time blocking, buffer space, and calm evening reviews.',
    category: 'Daily Routines',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    takeaways: [
      'Long to-do lists scatter mental energy and generate background anxiety.',
      'The Rule of Three forces healthy prioritization by focusing on exactly three high-impact outcomes.',
      'Time-blocking with generous transition buffers prevents the frantic rush between tasks.',
      'A structured 10-minute evening review closes today\'s mental ledger so you can sleep peacefully.',
    ],
    sections: [
      {
        heading: '1. The Paradox of the Mega-To-Do List',
        body: 'Writing down fifteen to twenty tasks on a notepad or app provides a fleeting rush of ambition, but in practice, it paralyzes the brain. When everything appears urgent, your working memory becomes overwhelmed. You spend valuable mental bandwidth constantly deciding what to tackle next, and guilt lingers because you know you cannot possibly finish everything. True productivity is not about doing as many things as possible; it is about doing the right things with deep attention.',
        commonMistakes: [
          'Treating every incoming email, message, and chore as having equal priority.',
          'Scheduling back-to-back blocks without accounting for human fatigue and transit.',
          'Carrying unfinished tasks over day after day without questioning their necessity.',
        ],
      },
      {
        heading: '2. The Rule of Three: Selecting Your Core Daily Focus',
        body: 'Human cognitive capacity for intense, high-level analytical focus is limited to roughly 3 to 4 hours per day. By constraining your primary ambitions to exactly three meaningful outcomes each day, you align your expectations with biological reality.',
        practicalSteps: [
          'Each morning or the evening before, ask yourself: "If I could only accomplish three things today before clocking out, which three would make this day a clear win?"',
          'Assign these three priority tasks to your morning and early-afternoon focus blocks.',
          'Treat all other minor chores (inbox processing, light filing, quick errands) as secondary tasks that you only touch once the primary three are completed.',
        ],
        practicalExample: {
          scenario: 'A freelance developer lists 14 tasks for Tuesday including fixing bugs, updating their website, redesigning logos, sorting old emails, studying a framework, and organizing their desk. By 3:00 PM they have only cleaned their desk and sorted emails, leaving the core client work untouched.',
          implementation: 'They narrow their daily list to the Rule of Three: 1) Resolve the authentication bug (9:30–11:30 AM), 2) Send client update emails (1:00–2:00 PM), and 3) Study framework docs (2:00–3:00 PM). Minor chores are either batched into evening free time or eliminated. They finish the day with genuine accomplishments.',
        },
      },
      {
        heading: '3. Designing Time Blocks With Breathing Room',
        body: 'A schedule that looks like a tightly packed grid with zero white space will inevitably cause anxiety. If a morning task runs twenty minutes over, every subsequent task is knocked off balance, leading to a frantic rush. Build breathing room directly into your day.',
        practicalSteps: [
          'Group similar tasks into coherent blocks rather than constantly switching contexts.',
          'Leave 20 to 30 minutes of open white space between major blocks to rest, hydrate, and prepare.',
          'Protect dedicated personal slots—such as meals, prayer, or light outdoor walking—with the same respect you give to work meetings.',
        ],
        commonMistakes: [
          'Treating white space in your calendar as "wasted time" that needs to be filled with more work.',
          'Multi-tasking across different projects during a single focus block.',
        ],
      },
      {
        heading: '4. The 10-Minute Evening Review: Closing Today\'s Ledger',
        body: 'Subconscious anxiety and insomnia frequently stem from unclosed open loops. When you close your laptop with half-finished tasks and no plan for tomorrow, your brain stays in a state of low-grade alert all night. A brief evening reflection allows you to officially close the workday.',
        practicalSteps: [
          'Open your daily checklist and check off what you accomplished.',
          'Calmly observe any incomplete items: decide whether to schedule them for tomorrow or discard them.',
          'Write down tomorrow\'s Rule of Three priorities so you wake up with complete clarity and zero morning dread.',
          'Shut down your workspace and transition fully into personal evening relaxation.',
        ],
      },
      {
        heading: '5. Conclusion: Calm Planning Is True Self-Care',
        body: 'Planning your day should bring relief and calm, not anxiety. When you limit your scope to three meaningful priorities, give yourself generous buffer space, and close the day with an evening review, productivity stops feeling like a treadmill and becomes a peaceful, sustainable daily companion.',
      },
    ],
  },
];

export function countWords(text: string): number {
  return text
    .replace(/\*\*/g, '')
    .trim()
    .split(/\s+/)
    .filter((word) => Boolean(word) && word !== '-').length;
}

/**
 * Computes the actual word count of an article's authored body content
 * (title, excerpt, key takeaways, and all sections including callouts),
 * excluding site navigation, footer, UI chrome labels, and related links.
 */
export function calculateArticleWordCount(article: Article): number {
  const parts: string[] = [
    article.title,
    article.excerpt,
    ...article.takeaways,
  ];

  for (const section of article.sections) {
    parts.push(section.heading, section.body);
    if (section.commonMistakes) {
      parts.push(...section.commonMistakes);
    }
    if (section.practicalSteps) {
      parts.push(...section.practicalSteps);
    }
    if (section.practicalExample) {
      parts.push(
        section.practicalExample.scenario,
        section.practicalExample.implementation
      );
    }
  }

  return parts.reduce((total, text) => total + countWords(text), 0);
}
