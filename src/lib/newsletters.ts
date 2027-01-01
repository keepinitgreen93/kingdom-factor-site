export interface NewsletterIssue {
  slug: string;
  month: string;
  publishedLabel: string;
  title: string;
  description: string;
  subject: string;
  preheader: string;
  theme: string;
  letter: string[];
  reflectionQuestion: string;
  quote: string;
  signsTitle: string;
  signs: { title: string; text: string }[];
  signsClosing: string;
  frameworkTitle: string;
  frameworkIntro: string;
  shifts: { from: string; to: string }[];
  practiceTitle: string;
  practiceIntro: string;
  practice: { title: string; text: string }[];
  resource: { title: string; text: string; href: string; label: string };
  continueTitle: string;
  continueText: string;
}

export const newsletters: NewsletterIssue[] = [
  {
    slug: "january-2027",
    month: "January 2027",
    publishedLabel: "Monthly Leadership Letter · January 2027",
    title: "Renew What Runs Beneath Your Leadership",
    description:
      "A practical four-part renewal practice for Christian leaders who want to strengthen the inner operating system beneath their leadership, drawn from Stop Leading Alone.",
    subject: "Renew What Runs Beneath Your Leadership",
    preheader:
      "A four-part renewal practice for the inner operating system beneath your leadership.",
    theme:
      "Your inner operating system \u2014 awareness, attention, rootedness, boundaries, and rest \u2014 shapes how you lead under pressure far more than your plans do.",
    letter: [
      "A new year naturally turns a leader\u2019s attention outward. Goals, budgets, launches, hires, and strategies deserve the center of the page. That outward focus is good.",
      "Stop Leading Alone invites you to hold one more subject on that page: what is happening within you while you lead. Leadership constantly pulls attention outward, yet your inner reality may shape your leadership more than almost anything else.",
      "Under the surface runs what the book calls your inner operating system \u2014 your thought patterns, emotional habits, level of rest, stress responses, spiritual grounding, and unexamined fears. It quietly shapes how you interpret pressure, respond under strain, and show up at home and on the team.",
      "In the moments that test you, leaders do not simply rise to the level of their intentions. They default to the level of their formation.",
      "This month, make a plan for the year ahead. And make equal room for the renewal beneath it.",
    ],
    reflectionQuestion: "What one rhythm is ready to be renewed beneath the surface of my leadership this year?",
    quote:
      "Leaders do not simply rise to the level of their intentions. They default to the level of their formation.",
    signsTitle: "Three signs your inner operating system may be running strained",
    signs: [
      {
        title: "You stay busy enough to avoid deeper reflection.",
        text: "A crowded calendar becomes a quiet way of avoiding the questions your inner life is raising. Motion looks like health while the soul grows thinner.",
      },
      {
        title: "You carry stress into every room you enter.",
        text: "The meeting, and then the drive home, and then the table at dinner all carry the same unsettled energy from earlier in the day.",
      },
      {
        title: "Nothing feels settled, even off the clock.",
        text: "Your body can rest while your attention keeps replaying a decision late into the night. The inner world no longer knows how to power down.",
      },
    ],
    signsClosing:
      "These descriptions are not complaints. They are clues. They reveal an internal system running on heightened alert. And because they are patterns, they can, by God\u2019s grace through intentional practice, be strengthened and retrained.",
    frameworkTitle: "Four movements toward a renewed inner operating system",
    frameworkIntro: "Renewal rarely happens by accident. It grows through rhythms.",
    shifts: [
      { from: "reacting on autopilot", to: "noticing what is happening within" },
      { from: "constant alertness", to: "recovered rhythms of rest" },
      { from: "performance-driven identity", to: "rootedness in Christ" },
      { from: "leading alone", to: "wise support and humility" },
    ],
    practiceTitle: "Give your inner operating system a 30-minute reset",
    practiceIntro: "Set aside half an hour, bring a notepad, and move through these four steps.",
    practice: [
      {
        title: "Notice.",
        text: "What happens to you when pressure rises? Do you speed up or shut down? Talk more or go silent? Become controlling or avoidant, more present to people or less?",
      },
      {
        title: "Trace the pattern.",
        text: "Name one recurring place where tension, hurry, fear, or spiritual thinness shows up. A pattern you can name, you can change.",
      },
      {
        title: "Renew one rhythm.",
        text: "Choose one rhythm for this month: prayerful reflection, honest self-examination, a true rest and recovery pattern, or a conversation in wise community. Start smaller than feels impressive.",
      },
      {
        title: "Invite one person.",
        text: "Leaders are often too close to their own patterns to see them clearly. Ask one trusted person to help you notice what has begun to feel normal and is no longer healthy.",
      },
    ],
    resource: {
      title: "The Resilience Reset 5-Day Challenge",
      text: "Use this five-day reset to name what this season has cost you, rebuild margin, practice honest reflection, and take small faithful steps back toward steadier leadership.",
      href: "/stop-leading-alone-free-resources/#the-resilience-reset-5-day-challenge",
      label: "Start the 5-Day Reset",
    },
    continueTitle: "Strengthen the inner life your leadership is leading from.",
    continueText: "Explore Stop Leading Alone and other books by John and Jim, or learn how Purpose Driven Consulting and Kingdom Factor help Christian leaders grow through executive coaching, consulting, and peer advisory community.",
  },
  {
    slug: "december-2026",
    month: "December 2026",
    publishedLabel: "Monthly Leadership Letter · December 2026",
    title: "What Will Outlast Your Effort?",
    description:
      "A practical multiplication practice for Christian leaders who want to develop people and build fruit that lasts, drawn from Stop Leading Alone.",
    subject: "What Will Outlast Your Effort?",
    preheader:
      "A four-step multiplication practice for developing people and building fruit that lasts.",
    theme: "Legacy is formed now, through the people, patterns, and responsibilities your leadership strengthens.",
    letter: [
      "December often invites leaders to measure the year by what was finished, fixed, gained, or grown. Those measures matter. They do not tell the whole story.",
      "Stop Leading Alone widens the question. Leadership is also measured by what is being formed in other people: greater wisdom, courage, ownership, integrity, and capacity to carry responsibility faithfully.",
      "Legacy is not reserved for the final chapter of your work. It is taking shape in the way you coach, delegate, tell the truth, share knowledge, and make room for others to grow.",
    ],
    reflectionQuestion: "What will outlast my effort because I led here?",
    quote: "Legacy is not something formed only at the end of leadership. It is being formed now.",
    signsTitle: "Three signs your leadership may be building dependence instead of multiplication",
    signs: [
      {
        title: "Important knowledge stays with you.",
        text: "People need your memory, judgment, or permission to move work forward because the thinking behind key decisions has not been shared.",
      },
      {
        title: "Delegation transfers tasks without developing judgment.",
        text: "Work leaves your desk, while the other person receives little context, coaching, or room to make a meaningful decision.",
      },
      {
        title: "Development keeps waiting for a calmer season.",
        text: "Mentoring and succession matter to you, yet immediate demands continue taking every available margin.",
      },
    ],
    signsClosing: "These signs are not a reason for guilt. They are an invitation to widen success from what you can accomplish today to what others can carry faithfully tomorrow.",
    frameworkTitle: "Four movements from personal capacity to lasting fruit",
    frameworkIntro: "Multiplication begins when developing others becomes part of the work itself.",
    shifts: [
      { from: "being indispensable", to: "developing capable people" },
      { from: "transferring tasks", to: "coaching sound judgment" },
      { from: "holding knowledge", to: "building shared wisdom" },
      { from: "short-term output", to: "fruit that continues beyond you" },
    ],
    practiceTitle: "Make one multiplication investment",
    practiceIntro: "Choose one person whose growth matters to the future of your team, organization, family, or ministry.",
    practice: [
      {
        title: "Notice potential.",
        text: "What strength, maturity, or emerging capacity do you see in this person?",
      },
      {
        title: "Share the why.",
        text: "Explain the values and judgment behind one responsibility, not only the steps.",
      },
      {
        title: "Give meaningful ownership.",
        text: "What can this person decide, lead, or improve with clear boundaries and your support?",
      },
      {
        title: "Set a follow-up.",
        text: "Schedule time to reflect on what they learned, where they need coaching, and what they can carry next.",
      },
    ],
    resource: {
      title: "The Calling Reflection Guide",
      text: "Use this guide to reconnect your work with God’s assignment and name the fruit you hope your leadership produces in people, culture, and legacy.",
      href: "/stop-leading-alone-free-resources/#the-calling-reflection-guide",
      label: "Open the Calling Reflection Guide",
    },
    continueTitle: "Build people and practices that can carry faithful leadership forward.",
    continueText: "Explore Stop Leading Alone and other books by John and Jim, or learn how Purpose Driven Consulting and Kingdom Factor help Christian leaders grow through executive coaching, consulting, and peer advisory community.",
  },
  {
    slug: "november-2026",
    month: "November 2026",
    publishedLabel: "Monthly Leadership Letter · November 2026",
    title: "What Your Team Learns From What You Repeat",
    description:
      "A practical culture check for Christian leaders who want their stated values to become daily team experience, drawn from Stop Leading Alone.",
    subject: "What Your Team Learns From What You Repeat",
    preheader:
      "A four-step culture check for turning stated values into daily leadership practice.",
    theme: "Culture grows from the daily patterns your leadership makes normal.",
    letter: [
      "Your team learns from more than your plans, speeches, or values statements. They learn from what happens in meetings, how tension is handled, what receives praise, what gets clarified, and what quietly slides.",
      "Over time, repeated moments become the lived culture. People notice whether truth can be spoken, whether expectations stay clear, whether mistakes lead to growth, and whether leaders act in ways that match their convictions.",
      "Stop Leading Alone reminds us that culture is not fixed. Leaders can help reshape it by changing what they repeat, clarify, reward, and confront.",
    ],
    reflectionQuestion: "What is my daily leadership teaching people to believe is normal here?",
    quote: "Culture is not mostly what is stated. Culture is what is reinforced.",
    signsTitle: "Three signs your culture may be teaching a different lesson than your values",
    signs: [
      {
        title: "People read your mood more than your expectations.",
        text: "When direction changes with pressure or tone, the team learns to watch the leader instead of trusting a clear standard.",
      },
      {
        title: "Hard conversations keep getting postponed.",
        text: "People begin guessing instead of knowing. Standards become uneven, and quiet frustration replaces direct, respectful truth.",
      },
      {
        title: "The behavior you reward conflicts with the value you name.",
        text: "You may speak about teamwork, honesty, or care for people while daily recognition favors individual heroics, silence, or constant availability.",
      },
    ],
    signsClosing: "These signs are not an invitation to blame yourself or your team. They are an invitation to notice what has become normal and take responsibility for one healthier pattern.",
    frameworkTitle: "Four movements from stated values to lived culture",
    frameworkIntro: "Values become culture when people can see and experience them in repeated behavior.",
    shifts: [
      { from: "values on paper", to: "observable behavior" },
      { from: "unclear expectations", to: "clear, shared standards" },
      { from: "avoiding tension", to: "direct, dignifying conversation" },
      { from: "occasional emphasis", to: "consistent reinforcement" },
    ],
    practiceTitle: "Take a 20-minute culture reinforcement audit",
    practiceIntro: "Choose one value you want your team to experience more clearly, then work through these four steps.",
    practice: [
      {
        title: "Name the value.",
        text: "Which value matters most in this season: honesty, trust, stewardship, teamwork, courage, or something else?",
      },
      {
        title: "Notice the pattern.",
        text: "What repeated meeting habit, response, reward, or silence is teaching people something different?",
      },
      {
        title: "Define the behavior.",
        text: "What would this value look like in one observable action your team can understand and repeat?",
      },
      {
        title: "Reinforce it this week.",
        text: "Clarify the expectation, model it yourself, recognize it when you see it, and address the old pattern with dignity.",
      },
    ],
    resource: {
      title: "Team Alignment Assessment",
      text: "Use this assessment to see whether your team has shared clarity around purpose, roles, communication, trust, decisions, and daily values.",
      href: "/stop-leading-alone-free-resources/#team-alignment-assessment",
      label: "Open the Team Alignment Assessment",
    },
    continueTitle: "Make your values visible in daily leadership.",
    continueText: "Explore Stop Leading Alone and other books by John and Jim, or learn how Purpose Driven Consulting and Kingdom Factor help Christian leaders grow through executive coaching, consulting, and peer advisory community.",
  },
  {
    slug: "october-2026",
    month: "October 2026",
    publishedLabel: "Monthly Leadership Letter · October 2026",
    title: "The Decision You Already Know You Need to Make",
    description:
      "A practical courage and integrity check for Christian leaders facing a hard decision, drawn from Stop Leading Alone.",
    subject: "The Decision You Already Know You Need to Make",
    preheader:
      "A four-question courage check for acting with truth and integrity under pressure.",
    theme: "Courageous integrity turns private conviction into faithful action, even while fear is present.",
    letter: [
      "Some leadership decisions are unclear. Others are painfully clear. You already know the conversation that needs to happen, the boundary that needs to be set, or the truth that needs to be named.",
      "Delay can look wise for a while. You gather one more fact, wait for a cleaner moment, or protect short-term peace. Meanwhile, the strain grows in you, your relationships, and your culture.",
      "Stop Leading Alone joins courage with integrity. Courage gives conviction movement. Integrity keeps that movement aligned with what is true, good, and entrusted by God.",
    ],
    reflectionQuestion: "What do I already know is true, and what faithful action does it require?",
    quote: "Courage is not the absence of fear. It is the willingness to do what is true and necessary while fear is still present.",
    signsTitle: "Three signs that delay may be wearing the clothes of wisdom",
    signs: [
      {
        title: "You keep waiting for a painless moment.",
        text: "The same issue remains after more time, more thought, and more prayer. The hoped-for clean option never arrives.",
      },
      {
        title: "You call comfort “peace.”",
        text: "You preserve short-term ease while trust thins, expectations blur, or a needed boundary remains unspoken.",
      },
      {
        title: "You need to control the outcome before you act.",
        text: "You know the faithful step, yet you hesitate until approval, certainty, or protection from criticism feels guaranteed.",
      },
    ],
    signsClosing: "These signs are not a call to rush. They are an invitation to discern whether delay is serving wisdom or protecting fear.",
    frameworkTitle: "Four movements toward courageous integrity",
    frameworkIntro: "Faithful action grows when conviction, motive, and behavior come back into alignment.",
    shifts: [
      { from: "clarity alone", to: "truth expressed in action" },
      { from: "strategic delay", to: "wise, timely response" },
      { from: "self-protection", to: "stewardship of what God entrusted" },
      { from: "private conviction", to: "public obedience with dignity" },
    ],
    practiceTitle: "Take a 15-minute courage and integrity pause",
    practiceIntro: "Bring one delayed decision before God and write a plain answer to each question.",
    practice: [
      {
        title: "Name the truth.",
        text: "What do I already know is true here?",
      },
      {
        title: "Surface the fear.",
        text: "What am I afraid I will lose if I act?",
      },
      {
        title: "Define faithful action.",
        text: "What would courage with integrity look like in one specific conversation, boundary, or decision?",
      },
      {
        title: "Invite wise support.",
        text: "Who can help me test my motives, prepare well, and follow through without shame?",
      },
    ],
    resource: {
      title: "Courage & Integrity Under Pressure",
      text: "Use this decision worksheet to name the pressure, identify what fear is protecting, clarify the truthful action, and prepare to act with both courage and care.",
      href: "/stop-leading-alone-free-resources/#courage-integrity-worksheet",
      label: "Open the decision worksheet",
    },
    continueTitle: "Let truth become faithful action.",
    continueText: "Explore Stop Leading Alone and other books by John and Jim, or learn how Purpose Driven Consulting and Kingdom Factor help Christian leaders grow through executive coaching, consulting, and peer advisory community.",
  },
  {
    slug: "september-2026",
    month: "September 2026",
    publishedLabel: "Monthly Leadership Letter · September 2026",
    title: "When Good Responsibilities Pull Your Life Out of Alignment",
    description:
      "A practical whole-life alignment check for reconnecting faith, work, family, and rest, drawn from Stop Leading Alone.",
    subject: "When Good Responsibilities Pull Your Life Out of Alignment",
    preheader:
      "A four-part alignment check for reconnecting faith, work, family, and rest.",
    theme: "Whole-life leadership begins when faith, work, family, and rest belong to one coherent life under God.",
    letter: [
      "Most Christian leaders do not choose a fragmented life. Drift often begins with good motives: serving people, stewarding opportunity, meeting a need, or carrying a demanding season.",
      "Over time, temporary strain can become a normal pattern. Work receives your best attention. Family receives what remains. Prayer becomes emergency maintenance. Rest happens physically while your mind stays on call.",
      "Stop Leading Alone calls this a question of congruence. The goal is not a perfectly balanced calendar. It is a life in which your faith, decisions, relationships, pace, and private character tell the same story.",
    ],
    reflectionQuestion: "Which part of my life is no longer connected to the whole?",
    quote: "Christian leadership is not only about behavior. It is about congruence.",
    signsTitle: "Three signs your life may be drifting out of alignment",
    signs: [
      {
        title: "Work follows you into every room.",
        text: "Your body is home while your attention stays with unfinished decisions, tension, or tomorrow’s demands.",
      },
      {
        title: "Faith feels separate from practical leadership.",
        text: "Prayer and Scripture remain important, yet they rarely shape your pace, emotional posture, money choices, or response to conflict in real time.",
      },
      {
        title: "Endurance has become your measure of faithfulness.",
        text: "You assume that continuing to function means the current way of leading is forming you well.",
      },
    ],
    signsClosing: "These signs are not an invitation to shame. They are an invitation to tell the truth early, before a demanding season becomes a divided life.",
    frameworkTitle: "Four movements toward whole-life leadership",
    frameworkIntro: "Integration grows through honest attention and one faithful change at a time.",
    shifts: [
      { from: "unexamined accumulation", to: "noticing what has drifted" },
      { from: "managing appearances", to: "naming what is true" },
      { from: "compartmentalized faith", to: "faith shaping daily decisions" },
      { from: "constant availability", to: "a rhythm that protects presence" },
    ],
    practiceTitle: "Take a 20-minute whole-life alignment check",
    practiceIntro: "Bring your calendar, a blank page, and a willingness to see your current season clearly.",
    practice: [
      {
        title: "Name the spheres.",
        text: "Write four headings: faith, work, family, and rest.",
      },
      {
        title: "Notice the drift.",
        text: "Under each heading, write one sentence about what is healthy and one about what feels thin, crowded, or disconnected.",
      },
      {
        title: "Trace the pressure.",
        text: "Ask, “What demand, fear, habit, or unexamined yes is pulling these parts apart?”",
      },
      {
        title: "Restore one rhythm.",
        text: "Choose one change for the next seven days that reconnects belief and practice: a protected meal, a decision pause, an honest conversation, or a true period of rest.",
      },
    ],
    resource: {
      title: "The Calling Reflection Guide",
      text: "Use this guide to name what God has placed in your hand, notice where current strategy competes with that assignment, and test your next decision through stewardship rather than pressure.",
      href: "/stop-leading-alone-free-resources/#the-calling-reflection-guide",
      label: "Open the Calling Reflection Guide",
    },
    continueTitle: "Lead from one coherent life.",
    continueText: "Explore Stop Leading Alone and other books by John and Jim, or learn how Purpose Driven Consulting and Kingdom Factor help Christian leaders grow through executive coaching, consulting, and peer advisory community.",
  },
  {
    slug: "august-2026",
    month: "August 2026",
    publishedLabel: "Monthly Leadership Letter · August 2026",
    title: "The Leadership Weight You Were Never Meant to Carry Alone",
    description:
      "Three signs of hidden leadership isolation and one practical step toward a wiser room, drawn from Stop Leading Alone.",
    subject: "The Leadership Weight You Were Never Meant to Carry Alone",
    preheader:
      "This month: three signs of hidden leadership isolation and one practical step toward a wiser room.",
    theme: "Strong leadership is not silent endurance. It is learning to carry responsibility with truth, wise counsel, and trusted support.",
    letter: [
      "Leadership can look strong on the outside while growing strained on the inside. You may keep making decisions, caring for people, and moving the mission forward while quietly carrying more than anyone knows.",
      "Stop Leading Alone was written for Christian business and ministry leaders facing that tension. The answer is not to abandon responsibility. It is to stop confusing isolation with strength.",
    ],
    reflectionQuestion: "Where do you need a wiser room?",
    quote: "There is a difference between carrying responsibility and carrying it alone.",
    signsTitle: "Three signs that isolation may be shaping your leadership",
    signs: [
      {
        title: "Important decisions stay private too long.",
        text: "You process high-stakes choices alone until your options feel narrow and the pressure feels personal.",
      },
      {
        title: "You appear steady while becoming reactive.",
        text: "Your competence is still visible, while urgency, fatigue, or frustration is quietly directing your pace.",
      },
      {
        title: "People know your results, not your reality.",
        text: "You have many relationships and few places where you can speak honestly about what leadership is costing you.",
      },
    ],
    signsClosing: "These signs do not mean you are weak or failing. They may mean it is time to seek connection, counsel, and accountability before pressure distorts your perspective.",
    frameworkTitle: "Five shifts toward healthier leadership",
    frameworkIntro: "The book describes five movements that help leaders become more integrated, discerning, and faithful over time.",
    shifts: [
      { from: "isolation", to: "connection" },
      { from: "control", to: "collaboration" },
      { from: "performance", to: "purpose" },
      { from: "knowledge", to: "wisdom" },
      { from: "success", to: "legacy" },
    ],
    practiceTitle: "Hold one 20-minute “wiser room” conversation",
    practiceIntro: "Choose one trusted person who can listen without flattery, speak with courage, and keep confidence.",
    practice: [
      {
        title: "Name the weight.",
        text: "Say, “Here is the leadership issue I have been carrying privately.”",
      },
      {
        title: "Invite perspective.",
        text: "Ask, “What might I be missing, avoiding, or assuming?”",
      },
      {
        title: "Choose one faithful step.",
        text: "Decide what you will do, say, stop, or seek next.",
      },
      {
        title: "Schedule follow-up.",
        text: "Give the relationship permission to ask what happened.",
      },
    ],
    resource: {
      title: "Do I Have a Wiser Room?",
      text: "Use this practical readiness checklist to consider whether your current relationships offer truth, perspective, challenge, encouragement, and spiritually grounded counsel.",
      href: "/stop-leading-alone-free-resources/#why-leaders-need-a-wiser-room",
      label: "Open the Wiser Room resource",
    },
    continueTitle: "Real conversations. Real support. Real leadership growth.",
    continueText: "Explore Stop Leading Alone and other books by John and Jim, or learn how Purpose Driven Consulting and Kingdom Factor help Christian leaders grow through executive coaching, consulting, and peer advisory community.",
  },
];

export const newsletterBySlug = (slug: string | undefined) =>
  newsletters.find((issue) => issue.slug === slug);
