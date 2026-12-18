export interface Comparison {
  slug: string
  name: string
  tagline: string
  /** 40-80 word answer right under h1 — AI-extractable snippet */
  snippet: string
  whatTheyDo: string
  features: { feature: string; desirio: string; competitor: string }[]
  pricing: { tier: string; desirio: string; competitor: string }[]
  chooseDesirio: string[]
  chooseCompetitor: string[]
}

export const comparisons: Comparison[] = [
  {
    slug: 'eden',
    name: 'Eden',
    tagline: 'Which is better for writers?',
    snippet:
      'Desirio and Eden both use AI to generate social media posts, but they serve different workflows. Eden focuses on content research and supports more platforms, while Desirio is built specifically for newsletter writers who want to turn Substack, Medium or RSS articles into drafts for X, Threads and LinkedIn — with a simpler interface and lower price.',
    whatTheyDo:
      'Eden is an AI-powered social media management platform that helps creators research trending content, generate posts, and schedule across multiple platforms. It offers content discovery tools, analytics, and team collaboration features.',
    features: [
      { feature: 'AI draft generation from articles', desirio: 'Yes — from any RSS, Substack or Medium feed', competitor: 'Yes — from URLs and text input' },
      { feature: 'RSS / Substack feed reading', desirio: 'Yes — automatic feed monitoring', competitor: 'No — manual URL input' },
      { feature: 'X (Twitter) posting', desirio: 'Yes, including threads', competitor: 'Yes' },
      { feature: 'LinkedIn posting', desirio: 'Yes', competitor: 'Yes' },
      { feature: 'Threads posting', desirio: 'Yes', competitor: 'Yes' },
      { feature: 'Content research / discovery', desirio: 'No', competitor: 'Yes' },
      { feature: 'Team collaboration', desirio: 'No', competitor: 'Yes' },
      { feature: 'Analytics dashboard', desirio: 'No', competitor: 'Yes' },
      { feature: 'Scheduling', desirio: 'Yes', competitor: 'Yes' },
      { feature: 'AI assistant for planning', desirio: 'Yes', competitor: 'Limited' },
    ],
    pricing: [
      { tier: 'Free / Starter', desirio: 'Free tier available', competitor: 'No free tier' },
      { tier: 'Entry paid plan', desirio: 'From £6/month', competitor: 'From $29/month' },
      { tier: 'Pro plan', desirio: '£18/month', competitor: '$99/month' },
    ],
    chooseDesirio: [
      'You write a newsletter on Substack, Medium or any platform with an RSS feed and want to automatically generate social posts from each article.',
      'You want a simple, focused tool — not a full social media management suite.',
      'You are a solo creator who does not need team features or analytics.',
      'You want a lower price point with a free tier to get started.',
    ],
    chooseCompetitor: [
      'You need content research and discovery tools to find trending topics.',
      'You work in a team and need collaboration features.',
      'You want detailed analytics on your social media performance.',
      'You post content that does not originate from a blog or newsletter.',
    ],
  },
  {
    slug: 'typefully',
    name: 'Typefully',
    tagline: 'Which is better for newsletter writers?',
    snippet:
      'Typefully is a popular writing tool for X and LinkedIn, but it does not read your newsletter feed or generate drafts from articles. If you already write long-form content and want to repurpose it for social media, Desirio saves you the manual step — it reads your Substack, Medium or RSS feed and generates platform-specific drafts automatically.',
    whatTheyDo:
      'Typefully is a writing and scheduling tool focused on X (Twitter) and LinkedIn. It offers a distraction-free editor for composing threads, an AI assistant for rewriting and ideas, scheduling, and performance analytics. It is designed for people who write natively on social media.',
    features: [
      { feature: 'AI draft generation from articles', desirio: 'Yes — from any RSS, Substack or Medium feed', competitor: 'No — AI assists with writing, not repurposing' },
      { feature: 'RSS / Substack feed reading', desirio: 'Yes — automatic feed monitoring', competitor: 'No' },
      { feature: 'X (Twitter) posting', desirio: 'Yes, including threads', competitor: 'Yes, including threads' },
      { feature: 'LinkedIn posting', desirio: 'Yes', competitor: 'Yes' },
      { feature: 'Threads posting', desirio: 'Yes', competitor: 'No' },
      { feature: 'Distraction-free editor', desirio: 'Basic editing', competitor: 'Yes — their core feature' },
      { feature: 'Analytics', desirio: 'No', competitor: 'Yes' },
      { feature: 'Scheduling', desirio: 'Yes', competitor: 'Yes' },
      { feature: 'AI writing assistant', desirio: 'Yes — generates drafts from your articles', competitor: 'Yes — rewrites, ideas, autocomplete' },
    ],
    pricing: [
      { tier: 'Free tier', desirio: 'Yes', competitor: 'Yes (limited)' },
      { tier: 'Entry paid plan', desirio: 'From £6/month', competitor: 'From $12.50/month' },
      { tier: 'Pro plan', desirio: '£18/month', competitor: '$29/month' },
    ],
    chooseDesirio: [
      'You write newsletters or blog posts and want to turn them into social media posts automatically.',
      'You want to post on Threads as well as X and LinkedIn.',
      'You prefer AI that generates complete drafts from your articles rather than just assisting while you write.',
    ],
    chooseCompetitor: [
      'You write natively on social media and do not repurpose long-form content.',
      'You want a polished, distraction-free writing editor.',
      'You need detailed analytics on tweet and post performance.',
      'You primarily use X and LinkedIn and do not need Threads support.',
    ],
  },
  {
    slug: 'buffer',
    name: 'Buffer',
    tagline: 'Which is better for writers?',
    snippet:
      'Buffer is a well-established social media scheduling tool used by millions, but it is a general-purpose scheduler — it does not read your blog or newsletter and generate posts from articles. Desirio is purpose-built for writers who want to turn their Substack, Medium or RSS content into platform-specific social media drafts with AI.',
    whatTheyDo:
      'Buffer is one of the most popular social media management tools. It supports scheduling posts to nearly every major platform, offers a link-in-bio page builder, basic analytics, and team collaboration. It is designed for small businesses and creators who manage social media across many channels.',
    features: [
      { feature: 'AI draft generation from articles', desirio: 'Yes — from any RSS, Substack or Medium feed', competitor: 'No — AI assistant helps write posts from scratch' },
      { feature: 'RSS / Substack feed reading', desirio: 'Yes — automatic feed monitoring', competitor: 'No' },
      { feature: 'X (Twitter) posting', desirio: 'Yes, including threads', competitor: 'Yes' },
      { feature: 'LinkedIn posting', desirio: 'Yes', competitor: 'Yes' },
      { feature: 'Threads posting', desirio: 'Yes', competitor: 'Yes' },
      { feature: 'Instagram, Facebook, TikTok', desirio: 'No', competitor: 'Yes' },
      { feature: 'Link-in-bio page', desirio: 'No', competitor: 'Yes' },
      { feature: 'Analytics', desirio: 'No', competitor: 'Yes' },
      { feature: 'Team collaboration', desirio: 'No', competitor: 'Yes' },
      { feature: 'Scheduling', desirio: 'Yes', competitor: 'Yes' },
    ],
    pricing: [
      { tier: 'Free tier', desirio: 'Yes', competitor: 'Yes (3 channels)' },
      { tier: 'Entry paid plan', desirio: 'From £6/month', competitor: 'From $5/month per channel' },
      { tier: 'Full plan', desirio: '£18/month (unlimited)', competitor: '$10/month per channel' },
    ],
    chooseDesirio: [
      'You write newsletters or blog posts and want AI to turn each article into social media drafts.',
      'You want a focused tool for X, Threads and LinkedIn — not a dozen platforms.',
      'You do not want to manually write social posts — you want them generated from your existing content.',
    ],
    chooseCompetitor: [
      'You manage many social media platforms including Instagram, Facebook and TikTok.',
      'You need team collaboration and approval workflows.',
      'You want a link-in-bio page builder.',
      'You write social media posts from scratch rather than repurposing articles.',
    ],
  },
  {
    slug: 'hypefury',
    name: 'Hypefury',
    tagline: 'Which is better for newsletter writers?',
    snippet:
      'Hypefury is an X (Twitter) growth tool focused on engagement features like auto-retweets, auto-plugs and thread scheduling. Desirio takes a different approach — it reads your newsletter or blog feed and uses AI to generate drafts for X, Threads and LinkedIn. If your content starts as long-form writing, Desirio fits your workflow better.',
    whatTheyDo:
      'Hypefury is a Twitter/X automation and growth tool. It offers tweet scheduling, automatic retweets of your best-performing tweets, auto-plug (promoting a link in reply to viral tweets), thread scheduling, and basic Instagram cross-posting. It is designed for X power users who want to grow their audience.',
    features: [
      { feature: 'AI draft generation from articles', desirio: 'Yes — from any RSS, Substack or Medium feed', competitor: 'No' },
      { feature: 'RSS / Substack feed reading', desirio: 'Yes — automatic feed monitoring', competitor: 'No' },
      { feature: 'X (Twitter) posting', desirio: 'Yes, including threads', competitor: 'Yes, including threads' },
      { feature: 'LinkedIn posting', desirio: 'Yes', competitor: 'Limited' },
      { feature: 'Threads posting', desirio: 'Yes', competitor: 'No' },
      { feature: 'Auto-retweet best tweets', desirio: 'No', competitor: 'Yes' },
      { feature: 'Auto-plug (promote links on viral tweets)', desirio: 'No', competitor: 'Yes' },
      { feature: 'Engagement analytics', desirio: 'No', competitor: 'Yes' },
      { feature: 'Scheduling', desirio: 'Yes', competitor: 'Yes' },
    ],
    pricing: [
      { tier: 'Free tier', desirio: 'Yes', competitor: 'No' },
      { tier: 'Entry paid plan', desirio: 'From £6/month', competitor: 'From $19/month' },
      { tier: 'Pro plan', desirio: '£18/month', competitor: '$49/month' },
    ],
    chooseDesirio: [
      'You write newsletters or blog posts and want to repurpose them into social media posts.',
      'You want to post on Threads and LinkedIn as well as X.',
      'You prefer AI-generated drafts from your articles over manual tweet composition.',
      'You want a free tier to get started.',
    ],
    chooseCompetitor: [
      'You are focused on growing your X audience with automation features.',
      'You want auto-retweets and auto-plug to maximise engagement.',
      'You write tweets natively and do not repurpose long-form content.',
      'You want detailed X analytics and engagement metrics.',
    ],
  },
  {
    slug: 'hootsuite',
    name: 'Hootsuite',
    tagline: 'Which is better for creators?',
    snippet:
      'Hootsuite is an enterprise social media management platform used by large teams and agencies. Desirio is built for individual writers and creators who publish newsletters or blog posts and want AI to generate social media drafts from each article. Hootsuite is far more powerful — but also far more expensive and complex than most solo creators need.',
    whatTheyDo:
      'Hootsuite is one of the largest social media management platforms. It supports dozens of social networks, offers a unified inbox for managing messages, detailed analytics and reporting, team workflows with approval chains, social listening, and advertising management. It is designed for businesses and agencies managing social media at scale.',
    features: [
      { feature: 'AI draft generation from articles', desirio: 'Yes — from any RSS, Substack or Medium feed', competitor: 'No — AI assists with post writing' },
      { feature: 'RSS / Substack feed reading', desirio: 'Yes — automatic feed monitoring', competitor: 'No' },
      { feature: 'X (Twitter) posting', desirio: 'Yes, including threads', competitor: 'Yes' },
      { feature: 'LinkedIn posting', desirio: 'Yes', competitor: 'Yes' },
      { feature: 'Threads posting', desirio: 'Yes', competitor: 'Yes' },
      { feature: 'Instagram, Facebook, TikTok, YouTube', desirio: 'No', competitor: 'Yes' },
      { feature: 'Social listening', desirio: 'No', competitor: 'Yes' },
      { feature: 'Unified inbox', desirio: 'No', competitor: 'Yes' },
      { feature: 'Team workflows', desirio: 'No', competitor: 'Yes' },
      { feature: 'Analytics and reporting', desirio: 'No', competitor: 'Yes (advanced)' },
      { feature: 'Scheduling', desirio: 'Yes', competitor: 'Yes' },
    ],
    pricing: [
      { tier: 'Free tier', desirio: 'Yes', competitor: 'No (free trial only)' },
      { tier: 'Entry paid plan', desirio: 'From £6/month', competitor: 'From $99/month' },
      { tier: 'Pro plan', desirio: '£18/month', competitor: '$249/month' },
    ],
    chooseDesirio: [
      'You are a solo creator or writer who does not need enterprise features.',
      'You want AI to generate social media posts from your existing articles.',
      'You want a simple, affordable tool — not a full social media command centre.',
      'You publish on Substack, Medium or a blog and want to repurpose that content.',
    ],
    chooseCompetitor: [
      'You manage social media for a business or agency with multiple team members.',
      'You need social listening, a unified inbox, or advertising management.',
      'You manage many social platforms including Instagram, Facebook, TikTok and YouTube.',
      'You need detailed analytics, reporting, and approval workflows.',
    ],
  },
]

export function getComparison(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug)
}
