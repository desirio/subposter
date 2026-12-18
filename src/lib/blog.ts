export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  /** Cluster this post belongs to */
  cluster: 'repurposing' | 'ai-tools'
  /** If true, this is the pillar page for the cluster */
  pillar?: boolean
  content: string
}

export const posts: BlogPost[] = [
  {
    slug: 'content-repurposing-guide',
    title: 'The Complete Guide to Turning Your Newsletter into Social Media Posts',
    description:
      'Learn how to repurpose your Substack, Medium or newsletter content into posts for X, Threads and LinkedIn. A step-by-step guide for writers.',
    date: '2026-12-18',
    cluster: 'repurposing',
    pillar: true,
    content: `Newsletter writers spend hours crafting articles that reach their subscriber list — then struggle to promote them on social media. Content repurposing is the practice of taking one piece of long-form content and adapting it for multiple platforms, each with its own format, tone and length constraints.

This guide covers everything you need to know about turning your Substack, Medium or RSS-published articles into effective social media posts for X, Threads and LinkedIn.

## Why should you repurpose your newsletter content?

Repurposing is the highest-leverage activity for newsletter writers. You have already done the hard work of researching, thinking and writing. Your newsletter reaches subscribers, but social media reaches everyone else — including people who might become subscribers.

Writers who repurpose consistently see 2-5x more traffic to their newsletters compared to those who only share a link. The reason is simple: platform-native content gets shown to more people than a bare URL.

## How to repurpose a newsletter for X (Twitter)

X rewards concise, opinionated takes. The best approach is to extract the single most interesting insight from your article and present it as a standalone thought.

**Thread format**: Take 3-5 key points from your article, write each as a self-contained tweet, and connect them as a thread. End with a link to the full article.

**Single tweet format**: Write a one-line hook that makes people want to read more, then add the link. Avoid generic "new post" announcements.

**Quote format**: Pull a specific sentence or statistic from your article and present it as a quote or insight.

## How to repurpose a newsletter for LinkedIn

LinkedIn favours longer-form posts (up to 3,000 characters) with a professional angle. Take the practical takeaway from your article and frame it as advice or a lesson learned.

Start with a hook line that stops the scroll. Use line breaks generously — LinkedIn's algorithm rewards posts that keep people reading. Include the link in the first comment rather than the post body, as LinkedIn deprioritises posts with outbound links.

## How to repurpose a newsletter for Threads

Threads is Meta's conversational platform. It favours casual, authentic posts. Take your article's main point and express it the way you would tell a friend about it over coffee.

Keep it under 500 characters. Threads rewards personality over polish. Add the link in a reply rather than the main post.

## What makes a good repurposed post?

The best repurposed posts do not read like promotions. They stand alone as valuable content on the platform where they appear. Someone who never clicks through to your newsletter should still find the post useful or interesting.

**Do**: Extract insights, rewrite for the platform's tone, add your perspective.

**Don't**: Copy-paste your newsletter intro, write "new post!" with a link, or use the same text everywhere.

## Tools for content repurposing

You can repurpose manually — read your article, pick the best bits, and rewrite them for each platform. This works but takes 20-30 minutes per article per platform.

Desirio is a social media drafting tool that reads your Substack, Medium or RSS feed and uses AI to generate platform-specific posts for X, Threads and LinkedIn. It generates drafts that match each platform's format and tone, which you can edit before publishing or scheduling.

Other tools in this space include Buffer (general scheduling), Typefully (X and LinkedIn writing), and Hootsuite (enterprise social media management). See our [comparison pages](/vs) for detailed breakdowns.

## How often should you repurpose?

Every article you publish should become at least one social media post on each platform you use. For high-performing articles, create multiple posts over several weeks — a launch post, a quote post, and a discussion prompt.

The key is consistency. Posting once a week on each platform is better than posting five times in one week and then going silent.

## Getting started

1. Pick the platform where your audience is most active.
2. Take your most recent article and write one native post for that platform.
3. Publish it and see how it performs compared to a simple link share.
4. Once you see the difference, expand to all three platforms and consider using a tool like Desirio to speed up the process.

Content repurposing is not about doing more work. It is about getting more value from the work you have already done.`,
  },
  {
    slug: 'substack-to-twitter',
    title: 'How to Turn a Substack Post into an X Thread',
    description:
      'A practical guide to converting your Substack newsletter into engaging X (Twitter) threads that drive subscribers.',
    date: '2026-12-18',
    cluster: 'repurposing',
    content: `You published a great Substack post. Now you want to share it on X (formerly Twitter) in a way that actually gets engagement — not just a link that gets buried by the algorithm.

Turning a Substack article into an X thread is one of the most effective ways to reach new readers. Threads get 2-10x more impressions than single tweets with links, because X's algorithm favours content that keeps people on the platform.

## Why threads work better than link tweets

X's algorithm deprioritises tweets that contain outbound links. A thread with your key insights keeps readers on the platform, which X rewards with more distribution. You can add your Substack link at the end of the thread or in a reply.

## How to structure your thread

**Tweet 1 (the hook)**: Write the single most compelling sentence from your article. This needs to stop the scroll. Ask a question, share a surprising statistic, or make a bold claim.

**Tweets 2-5 (the insights)**: Extract 3-4 key points from your article. Each tweet should stand alone as a complete thought. Do not write "1/" style numbered lists — write tweets that each provide value.

**Final tweet (the CTA)**: Link to your full article and tell people what they will get from reading it. "I covered [specific detail] and [specific detail] in the full post" works better than "read more here."

## Common mistakes to avoid

- **Copy-pasting your intro**: Your newsletter intro is written for email. Rewrite it for X's format and audience.
- **Too many tweets**: 4-6 tweets is the sweet spot. Longer threads see declining engagement after tweet 5.
- **No hook**: If your first tweet does not stop the scroll, nobody sees the rest.

## Automating the process

If you publish weekly, manually converting each post takes about 15 minutes. Desirio reads your Substack feed automatically and generates X thread drafts from each new article. You edit the drafts and publish when ready.

For more on repurposing across all platforms, see our [complete content repurposing guide](/blog/content-repurposing-guide).`,
  },
  {
    slug: 'substack-to-linkedin',
    title: 'Repurposing Your Newsletter for LinkedIn',
    description:
      'How to adapt your Substack or Medium newsletter into LinkedIn posts that build your professional audience.',
    date: '2026-12-18',
    cluster: 'repurposing',
    content: `LinkedIn is the most underused platform for newsletter writers. While everyone fights for attention on X, LinkedIn's algorithm still gives organic reach to individual creators — especially those sharing professional insights from long-form content.

If you write a newsletter on Substack, Medium or any other platform, LinkedIn should be part of your distribution strategy.

## How LinkedIn posts differ from newsletter content

LinkedIn posts are limited to 3,000 characters. The tone is professional but increasingly personal — the best-performing posts share lessons, frameworks, or career insights. Unlike X, LinkedIn users expect and reward longer content.

The key difference: LinkedIn users scroll their feed during work. Your post needs to feel relevant to their professional life, even if your newsletter covers a broader topic.

## How to convert your newsletter into a LinkedIn post

**Step 1**: Identify the professional takeaway. What lesson, framework, or insight from your article would a professional find useful?

**Step 2**: Write a hook. LinkedIn shows only the first 2-3 lines before the "see more" button. These lines must compel the click.

**Step 3**: Structure with line breaks. LinkedIn rewards readability. Use short paragraphs (1-2 sentences) with blank lines between them. This keeps the reader scrolling.

**Step 4**: Put the link in the first comment. LinkedIn's algorithm suppresses posts with outbound links in the body. Share your newsletter link in the first comment instead.

## LinkedIn post format that works for writers

Here is a template:

> [Hook — surprising insight or question]
>
> [2-3 short paragraphs expanding on the insight]
>
> [Practical takeaway or framework]
>
> [CTA — "I write about [topic] in my newsletter. Link in the first comment."]

## How often to post on LinkedIn

2-3 times per week is the sweet spot. You do not need to repurpose every newsletter. Pick the articles with the strongest professional angle.

Desirio generates LinkedIn-formatted posts from your articles automatically, handling the character limits and tone adjustments. See our [content repurposing guide](/blog/content-repurposing-guide) for the full strategy across all platforms.`,
  },
  {
    slug: 'substack-to-threads',
    title: 'How to Post Your Substack Articles on Threads',
    description:
      'A guide to sharing your newsletter content on Meta\'s Threads platform to reach new readers.',
    date: '2026-12-18',
    cluster: 'repurposing',
    content: `Threads, Meta's text-based social platform, has grown into a genuine alternative to X for writers looking to build an audience. Its conversational tone and algorithm-driven discovery make it a good fit for newsletter writers who want to reach readers outside their existing subscriber base.

## Why Threads matters for newsletter writers

Threads shows your content to people who do not follow you, based on topic relevance. This is different from X, where reach increasingly depends on your existing follower count. For newer writers, Threads can be a faster path to discovery.

The platform favours authentic, conversational content. This is good news for writers — your natural voice is exactly what works here.

## How to adapt your newsletter for Threads

**Keep it casual**: Threads rewards posts that read like a conversation, not a press release. Take the most interesting point from your article and share it the way you would tell a friend.

**Stay under 500 characters**: While Threads allows longer posts, shorter ones perform better. One clear insight is more effective than a compressed version of your article.

**Link in the reply**: Like most social platforms, Threads favours content that keeps people on the platform. Share your newsletter link in a reply to your post rather than in the post itself.

## Example format

Your newsletter says: "We analysed 500 newsletter growth strategies and found that the top 10% of newsletters all share one trait: they publish on a consistent schedule, regardless of frequency."

Your Threads post: "looked at how 500 newsletters grow and the pattern is wild — the ones that grow fastest aren't posting most often, they're posting most consistently. weekly beats random-daily every time."

## Getting started with Threads

If you are already on Instagram, you have a Threads account. Start by repurposing your most popular newsletter post to test the format.

Desirio generates Threads-formatted posts from your articles, matching the platform's casual tone. See our [repurposing guide](/blog/content-repurposing-guide) for the complete strategy.`,
  },
  {
    slug: 'best-time-to-post-social-media',
    title: 'When to Post on X, LinkedIn and Threads in 2026',
    description:
      'Data-backed best times to post on X (Twitter), LinkedIn and Threads for maximum reach and engagement.',
    date: '2026-12-18',
    cluster: 'repurposing',
    content: `The best time to post on social media depends on your audience, but research consistently shows some time slots outperform others. Here is what the data says for X, LinkedIn and Threads in 2026.

## When is the best time to post on X (Twitter)?

The highest engagement windows on X are weekdays between 8-10 AM and 12-1 PM in your audience's timezone. Tuesday through Thursday consistently outperform Monday and Friday.

For newsletter writers specifically, posting within 2 hours of publishing your newsletter captures the momentum of people already engaging with your content.

## When is the best time to post on LinkedIn?

LinkedIn engagement peaks on Tuesday, Wednesday and Thursday between 7-8 AM and 12 PM. This aligns with when professionals check their feed — before work and during lunch.

Avoid posting on weekends. LinkedIn engagement drops 60-70% on Saturday and Sunday compared to midweek.

## When is the best time to post on Threads?

Threads is newer and engagement patterns are still settling, but early data shows that evenings (6-9 PM) and weekends perform better than workday mornings. This makes sense — Threads has a more casual, conversational tone that fits leisure browsing.

## Does posting time actually matter?

Posting time matters less than consistency and content quality. A great post at a suboptimal time will outperform a mediocre post at the perfect time. Focus on quality first, then optimise timing.

## Scheduling posts at the right time

If the best posting time does not align with when you write, use scheduling. Desirio lets you schedule posts for X, Threads and LinkedIn after generating drafts from your articles. See our [repurposing guide](/blog/content-repurposing-guide) for the full workflow.`,
  },
  {
    slug: 'newsletter-promotion-strategy',
    title: 'How to Promote Your Newsletter on Social Media',
    description:
      'A practical strategy for using X, LinkedIn and Threads to grow your newsletter subscriber count.',
    date: '2026-12-18',
    cluster: 'repurposing',
    content: `Most newsletter growth advice focuses on SEO, recommendations, and cross-promotions. But social media remains one of the fastest channels for reaching potential subscribers — if you use it correctly.

The mistake most writers make is treating social media as a link-sharing tool. "New post!" with a URL gets minimal reach. Platform-native content that provides value on its own gets shown to thousands.

## The social media newsletter promotion framework

**Step 1: Create value-first posts**. Every social media post about your newsletter should provide standalone value. If someone never clicks through, they should still learn something or be entertained.

**Step 2: Post consistently**. 3-5 posts per week across your chosen platforms. Not all of these need to link to your newsletter — build authority by sharing insights from your area of expertise.

**Step 3: Repurpose every article**. Each newsletter you publish should become at least one post on each platform. This is non-negotiable — it is the highest-leverage use of content you have already written.

**Step 4: Use different formats for each platform**. A thread on X, a professional post on LinkedIn, a casual post on Threads. Each platform has its own culture and format expectations.

## What to post when you are not promoting an article

- Share a quick insight from your area of expertise
- Ask your audience a question related to your newsletter's topic
- Comment on news or trends in your space
- Share a behind-the-scenes look at your writing process

## Tools to help

Manually repurposing every article across three platforms is time-consuming. Desirio automates this by reading your newsletter feed and generating platform-specific drafts. See our [content repurposing guide](/blog/content-repurposing-guide) for the step-by-step approach.`,
  },
  {
    slug: 'content-repurposing-tools',
    title: 'Best Tools to Repurpose Blog Posts into Social Media Content',
    description:
      'A comparison of the best tools for turning long-form articles and newsletters into social media posts in 2026.',
    date: '2026-12-18',
    cluster: 'repurposing',
    content: `Content repurposing tools save writers hours each week by converting long-form articles into social media posts. Here are the best options in 2026, with honest assessments of what each does well.

## What is a content repurposing tool?

A content repurposing tool takes content from one format (like a blog post or newsletter) and helps you adapt it for other formats (like social media posts, threads, or short-form video scripts). Some use AI to generate drafts automatically, while others provide templates and workflows.

## Desirio

Desirio is a social media drafting tool that reads your Substack, Medium or RSS feed and uses AI to generate platform-specific posts for X, Threads and LinkedIn. It monitors your feed for new articles and generates drafts automatically.

**Best for**: Newsletter writers who want automated draft generation from their articles.

**Pricing**: Free tier available, paid plans from £6/month.

## Buffer

Buffer is a general-purpose social media scheduling tool. It has an AI assistant that helps write posts, but it does not read your blog or newsletter feed. You write or paste content and Buffer helps you schedule it.

**Best for**: Creators managing multiple platforms who need a scheduler more than a repurposing tool.

**Pricing**: Free tier (3 channels), paid from $5/month per channel.

## Typefully

Typefully is a writing tool for X and LinkedIn with a distraction-free editor and AI writing assistance. It does not read feeds or generate content from articles — it helps you write natively on the platform.

**Best for**: People who write primarily on X and LinkedIn and want a better editor.

**Pricing**: Free tier available, paid from $12.50/month.

## Hypefury

Hypefury is an X-focused growth tool with scheduling, auto-retweets, and engagement features. It does not support content repurposing from long-form content.

**Best for**: X power users focused on audience growth through automation.

**Pricing**: From $19/month, no free tier.

## Hootsuite

Hootsuite is an enterprise social media management platform. It supports dozens of platforms and offers analytics, team workflows, and social listening. Overkill for individual creators.

**Best for**: Businesses and agencies managing social media at scale.

**Pricing**: From $99/month.

## Which tool should you choose?

If you write a newsletter or blog and want to repurpose articles into social media posts, Desirio is built for that specific workflow. If you need a general scheduler, Buffer is the most popular option. For detailed comparisons, see our [comparison pages](/vs).

For the full strategy behind content repurposing, read our [complete guide](/blog/content-repurposing-guide).`,
  },
  {
    slug: 'ai-social-media-tools',
    title: 'AI Social Media Tools for Writers and Creators in 2026',
    description:
      'A comprehensive guide to AI-powered social media tools that help writers create, schedule and manage posts across X, LinkedIn and Threads.',
    date: '2026-12-18',
    cluster: 'ai-tools',
    pillar: true,
    content: `AI social media tools use artificial intelligence to help creators write, schedule and optimise social media posts. For writers who already produce long-form content, these tools can dramatically reduce the time spent on social media promotion.

This guide covers the best AI social media tools for writers and creators in 2026 — what each one does, how they compare, and which is right for your workflow.

## What do AI social media tools actually do?

AI social media tools fall into three categories:

**Content generation tools** create posts from scratch or from existing content. They use large language models to generate platform-specific text that matches the tone and format of each social network.

**Writing assistants** help you improve posts you have already drafted. They suggest edits, generate variations, and help with tone and length.

**Scheduling and automation tools** use AI to determine the best posting times, suggest content calendars, and automate recurring tasks.

Most tools combine elements of all three. The question is which workflow they optimise for.

## AI social media tools for writers

### Desirio

Desirio is a social media drafting tool that reads your Substack, Medium or RSS feed and uses AI to generate platform-specific posts for X, Threads and LinkedIn. It is designed specifically for writers who want to repurpose their existing articles.

**How it works**: Connect your newsletter or blog feed. Desirio reads each new article and generates drafts tailored to X (including threads), LinkedIn (professional tone, correct length) and Threads (casual, conversational). You edit the drafts and publish or schedule them.

**Best for**: Newsletter writers and bloggers who want automated social media drafts from their articles.

### Typefully

Typefully is a writing and scheduling tool for X and LinkedIn. Its AI assistant helps with rewriting, generating ideas, and autocomplete. It does not read external content — it is designed for people who write natively on social media.

**Best for**: X and LinkedIn creators who want a better writing experience.

### Buffer

Buffer is a social media scheduler with an AI assistant for post writing. It supports many platforms but does not specialise in content repurposing. The AI helps you draft posts from scratch rather than from existing articles.

**Best for**: Creators who manage multiple platforms and need scheduling more than content generation.

### Hootsuite

Hootsuite is an enterprise platform with AI features for content suggestions, optimal timing, and post generation. It is designed for teams and businesses rather than individual creators.

**Best for**: Businesses and agencies with social media teams.

## How to choose the right tool

The right tool depends on your content workflow:

- **If you write a newsletter or blog**: Choose a tool that reads your feed and generates drafts from your articles. This is the highest-leverage approach because you are repurposing content you have already created.
- **If you write natively on social media**: Choose a tool with a strong editor and AI writing assistance.
- **If you manage multiple brands or platforms**: Choose a tool with scheduling, analytics, and team features.

## The role of AI in social media for writers

AI does not replace your voice — it handles the mechanical work of adapting your ideas to different platforms. A good AI tool generates a draft that captures the key insight from your article, formats it for the platform, and lets you add your personal touch before publishing.

The best workflow is: write once (your newsletter), generate drafts (with AI), edit and personalise (your voice), then publish or schedule.

For detailed comparisons between specific tools, see our [comparison pages](/vs). For a step-by-step repurposing strategy, read our [content repurposing guide](/blog/content-repurposing-guide).`,
  },
  {
    slug: 'ai-tweet-generator',
    title: 'How AI Generates Tweets from Your Articles',
    description:
      'An explanation of how AI tweet generators work and how to use them to create X posts from your newsletter or blog content.',
    date: '2026-12-18',
    cluster: 'ai-tools',
    content: `AI tweet generators take long-form content and distil it into tweets or threads that fit X's format. They work by identifying the key points, statistics and insights in your article, then rewriting them in the concise, punchy style that performs well on X.

## How do AI tweet generators work?

Modern AI tweet generators use large language models (the same technology behind ChatGPT and Claude) to understand your article's content and generate tweets that capture the most engaging elements.

The process typically works like this:

1. The AI reads your full article or newsletter post.
2. It identifies the most tweetable elements: surprising statistics, strong opinions, practical tips, and quotable sentences.
3. It generates multiple tweet options or a thread, each formatted for X's character limits and conversational style.
4. You review, edit and publish.

## What makes a good AI-generated tweet?

The best AI-generated tweets share these characteristics:

- **They stand alone**: Someone who has not read your article should still find the tweet interesting.
- **They match X's tone**: Conversational, direct, and slightly informal.
- **They include a hook**: The first line needs to stop the scroll.
- **They respect character limits**: Under 280 characters for single tweets, 4-6 tweets for threads.

## Can you tell when a tweet was AI-generated?

Good AI-generated tweets are indistinguishable from human-written ones — because a human edits them before posting. The AI handles the extraction and first draft; you add your voice and perspective.

## Tools that generate tweets from articles

Desirio reads your Substack, Medium or RSS feed and generates X thread drafts from each article. It handles the extraction and formatting automatically, and you edit before publishing.

For a broader comparison of tools, see our [AI social media tools guide](/blog/ai-social-media-tools). For the full repurposing strategy, see our [content repurposing guide](/blog/content-repurposing-guide).`,
  },
  {
    slug: 'social-media-scheduling-for-writers',
    title: 'Social Media Scheduling Tools for Newsletter Writers',
    description:
      'A guide to social media scheduling tools designed for newsletter writers who want to promote their content on X, LinkedIn and Threads.',
    date: '2026-12-18',
    cluster: 'ai-tools',
    content: `Social media scheduling tools let you write posts in advance and publish them at a specific time. For newsletter writers, scheduling is essential — the best time to post on social media rarely aligns with when you finish writing.

## Why scheduling matters for newsletter writers

When you publish a newsletter, you want social media posts to go out in the following hours and days. Without scheduling, you need to be at your computer at the optimal posting time for each platform. Scheduling lets you batch your social media work: write all your posts at once, schedule them, and move on to your next article.

## Scheduling tools compared

### Desirio

Desirio combines AI draft generation with scheduling. It reads your newsletter feed, generates drafts for X, Threads and LinkedIn, and lets you schedule each post. It is built for the specific workflow of turning articles into scheduled social posts.

**Scheduling features**: Per-post scheduling for X, Threads and LinkedIn. Choose the date and time for each post independently.

### Buffer

Buffer is a dedicated scheduling tool that supports many platforms. You write posts manually (or use its AI assistant) and schedule them across your channels.

**Scheduling features**: Queue-based scheduling, optimal time suggestions, publishing calendar.

### Typefully

Typefully offers scheduling for X and LinkedIn with a focus on the writing experience. It does not support Threads or feed reading.

**Scheduling features**: Queue, specific time scheduling, auto-retweet scheduling.

### Hootsuite

Hootsuite is an enterprise scheduler with the most advanced scheduling features, including team approval workflows and bulk scheduling.

**Scheduling features**: Bulk scheduling, approval workflows, optimal time, publishing calendar.

## Which scheduler is right for you?

If you write a newsletter and want one tool that reads your feed, generates drafts, and schedules them, Desirio handles the full workflow. If you need a scheduler for many platforms or team collaboration, Buffer or Hootsuite offer more breadth.

For more on AI social media tools, see our [comprehensive guide](/blog/ai-social-media-tools).`,
  },
  {
    slug: 'ai-content-generation-for-social',
    title: 'Using AI to Write Social Media Posts from Long-Form Content',
    description:
      'How AI content generation tools help writers turn blog posts and newsletters into social media content for X, LinkedIn and Threads.',
    date: '2026-12-18',
    cluster: 'ai-tools',
    content: `AI content generation for social media is the process of using artificial intelligence to create social media posts from existing content. For writers and newsletter creators, this means turning a 2,000-word article into platform-specific posts for X, LinkedIn and Threads without writing each one from scratch.

## How AI content generation works for social media

AI content generation tools use large language models to read your article and produce social media posts. The AI understands the article's main points, identifies the most engaging elements, and rewrites them in formats appropriate for each platform.

The key difference between AI content generation and AI writing assistance is the starting point. Content generation starts with your existing article and adapts it. Writing assistance starts with a blank page and helps you create something new.

## Benefits of AI content generation for writers

**Consistency**: AI ensures you create social media posts for every article, not just when you have time.

**Platform awareness**: Good AI tools format posts differently for each platform — threads for X, professional posts for LinkedIn, casual posts for Threads.

**Speed**: What takes 20-30 minutes manually takes 2-3 minutes to review and edit with AI.

**Coverage**: You can promote each article across multiple platforms without the content feeling repetitive, because each post is generated fresh for its platform.

## Limitations of AI content generation

AI-generated posts need human editing. The AI captures the content but not always your specific voice or perspective. Plan to spend a few minutes editing each draft before publishing.

AI also cannot decide which angle will resonate most with your audience. You know your readers — use that knowledge to pick the best draft or steer the AI toward the right emphasis.

## Getting started with AI content generation

Desirio is a social media drafting tool that reads your Substack, Medium or RSS feed and uses AI to generate platform-specific posts for X, Threads and LinkedIn. It automates the content generation step so you can focus on editing and personalising.

For the broader strategy, see our [AI social media tools guide](/blog/ai-social-media-tools) and our [content repurposing guide](/blog/content-repurposing-guide).`,
  },
]

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug)
}
