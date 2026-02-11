# The Non-Technical Builder's Guide to OpenClaw AI Employees

> **Who this is for:** Non-technical business builders who want AI "employees" managing parts of their business — instead of hiring humans for repetitive, research, and operational tasks.
>
> **What this covers:** Everything from buying hardware to having a team of AI agents writing content, managing email, doing outbound sales, and running your operations 24/7.
>
> **Sources:** Hundreds of real conversations from the "Built With AI - Advanced" community, official OpenClaw documentation, and tested community setups.

---

## Table of Contents

1. [What Is OpenClaw and Why Should You Care?](#part-1-what-is-openclaw-and-why-should-you-care)
2. [Hardware — What Computer Should You Run This On?](#part-2-hardware--what-computer-should-you-run-this-on)
3. [Communication Channels — How You'll Talk to Your AI Employees](#part-3-communication-channels--how-youll-talk-to-your-ai-employees)
4. [Choosing Your AI "Brain" (Language Models)](#part-4-choosing-your-ai-brain-language-models)
5. [Step-by-Step Installation Guide](#part-5-step-by-step-installation-guide)
6. [Setting Up Your AI "Employees" (Agent Profiles)](#part-6-setting-up-your-ai-employees-agent-profiles)
7. [High-ROI Use Cases — What Actually Works](#part-7-high-roi-use-cases--what-actually-works)
8. [One Computer vs Many — When to Scale](#part-8-one-computer-vs-many--when-to-scale)
9. [Skills & MCP Servers — Giving Your Employees Tools](#part-9-skills--mcp-servers--giving-your-employees-tools)
10. [Cost Optimization — The Token Efficiency Playbook](#part-10-cost-optimization--the-token-efficiency-playbook)
11. [OpenClaw vs Alternatives](#part-11-openclaw-vs-alternatives)
12. [Security Best Practices](#part-12-security-best-practices)
13. [The Local Memory System (Zero-Cost Intelligence)](#part-13-the-local-memory-system-zero-cost-intelligence)
14. [Setting Up Ollama (Local AI Models)](#part-14-setting-up-ollama-local-ai-models)
15. [Troubleshooting Common Issues](#part-15-troubleshooting-common-issues)
16. [Quick-Start Recommended Path](#part-16-quick-start-recommended-path)
17. [Appendix A: Useful Links & Resources](#appendix-a-useful-links--resources)
18. [Appendix B: Glossary for Non-Technical Readers](#appendix-b-glossary-for-non-technical-readers)

---

## Part 1: What Is OpenClaw and Why Should You Care?

### The One-Liner

OpenClaw is a **free, open-source AI assistant that lives on a computer you control** and talks to you through messaging apps you already use (Telegram, WhatsApp, Slack, Discord, iMessage, and more). Think of it as a really smart employee you can text tasks to — and it works 24/7 without breaks, holidays, or benefits.

### The Name History (So You Don't Get Confused)

The project has been renamed twice. This is important because you'll find tutorials and conversations using all three names — they're all the same thing:

- **ClawdBot** (November 2025) — the original name you'll see in older tutorials and videos
- **MoltBot** (January 2026) — a brief transition name lasting about a week
- **OpenClaw** (late January 2026) — the current, official name

The terminal command is now `openclaw`. If an old guide tells you to type `clawdbot` or `moltbot`, just replace it with `openclaw`. The system even has a built-in migration tool that handles old installations automatically.

### Why This Matters for Your Business

Instead of hiring a VA, content writer, researcher, social media manager, SEO specialist, or outbound sales rep, you set up OpenClaw "agents" — each one configured with specific instructions, skills, and access to tools. They can:

- Draft and send emails on your behalf
- Monitor and manage social media accounts
- Research competitors, markets, and trends
- Write content and SEO-optimised articles
- Build and deploy simple websites and landing pages
- Manage your calendar and daily schedule
- Run outbound sales sequences with personalised scripts
- Monitor your code, servers, and scheduled tasks
- Pull analytics and create reports
- Manage your inbox and flag what needs your attention

One community member summed it up: they built and launched a "fully baked MVP in an hour." Another spun up a "new online venture in 10 minutes." These aren't exaggerations — they're the result of having an AI employee that can code, research, and execute simultaneously.

### What Makes It Different from ChatGPT or Claude?

When you use ChatGPT or Claude in a browser, the conversation resets. It doesn't know what you talked about yesterday. It can't send emails. It can't check your calendar. It can't browse the web autonomously. It can't run scheduled tasks while you sleep.

OpenClaw is **persistent** (it remembers), **connected** (it can access your tools and apps), and **proactive** (it can check things on a schedule and reach out to you). It's the difference between a consultant you call occasionally and an employee who's always on the clock.

---

## Part 2: Hardware — What Computer Should You Run This On?

### The Big Decision: Local Machine vs Cloud Server (VPS)

This is the first fork in the road. Here's the honest comparison:

| Factor | Local Machine (Mac Mini at home) | Cloud Server (VPS like Hetzner) |
|--------|----------------------------------|----------------------------------------------|
| **Monthly cost** | $0 after purchase (just electricity — about $3-5/month) | $5-50/month depending on specs |
| **Setup difficulty** | Slightly harder (need to set up remote access) | Slightly easier (instant, accessible from anywhere) |
| **Performance** | Excellent (dedicated hardware, all yours) | Good (shared resources with other users) |
| **Privacy** | Maximum — everything stays in your home | Data passes through cloud provider's servers |
| **Can run local AI models** | Yes — this saves huge money long-term | Limited unless you pay for expensive GPU servers |
| **Always-on reliability** | Depends on your home internet and power | 99.9% uptime guaranteed by provider |
| **Access to local devices** | Yes — can control printers, smart home, local network | No — it's isolated in a data centre |

**The community consensus is overwhelmingly clear: a Mac Mini at home is the best long-term option for most people.** Here's why:

- It's a **one-time purchase**, not a recurring bill that compounds forever
- It draws only **20-40 watts** of power (like leaving a dim lightbulb on — pennies per day in electricity, compared to 500+ watts for a gaming PC)
- It's **completely silent** — no fan noise, even running 24/7
- It can run **local AI models that cost $0 per query** (more on this in Part 4)
- It can access your **local network** (printers, NAS drives, smart home devices)
- One member: "Get a Mac mini and setup SSH at your house with dyndns or get a static IP. Then just connect from anywhere and it's free."

### Which Mac Mini? The M4 vs M4 Pro Decision

This is the second most-asked question in the community. Here's the straight answer:

#### Mac Mini M4 with 24GB RAM (~$800)
**Good enough to start. You will outgrow it.**
- Can run OpenClaw and basic local AI models
- Handles 7-8 billion parameter models (small but useful AI brains)
- You'll hit memory limits if you try to run multiple agents doing heavy tasks simultaneously
- *Think of this as hiring one part-time employee who can't multitask very well*

#### Mac Mini M4 Pro with 64GB RAM (~$2,000) — THE COMMUNITY FAVOURITE
**The sweet spot. This is what most serious users bought.**
- Runs 30-32 billion parameter models comfortably (much smarter AI brains)
- Can handle multiple agents running simultaneously without breaking a sweat
- Future-proof — as AI models improve, you'll have headroom
- *Think of this as hiring a small team that can all work at the same time*

**What does "RAM" actually mean here?** RAM is your computer's short-term working memory — how much it can actively think about at one time. When an AI model runs locally on your machine, it needs to fit entirely in RAM. A 32-billion parameter model needs roughly 20-40GB of RAM depending on how it's compressed. With 24GB, you're already maxed out with one medium model. With 64GB, you can run a smart model AND have room for OpenClaw, your browser, and other processes — all at once. The 64GB option is the "I want to build a real AI workforce" choice.

#### What About a Regular Windows PC or Laptop?
You *can* use one, but there are real downsides:
- Windows requires WSL2 (Windows Subsystem for Linux) — an extra setup step that can be finicky
- Laptops aren't designed to run 24/7 (heat buildup, battery degradation, fan noise)
- Desktop PCs draw significantly more power than a Mac Mini
- The Mac Mini's "unified memory" architecture is specifically well-suited for AI tasks — it doesn't need a separate graphics card

If you already have a laptop and want to try OpenClaw before buying anything, absolutely start there. Just keep it plugged in and prevent sleep mode. Then upgrade to a Mac Mini when you're convinced this is worth your investment.

#### What About a Raspberry Pi?
It works for very lightweight tasks and costs only $70-100, but it's too slow and underpowered for running local AI models. Several community members mentioned it:
- Good as a secondary/backup bot for simple monitoring
- Great for hardware tinkering projects (one member's 6-year-old wanted to "build a physical body for it on wheels")
- Not suitable as your primary AI employee machine

### The VPS Route (If You Don't Want Hardware at Home)

If buying a computer isn't in the cards right now, start with a cloud server:

- **Hetzner** — Best value according to the community. Servers from ~$5/month. One member runs 7 servers there for various purposes.
- **DigitalOcean** — Extremely easy to set up. One member: "i just set up clawdbot on digital ocean... its actually sick... took 2 mins"
- **Railway** — Good for developers, easy deployment pipeline

**Which to pick?** If you're non-technical: DigitalOcean (simplest interface). If you want the best price: Hetzner. If you plan to deploy web apps too: Railway.

**Important cost note from an experienced member:** "If you mean dedicated hardware you buy, it's cheaper than cloud with no per-hour compute and more secure. If you mean dedicated hardware you lease, then cloud can be cheaper early at the start. Once agents run all the time, dedicated hardware usually wins on cost."

Translation: Renting cloud servers is cheaper for experimenting. Buying your own Mac Mini is cheaper once you're running AI employees full-time.

---

## Part 3: Communication Channels — How You'll Talk to Your AI Employees

OpenClaw connects to your messaging apps so you can chat with your AI employee the same way you'd text a human team member. This is one of the key advantages over alternatives — you don't need to open a special app or website. You just text.

### Channel Comparison

| Channel | Best For | Ease of Setup | Key Notes |
|---------|----------|---------------|-----------|
| **Telegram** | Most popular choice in the community | Medium | Create a bot via @BotFather (free). Can create multiple bots easily — one per "employee." Some users report the pairing step can be fiddly |
| **WhatsApp** | Natural personal assistant feel | Easy | QR code pairing. Feels exactly like texting a human assistant |
| **Slack** | Business/team environments | Medium | Perfect if your team already uses Slack. Add the bot to specific channels per "department" |
| **Discord** | Tech-savvy teams, community management | Medium | Requires Developer Portal setup. Must enable "Message Content" intent |
| **iMessage** | Apple ecosystem users | Easy (Mac only) | Only works if OpenClaw runs on a Mac. The most seamless Apple experience |
| **Signal** | Privacy-focused users | Easy | End-to-end encrypted conversations |
| **Google Chat** | Google Workspace businesses | Medium | Good integration for companies already on Google |
| **Microsoft Teams** | Enterprise/corporate environments | Harder | More complex setup but good for corporate use |

### Which Should You Pick?

**For solo use:** Start with **Telegram** or **WhatsApp**.
- WhatsApp feels like texting a real assistant — it's on your phone, it's natural
- Telegram is the community favourite because you can create multiple bots for free (one per "employee"), and it supports group chats where your AI participates alongside humans

**For a team:** **Slack** if you already use it. You can add the bot to specific channels — your #marketing channel gets the content writer agent, your #sales channel gets the outbound agent, etc.

**For maximum flexibility:** **Telegram**. It's free, bots are trivially easy to create, and you can set up group chats where multiple agents and humans collaborate.

### The Multi-Channel Power Move

You can connect the **same** OpenClaw instance to **multiple channels simultaneously**. Your AI employee can be available on:
- Telegram for your personal quick tasks
- Slack for your team collaboration
- WhatsApp for your executive assistant functions

All running through the same brain, with the same memory and context.

### Setting Up Team "Departments"

A powerful pattern from the community: create separate chat groups per business function, each with its own AI agent. For example:
- A Telegram group called "SEO Research" with your research agent
- A Telegram group called "Content Pipeline" with your writing agent
- A Telegram group called "Sales Outreach" with your outbound agent

One community member described exactly this: "a new group chat for this job, added a bot + the clawdbot main bot" — the AI joins team conversations and participates like a team member.

---

## Part 4: Choosing Your AI "Brain" (Language Models)

This is where most of your ongoing cost comes from — unless you go fully local. OpenClaw itself is free and open-source. But it doesn't have its own intelligence. It needs an AI model (like Claude, GPT, etc.) as its "brain." You choose which brain to give each of your employees.

Think of it this way: OpenClaw is the body and the job description. The AI model is the brain. You can give different employees different brains depending on what they need to do.

### The Three Strategies (Pick One to Start, Then Optimise)

#### Strategy 1: Claude Max Subscription — Simplest to Start
- **Cost:** $100-200/month for a Claude Max subscription
- **How it works:** You link your Claude account to OpenClaw. It uses your subscription to think.
- **Setup:** Run `claude setup-token` in your terminal and paste the token into OpenClaw
- **Pros:** Simple. No per-message billing. Predictable monthly cost.
- **Cons:** You **WILL** hit rate limits. Multiple community members complained: "yeah clawdbot just eating through plan limits." When rate-limited, the AI stops responding for a period until the limit resets.
- **Best for:** Getting started, light-to-moderate usage, testing the waters

#### Strategy 2: API Keys — Most Flexible, Pay-Per-Use
- **Cost:** Pay-per-use. Could be $50/month with careful usage or $3,000+/month with heavy automation
- **How it works:** You get an API key from Anthropic (Claude), OpenAI (GPT), Google (Gemini), etc. and plug it into OpenClaw's configuration
- **Where to get keys:** console.anthropic.com for Claude, platform.openai.com for GPT
- **Pros:** Much higher rate limits. Can switch between models. Scale up and down freely.
- **Cons:** Costs can balloon quickly if your agents are chatty or processing lots of data. One power user mentioned spending "$3-5k/mo in API credits" during 2024-2025.
- **Best for:** Serious business use, heavy automation, when subscription limits are holding you back

#### Strategy 3: Local Models via Ollama — Free After Hardware
- **Cost:** $0 per query, forever, after you've bought your hardware
- **How it works:** You install Ollama (free software) on your Mac Mini and download AI models that run entirely on your machine
- **Pros:** Completely free. Maximum privacy — nothing leaves your machine. No rate limits ever. No internet needed for the AI to think.
- **Cons:** Local models are less capable than Claude or GPT for complex reasoning, creative writing, and nuanced tasks. They need good hardware (64GB RAM Mac recommended for the best models).
- **Best for:** Routine tasks, scheduled check-ins ("heartbeats"), memory operations, cost-conscious operations, privacy-sensitive tasks

### The Smart Hybrid Approach (What the Power Users Actually Do)

The most cost-efficient setup — and what several experienced community members converged on independently — is a **tiered system** where different tasks use different brains:

**Tier 1 — Local Model via Ollama ($0/query)**
Use for: Heartbeat check-ins, simple lookups, memory search, basic formatting, routine monitoring
Community proof: "I have installed this model locally for heartbeat and other tasks. It runs FREE and doesn't waste Claude tokens"

**Tier 2 — Cheap Cloud Model (Claude Haiku or GPT-4o-mini)**
Use for: Email drafting, content summaries, basic research, customer inquiry responses
Cost: Fractions of a cent per message

**Tier 3 — Premium Cloud Model (Claude Sonnet or GPT-4o)**
Use for: Complex analysis, strategy, important content, multi-step reasoning, code writing
Cost: A few cents per message

**Tier 4 — Top-Tier Model (Claude Opus) — Use Sparingly**
Use for: Critical business decisions, complex coding projects, high-stakes content
Cost: Most expensive, reserve for when it truly matters

OpenClaw supports **automatic fallback** — you configure models in priority order, and if one hits a rate limit or fails, it automatically switches to the next one. You set this up once and it handles itself.

### What's a "Heartbeat"? (And Why It's the #1 Cost Trap)

A heartbeat is like an alarm clock for your AI employee. Every 30 minutes (or whatever interval you set), the AI "wakes up" and checks: any new emails? Calendar changes? Tasks due? Anything urgent? If there's nothing to do, it goes back to sleep.

**The cost trap nobody warns you about:** If your heartbeat uses Claude Opus (the smartest, most expensive model), you're paying premium prices for the AI to check "anything new? nope." every 30 minutes, all day, all night. That's easily $50-150+/month spent on... checking for nothing.

**The fix that saves real money:** Run heartbeats on a free local model. Only escalate to Claude when the heartbeat actually *finds* something that needs complex thinking. One experienced member's approach: "Discussing heartbeat vs crons now. Crons seem to be the most efficient" — meaning scheduled tasks at specific times (like checking email at 9 AM and 5 PM) instead of constantly checking every 30 minutes.

### Model Comparison at a Glance

| Model | Where It Runs | Cost Per Query | Best For |
|-------|--------------|----------------|----------|
| **Qwen 2.5 (3B)** | Local via Ollama | Free | Heartbeats, simple monitoring, memory search |
| **Qwen 2.5 (14B)** | Local via Ollama | Free | More capable local tasks, summarisation |
| **Llama 3 (3B-8B)** | Local via Ollama | Free | Heartbeats, basic chat |
| **GLM-4.7-Flash (9B)** | Local via Ollama | Free | Good at using tools, 128K context window |
| **Qwen 2.5-Coder (32B)** | Local via Ollama (needs 64GB) | Free | Coding tasks run locally |
| **Claude Haiku** | Cloud API | Very cheap | Quick tasks, drafting, routine work |
| **Claude Sonnet 4.5** | Cloud API | Moderate | Most business tasks, content, analysis |
| **Claude Opus** | Cloud API | Expensive | Complex strategy, critical decisions |
| **GPT-5.2 Pro** | Cloud API | Moderate | Good alternative when Claude is rate-limited |

### Venice.ai — The Smart Rate Limit Solution

One community member discovered a clever approach: **Venice.ai** acts as a "router" sitting between your AI employees and multiple AI providers. Instead of hardcoding each employee to use Claude, you tell Venice what kind of thinking you need — fast and cheap, or deep and thorough — and Venice picks the best available model automatically. If Claude is rate-limited, it seamlessly routes to GPT or another provider.

Benefits:
- Automatic rate limit handling across providers
- You only expose your Venice API key, not your individual provider keys (better security)
- Privacy-first design
- Cost optimisation built in

One member: "Instead of hard-wiring agents to Claude/GPT/QWEN, you send intent (reasoning, speed, cost), and Venice handles model selection, rate limits, and privacy."

---

## Part 5: Step-by-Step Installation Guide

### What You'll Need Before Starting

1. **A computer that will stay on** — Mac Mini, laptop, or VPS (see Part 2)
2. **A Claude API key OR Claude Max subscription** — Get from console.anthropic.com or claude.ai
3. **Node.js version 22 or newer** — This is the platform that runs OpenClaw (installed in Step 1 below)
4. **A Telegram account** — Easiest first channel (you can add others later)
5. **About 20-30 minutes** of time

### Step 1: Install Node.js

Node.js is the engine that runs OpenClaw. Think of it as the electricity that powers the robot — without it, nothing works.

**On Mac (open Terminal — search "Terminal" in Spotlight):**
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.0/install.sh | bash
```
Close and reopen Terminal, then:
```bash
nvm install 22
```

Verify it worked:
```bash
node --version
```
You should see something like `v22.x.x`.

**On Windows:**
You need WSL2 (Windows Subsystem for Linux) first:
1. Open PowerShell as Administrator
2. Run: `wsl --install`
3. Restart your computer
4. Open the Ubuntu app that was installed
5. Run the same Mac commands above inside Ubuntu

**On a VPS (Hetzner/DigitalOcean):**
Same commands as Mac. But first, if your VPS has less than 2GB RAM, create a swap file (backup memory):
```bash
sudo fallocate -l 4G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```
*Why: This gives the computer extra memory space so it doesn't crash during installation or when running the AI.*

### Step 2: Install OpenClaw

**Option A: One-line installer (recommended for beginners):**
```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

**Option B: Manual install via npm:**
```bash
npm install -g openclaw@latest
openclaw onboard --install-daemon
```

The `--install-daemon` flag makes OpenClaw start automatically when your computer boots up. A "daemon" is just a program that runs silently in the background, like a butler waiting for instructions.

### Step 3: Run the Setup Wizard

```bash
openclaw onboard
```

This launches a friendly step-by-step wizard. It will ask you to:

1. **Choose your AI model provider** — Pick "Anthropic Claude" to start. Paste your API key when asked. (If using a Claude Max subscription instead, you may need to run `claude setup-token` first to generate a token.)

2. **Connect a messaging channel** — Choose Telegram (instructions below)

3. **Set up the workspace** — This is where your AI employee stores its files, memory, and conversation history. The default location is fine.

4. **Install default skills** — Pre-built abilities like web browsing, file management, etc. Accept the defaults to start.

### Step 4: Set Up Telegram (Your First Channel)

1. Open Telegram on your phone or desktop
2. Search for **@BotFather** (it has a blue verified checkmark)
3. Send it the message: `/newbot`
4. BotFather asks you for a name — type something like "My Business Assistant"
5. BotFather asks for a username — type something like `mybiz_assistant_bot` (must end in `bot`)
6. BotFather gives you a **token** — a long string of numbers and letters. **Copy this.**
7. Back in your terminal, the OpenClaw wizard will ask for this token. Paste it.
8. Now go to Telegram and **send any message to your new bot** (like "hello")
9. In your terminal, you'll see a pairing code appear. Run:
```bash
openclaw pairing approve telegram <CODE>
```
Replace `<CODE>` with the actual code shown.

**You should now be able to text your AI employee in Telegram and get intelligent responses!** Try asking it something like "What can you do?" or "Summarise the latest tech news."

### Step 5: Verify Everything Works

Run the built-in health check:
```bash
openclaw doctor
```

This automatically checks:
- Is your AI connection working?
- Is your messaging channel paired?
- Is the gateway (the background service) running?
- Are there any configuration issues?

If anything is wrong, it tells you exactly what to fix and how.

To see what's happening in real-time:
```bash
openclaw logs --follow
```

### Step 6: Set Up Automatic Backups (DO THIS NOW — Not Later)

The community strongly, repeatedly emphasised this. Your AI employee builds up memory, conversation history, custom skills, and configuration over time. Losing this is like losing months of an employee's institutional knowledge.

**Tell your AI employee to set up its own backups** by sending this message via Telegram:

> "Please set up a cron job to backup your home directory ~/.openclaw into a zip file every night at 2 AM. Save backups to ~/Documents/openclaw-backups. Keep the last 14 days of backups and automatically delete anything older."

One member's result: "Mine backs up to Documents/clawdbot-backups and keeps a copy every day up to 14 days and deletes any 14 days old."

For extra safety, back up to cloud storage too:
- Tell it to sync backups to iCloud, Dropbox, or Google Drive
- One member: "I cron backup every 30 mins to dropbox"
- Critical warning from another: "I have a backup script that zips to icloud, I would not put this in a repo, very danger." (Don't put backups in a public code repository — they may contain sensitive data.)

### Step 7: Set Up Remote Access (If Running on a Mac Mini at Home)

You want to access and control your Mac Mini from your phone, laptop, or anywhere else. The safest and easiest way is **Tailscale**:

1. Go to tailscale.com and create a free account
2. Download Tailscale on your Mac Mini and install it
3. Download Tailscale on your phone/laptop
4. Sign in with the same account on both devices

That's it. Your devices are now connected through a private, encrypted tunnel. You can SSH into your Mac Mini from anywhere in the world, securely, without opening any ports on your router.

Multiple community members endorsed this:
- "Just finish installing Tailscale to code through SSH"
- "Maybe add Tailscale to make it more secure"
- "Ya just got Tailscale working with the VPS"

*Why Tailscale specifically: It's free for personal use, incredibly easy to set up (no router configuration needed), and creates a private network only your devices can access. It's the standard recommendation in the community for remote access.*

---

## Part 6: Setting Up Your AI "Employees" (Agent Profiles)

This is where OpenClaw transforms from a chatbot into a business tool. Instead of one generic assistant, you create **specialised agents** — each with their own personality, skills, knowledge, and area of responsibility. Like building a team, but with AI.

### How Agent Profiles Work

Each agent gets its own:
- **Name and persona** — "Sarah the SEO Analyst" or "Chris the Content Writer"
- **System instructions** — What they know, how they behave, their role and responsibilities
- **Skills** — Which tools they can use (browser, email, file system, specific APIs)
- **Workspace** — Their own private folder of files, memory, and conversation history
- **Channel binding** — Which chat conversations they respond in
- **Model assignment** — Which AI brain they use (expensive model for complex roles, cheap for simple ones)

### Example: Building a 3-Employee AI Team

Here's a concrete example of a team you could build in your first month:

---

**Employee 1: "Alex" — Research & Analytics Agent**

*Role:* Market research, competitor monitoring, SEO analysis, trend spotting, weekly reports

*Connected to:* Web browser, Google Search, analytics tools, file system

*Model:* Claude Sonnet (needs solid reasoning for analysis work)

*Channel:* Dedicated Telegram group called "Research Team"

*How to set up:* Send this to your main OpenClaw bot:
> "Create a new agent profile called Alex. Alex is a research and analytics specialist. Their job is to monitor our market, track competitors, research trends, and produce weekly analysis reports. They should be thorough, data-driven, and proactive about surfacing important insights."

---

**Employee 2: "Maya" — Content Writer Agent**

*Role:* Blog posts, social media content, email newsletters, landing page copy

*Connected to:* File system, web browser (for research), Alex's keyword outputs

*Model:* Claude Sonnet for final content, Haiku for drafts and outlines

*Channel:* Dedicated Telegram group called "Content Team"

*How to set up:*
> "Create a new agent profile called Maya. Maya is a content writer. She takes keyword briefs and research from Alex and turns them into engaging blog posts, social media content, and email newsletters. She writes in a conversational, clear style and always includes relevant SEO keywords."

---

**Employee 3: "Jordan" — Operations & Email Agent**

*Role:* Email drafting, inbox management, calendar management, daily briefings, scheduling

*Connected to:* Email (via OAuth — read-only at first), calendar, file system

*Model:* Claude Haiku for routine tasks (cheap), escalates to Sonnet for complex responses

*Channel:* WhatsApp (feels like texting a personal assistant)

*How to set up:*
> "Create a new agent profile called Jordan. Jordan is my executive assistant. They check my email and calendar, draft responses, create daily briefings, flag urgent items, and help manage my schedule. Start with read-only access to email and calendar."

---

### The Agent Chain — Where Real Magic Happens

The most powerful setup isn't individual agents working alone — it's agents that **pass work to each other automatically**.

One power user in the community built this exact pipeline:
- "my content writer gets keywords from my SEO analytics agent... who pulls revenue trends from my reporting agent"
- "SEO girl finishes her keyword research and posts it which fires a webhook to the content girl to write it which fires a webhook to the CTO"

Translation: When the research agent finishes keyword research, it automatically triggers the content writer to start drafting articles. When articles are ready, it triggers the next step in the pipeline. Like an assembly line, but for knowledge work.

You set this up using **webhooks** (automatic notifications between systems) or by having agents post to shared Telegram groups where other agents can pick up the work.

### The Agent Configuration File

For those who want more control, each agent's setup lives in your `openclaw.json` configuration file:

```json
{
  "identity": {
    "name": "Alex",
    "emoji": "magnifying glass"
  },
  "agent": {
    "workspace": "~/openclaw-workspaces/alex-research",
    "model": "anthropic/claude-sonnet-4-5",
    "heartbeat": {
      "every": "30m",
      "target": "last"
    }
  }
}
```

But you don't *have* to edit this file directly — you can tell OpenClaw what you want in plain English and it configures itself.

---

## Part 7: High-ROI Use Cases — What Actually Works

Based on dozens of real community reports, here are the use cases that deliver the highest return on investment. These aren't theoretical — real people in the group are running these.

### Tier 1: Highest ROI — Start Here

#### 1. Outbound Sales & Lead Generation
**What it does:** Pulls leads from databases, researches each prospect's company, writes personalised outreach scripts, manages follow-up sequences.

Community proof: "got clawdbot to code me an outbound AI agent flow for cold calling shopify CEOs... she pulls leads from apollo, researches the company and customizes each outbound script... pretty slick"

**Potential savings:** Replaces or augments a $3,000-5,000/month Sales Development Representative.

#### 2. Email Management & Response Drafting
**What it does:** Scans incoming emails on a schedule, drafts responses in your voice, flags urgent items, handles routine customer inquiries autonomously.

The community regularly cited email management as the first thing they set up. One member's vision: "All these texts I need to respond to but just never get around to? Solved."

**Potential savings:** 1-2 hours/day of inbox management time back.

#### 3. Content Creation Pipeline
**What it does:** Keyword research, content briefs, article drafting, editing, publishing. End-to-end content production.

One user reported creating "100k content pages with content alone." Another: "hire someone to crank these out for a couple months, unsub and you have a few hundred YT vids aging on your top keywords."

**Potential savings:** Replaces a $2,000-4,000/month content writer for routine production work.

#### 4. Rapid MVP & Website Building
**What it does:** Describe a product idea via chat, get a working website or application.

Community proof:
- "Spun up new online venture in 10 minutes"
- "fully baked MVP, built and launched in an hour"

**Potential savings:** Weeks of development time or thousands in freelancer costs.

### Tier 2: High ROI — Set Up Next

#### 5. Social Media Monitoring & Content
**What it does:** Monitors your timelines, summarises trends, tracks competitors, drafts posts, learns from successful content in your niche.

One creative member: set up an agent that "continuously scrapes content from niche X accounts that share prompts for hyperrealistic characters, learns from those prompts and iteratively amends its own knowledge" — basically, an AI that teaches itself to get better over time.

Another: "i can launch 15-20 creatives and regenerate landing pages based on the content of the creative"

#### 6. SEO Analysis & Optimisation
**What it does:** Pulls data from Google Search Console, identifies underperforming pages, generates specific recommendations, creates content briefs for target keywords.

An expert's approach: "The trick is to use scripts (free, no token usage) to pull out data, then have a LLM analyze and turn it into actionable tasks that are very specific like: you should write content about this keyword, or this meta description is too long, or this page has a too low CTR"

#### 7. Calendar & Scheduling Intelligence
**What it does:** Creates personalised weekly briefings, manages scheduling conflicts, integrates with health data (Whoop, etc.) to factor in your energy levels, handles flight check-ins.

### Tier 3: Creative & Experimental

#### 8. Ad Creative Generation & Testing
**What it does:** Generate ad copy variations, create image prompts, A/B test concepts before spending ad budget.

#### 9. Automated Code Testing & QA
**What it does:** "One guy has his ClawdBot control a Claude instance and it runs through his app testing things and then instructs Claude to fix the changes" — basically, an AI QA engineer.

#### 10. Personal Knowledge Management
One member set it up so: "you can just forward it stuff in telegram or slack and tell it to put it in the vault" (Obsidian knowledge base integration). Everything you come across gets organised automatically.

#### 11. Voice-Activated Office Assistant
One member built: "a python script that listens to my mac's mic and triggers clawdbot whenever I say 'jarvis'" — hands-free AI access.

#### 12. Video Content Pipeline
Using integrations with tools like Remotion for automated video creation. One member "killed 2 birds with one stone, with clawdbot and remotion."

---

## Part 8: One Computer vs Many — When to Scale

### When One Computer Is Enough (Most People)
- You're running 1-5 agents with moderate workloads
- Your agents aren't all doing heavy computing tasks at the exact same time
- You have a Mac Mini M4 Pro with 64GB RAM
- Your total monthly AI API usage is under $500

For most small business operations, **one well-configured Mac Mini handles everything.** Don't over-engineer this.

### When You Need Multiple Computers
- You're running many agents that all need to do heavy tasks simultaneously (complex research, code generation, large document processing)
- **Security isolation:** You want sensitive operations on a separate machine (e.g., one machine handles financial data, another handles public content creation — if the content machine is compromised, financial data is safe)
- **Reliability:** If one machine goes down, the others keep working. One ambitious member: "I'm gonna see what clawd bot can do with the power of 7 servers"
- **Geographic distribution:** You need bots in different regions for latency or compliance reasons

### The Practical Scaling Path

1. **Start with one machine** running all your agents
2. **If you hit performance limits,** add a second machine for your heaviest-workload agents
3. **If you need isolation,** separate by trust level — public-facing agents on one machine, sensitive operations on another
4. **Multiple VPS instances** (e.g., 3 Hetzner servers at $10/month each) can be cheaper and more flexible than one powerful machine

### The Security Argument for Separation

The community's #1 security recommendation: **run OpenClaw on its own dedicated machine, NOT your personal computer.**

When asked about security consensus, Jason Akatiff's answer was straightforward: "Put it on its own machine."

Why this matters:
- OpenClaw has deep access to your computer — files, browser, potentially messages and email
- A specially crafted malicious email could theoretically instruct the AI to take unwanted actions
- One member: "Can get totally fucked if somebody sends you a malicious email... Unlikely, but still worth thinking about"
- Another: "1000 people already exposing their machines to be taken over completely by attackers with improper clawdbot setup"

The $500 cost of a Mac Mini is cheap insurance for keeping your personal machine safe.

---

## Part 9: Skills & MCP Servers — Giving Your Employees Tools

### What Are Skills?

Skills are pre-built abilities you install for your AI employees. Like hiring a human who "knows Excel" vs one who doesn't — skills determine what your AI employee can actually *do*.

Examples of skills:
- **Browser skill** — Navigate websites, fill out forms, scrape data, take screenshots
- **File system skill** — Read, create, edit, and organise files
- **Email skill** — Send, read, and manage emails
- **Calendar skill** — Create events, check availability, send invites
- **Page Cloner QA** — Compare website designs for visual quality assurance
- **Reddit Reader** — Monitor and scrape Reddit for research
- **Agent Swarm Workflow** — Coordinate multiple agents on complex tasks

You can browse community-built skills at: github.com/VoltAgent/awesome-openclaw-skills

One member noted: "I think developing high level skills for clawdbot will be the next frontier" — the skills ecosystem is growing rapidly.

### What Are MCP Servers? (In Plain English)

MCP stands for "Model Context Protocol." In plain English, MCP servers are **plugins that connect your AI employee to external tools and services.** Think of them as apps on a phone — each one gives the AI a new capability.

For example:
- An MCP server for your CRM lets the AI look up and update customer records
- An MCP server for Google Sheets lets the AI read and write spreadsheets
- An MCP server for Fireflies.ai lets the AI access meeting transcripts

The incredible thing: you can ask OpenClaw to **build its own MCP servers.** One member: "clawdbot accomplished writing an entire private MCP server for an API I use frequently... scraped the docs, and created custom skills." Translation: tell your AI employee to read the documentation for a tool you use, and it will build its own integration. No coding required from you.

### How Many Skills/MCP Servers Should You Run?

Be selective. Each running MCP server uses about **200MB of RAM.** If you have 10 running, that's 2GB of RAM just for plugins — leaving less for the AI brain itself.

Recommendation:
- Enable 3-5 core skills that you use constantly (browser, file system, email)
- Enable additional skills only when needed for specific tasks
- You can configure different sessions with different skills active — your research agent gets browser + scraping skills, your email agent gets email + calendar skills

One experienced user's approach: "I'd stick with the Claude In Chrome as your only MCP server (browser MCPs) and enable/disable based on the session, starting a session with the MCPs that need to be run for that session."

### Creating Custom Skills

You have two options:

1. **Ask OpenClaw to create them:** Simply tell it "I need you to be able to interact with [tool/service]. Here's their API documentation: [link]." OpenClaw can read the docs and build its own integration skill.

2. **Install community skills:** Browse the awesome-openclaw-skills repository and install pre-built skills that others have created and tested.

---

## Part 10: Cost Optimization — The Token Efficiency Playbook

This section alone could save you hundreds or thousands of dollars per month. Pay close attention.

### Understanding the Cost Problem

AI models charge by "tokens" — roughly, chunks of text (a token is about 3/4 of a word). **Every single interaction costs tokens:**
- Every message you send
- Every response the AI generates
- Every document or email the AI reads
- Every webpage the AI browses
- The entire conversation history that the AI re-reads with each new message

An always-on AI employee that checks in every 30 minutes, reads emails, browses the web, and maintains long conversation history can burn through $100-3,000+/month in API costs alone.

### The Tiered Model Architecture (Biggest Single Cost Saver)

Configure your agents with **fallback models** in priority order:

```
1st choice: Local Ollama model (Qwen 2.5) — $0 per query
2nd choice: Claude Haiku — very cheap
3rd choice: Claude Sonnet — moderate cost
4th choice: Claude Opus — expensive, only when needed
```

OpenClaw tries the first model. If it fails or can't handle the task, it falls to the next one. Simple tasks stay cheap. Complex tasks get the premium brain. Automatic.

### The Complete Cost-Saving Playbook

**1. Run heartbeats on local models** — The single biggest cost saver.
Instead of Claude checking "anything new?" every 30 minutes ($$$), your free local model does it.
Community proof: "Llama 3b works fine for heartbeats with ollama" and "Qwen 2.5:3b running on Ollama."
*Estimated savings: $50-150/month*

**2. Use session resets** — Long conversations cost exponentially more.
Every new message in a conversation requires the AI to re-read the ENTIRE previous conversation. A 100-message thread costs far more per message than a fresh one. Configure automatic resets:
- Daily reset at a quiet hour (e.g., 3 AM)
- Reset after 2 hours of inactivity
- Reset after completing a major task
*Estimated savings: 20-40% of token costs*

**3. Use cron jobs instead of heartbeats for predictable tasks**
If you need emails checked at 9 AM and 5 PM only, schedule those exact times instead of checking every 30 minutes. Less checking = fewer tokens.
*Estimated savings: Up to 90% of monitoring costs*

**4. Pull data into files instead of querying through the AI**
Instead of having the AI scan your inbox through its API connection (expensive — the AI processes every email), have a simple script pull new emails into a text file. The AI reads the compact file instead.
Alexander Conroy's exact approach: "what I'm doing is running a cron to pull latest emails into a context file for it to review so it's not baked into the LLM heartbeat"
*Estimated savings: Significant for email/data-heavy workflows*

**5. Spawn fresh sub-agents for each task**
Instead of one massive, ever-growing conversation (gets more expensive over time as context grows), have your main agent create fresh sub-conversations for each task. Each starts with a clean, cheap context.
Community insight: "you can use tools like GSD etc. that spawn a new sub-agent for each new task"
*Estimated savings: 30-50% on complex multi-task workflows*

**6. Use Venice.ai as a router**
Let Venice automatically route to the cheapest model that can handle each task, and manage rate limits across providers.
*Estimated savings: Variable, but handles rate limiting automatically*

**7. Use Claude Max subscription in headless mode**
If you have a Claude Max subscription, you can potentially use it without per-token API charges: "playing around with headless mode with Claude. I think this will be a huge gamechanger since I can use my claude plan and avoid using API to spend on tokens"
*Estimated savings: Could eliminate API costs entirely if within subscription limits*

### Realistic Monthly Cost Estimates

| Setup Level | Description | Estimated Monthly Cost |
|-------------|-------------|----------------------|
| **Free tier** | Local models only via Ollama on Mac Mini | $0 (hardware cost only) |
| **Budget** | Claude Max subscription + local heartbeats | $100-200 |
| **Moderate** | Mixed API usage (mostly Haiku, some Sonnet) | $50-300 |
| **Professional** | Multiple Sonnet agents, regular use | $300-1,000 |
| **Power user** | Multiple Opus agents, heavy automation | $1,000-5,000 |

The sweet spot for most small business owners is the **Budget to Moderate** range: a Claude Max subscription for the AI brain, with local models handling routine tasks to stretch those subscription tokens further.

---

## Part 11: OpenClaw vs Alternatives

### OpenClaw vs Claude Cowork

Claude Cowork is Anthropic's official "always-on" assistant feature. The community debated this head-to-head:

- One member asked: "if Claude Cowork can pretty much do most of what ClawdBot does with better permissions/security?"
- Alexander Conroy's answer: "No, you're missing the interface via the Chat Apps."

**Key differences:**
| | OpenClaw | Claude Cowork |
|---|---------|---------------|
| Talk to it via Telegram/WhatsApp/Slack | Yes | No |
| Runs on your own hardware | Yes | No (cloud only) |
| Custom skills & MCP servers | Extensive | Limited |
| Persistent 24/7 employee | Yes | Partially |
| Security/permissions model | You manage it | Anthropic manages it |
| Local AI models (free) | Yes | No |
| Setup difficulty | Medium | Easy |

**Choose OpenClaw if:** You want a full AI employee accessible via messaging apps, running 24/7 on your own hardware, with deep customisation.

**Choose Claude Cowork if:** You primarily need a coding assistant with safer built-in permissions, and don't need messaging app integration.

### OpenClaw vs Ralph (Wiggum Method)

Ralph is another AI agent approach popular in the community:
- "User experience on clawdbot was easy so a lower barrier to entry, ralph takes some work"

**Key differences:**
- Ralph is a *method/framework* for structuring AI agent prompts — more manual, more control
- OpenClaw is a *complete platform* with gateway, channels, skills, UI, and daemon
- Ralph is better for technical users who want to architect agent systems from scratch
- OpenClaw is better for non-technical users who want a turnkey solution

You can actually use both: Ralph's prompting methodology to write better agent instructions, running on OpenClaw's platform.

### OpenClaw vs N8N / Make / Zapier

These are workflow automation tools — "if this happens, then do that" — not AI employees.

**They're complementary, not competing:**
- N8N/Make/Zapier are great at connecting apps and triggering automated workflows
- OpenClaw adds the "thinking" and "decision-making" layer
- Best combination: OpenClaw agents trigger N8N workflows via webhooks. The AI decides *what* to do, N8N handles the *execution plumbing*.

One community member's approach: "I'll try to build out automations in code, and then use n8n just for the webhook/queue management."

---

## Part 12: Security Best Practices

This section matters. An AI employee with access to your email, files, and web browser is powerful — and potentially dangerous if not properly secured. The community learned some of these lessons the hard way.

### The Non-Negotiable Rules

**1. Run on a dedicated machine.** Not your personal laptop. Not the computer with your bank logins. A $500-800 Mac Mini is cheap insurance. When asked for the security consensus, the answer was simple: "Put it on its own machine."

**2. Create fresh, separate accounts.** New Apple ID. New Gmail address. New accounts for everything. Don't give it YOUR personal logins. Share specific access, not your entire digital identity.

**3. Start with read-only access and expand gradually.** Give the AI permission to READ your email but not SEND. READ your calendar but not CREATE events. Once you've verified it behaves correctly over a few days, expand permissions incrementally. Trust is earned, even with AI.

**4. Enable explicit consent mode.** In your OpenClaw configuration, set `exec.ask: "on"` — this means the AI must ask your permission before running commands on your computer. It's the difference between an employee who checks before acting and one who does whatever they want.

**5. Never put API keys or backups in public repositories.** One member warned after learning this lesson: "I have a backup script that zips to icloud, I would not put this in a repo, very danger." Your backups may contain API keys, conversation history, and personal data.

**6. Be cautious with third-party skills.** Someone raised the concern: "What happens when someone downloads a Clawdbot skill, sets it to auto-update, and then the Russian hacker updates it with malicious code?" Review skills before installing. Don't enable auto-update from unknown sources.

**7. Use Docker sandbox mode for maximum isolation.** For maximum security, run OpenClaw inside a Docker container — this limits what it can access on your computer. Set `sandbox.mode: "all"` in your config. Think of it as putting your AI employee in an office where they can only access what you explicitly give them.

**8. Protect your Control UI with Tailscale.** Don't expose OpenClaw's web interface to the public internet. Use Tailscale (see Step 7 in installation) so only your devices can access the management interface.

### The Email Attack Vector (The Scariest Real Risk)

Here's the scenario the community worried most about: Someone sends you a specially crafted email. Embedded in the email (possibly hidden) are instructions. When your AI employee reads the email as part of its regular inbox scan, it could be tricked into following those embedded instructions — sending data, executing commands, or taking actions you didn't authorise.

One member: "Can get totally fucked if somebody sends you a malicious email... Unlikely, but still worth thinking about."

**Mitigations:**
- Don't give the AI direct email API access — instead, have a cron job pull emails into a text file, and have the AI read the file (this strips most hidden formatting)
- Use explicit consent mode so the AI asks before taking any action
- Start with read-only email access — it can summarise and draft, but only you can hit "send"
- Be especially cautious about automated email replies — if someone can trigger your AI to reply, they can potentially have a conversation with it via email

### What the Community Actually Does

The security spectrum in the community ranges widely:
- **Cautious end:** Dedicated machine, fresh accounts, Docker sandbox, explicit consent for everything
- **Bold end:** One member said "I've got nothing to hide. Let it have full access."
- **Realistic middle ground:** Dedicated Mac Mini, separate email account, read-only access initially, consent mode for file modifications and sending messages

Start cautious. You can always open up access later. You can't un-send an email or un-delete a file.

---

## Part 13: The Local Memory System (Zero-Cost Intelligence)

### Why This Matters

By default, every time your AI employee "thinks" or recalls information, it costs API tokens. But you can set up a **local memory system** using Ollama that gives your AI a searchable long-term memory — completely free, running on your own hardware.

### How It Works (In Simple Terms)

1. When your AI has a conversation or learns something new, that information gets saved as a file on your computer
2. A local AI model (running free on your Mac Mini via Ollama) processes these files and creates searchable "embeddings" — like an index in a book, but for meaning rather than just keywords
3. When your AI employee needs to recall past information, it searches this local index — instantly, for free

Alexander Conroy's setup: "every 30 mins on a cron it goes through the JSONL of my conversations, sends it to qwen, then embeds it into vector DB for daily summaries."

Another member described the architecture: "Agent Zero-inspired memory architecture using 100% local resources. Background processor extracts typed memories from sessions via Qwen, hybrid vector+BM25 search via Ollama embeddings — zero API cost."

### What Your AI Employee "Remembers"

With this system, your AI builds a growing knowledge base of:
- Past decisions and the reasoning behind them
- Your preferences and working style
- Project history, milestones, and context
- Customer information and interaction history
- What worked and what didn't in previous tasks
- Your business processes and SOPs

All stored locally on your Mac Mini. All searchable. All at zero ongoing cost. And because it's local, it's completely private — nothing goes to the cloud.

### Why the Mac Mini Matters Here

Alexander Conroy specifically called this out: "Just enabled Clawd Vector memory using ollama hehe. This is why you want the MacMini" — the Mac Mini's unified memory architecture makes it efficient at running the embedding models needed for the memory system alongside your main AI operations.

---

## Part 14: Setting Up Ollama (Local AI Models)

### Step 1: Install Ollama

**On Mac:**
```bash
brew install ollama
```
Or visit ollama.com and download the Mac installer.

**On Linux/VPS:**
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

### Step 2: Pull Your First Model

For heartbeats and simple tasks (runs on any Mac):
```bash
ollama pull qwen2.5:3b
```
*Why Qwen 2.5 3B: It's small enough to run on any Mac but smart enough for routine monitoring, memory processing, and simple tasks. It costs nothing, forever.*

For more capable local tasks (needs 64GB RAM Mac):
```bash
ollama pull qwen2.5-coder:32b
```

For good tool-calling ability (recommended for OpenClaw interaction):
```bash
ollama pull glm-4.7-flash
```
*Why GLM-4.7-Flash: 9 billion parameter model with excellent tool-calling ability (meaning it's good at using OpenClaw's skills) and a 128K context window.*

### Step 3: Connect Ollama to OpenClaw

Set the environment variable so OpenClaw can find your local models:
```bash
export OLLAMA_API_KEY="ollama-local"
```

To make this permanent (so it works after restart), add it to your shell profile:
```bash
echo 'export OLLAMA_API_KEY="ollama-local"' >> ~/.zshrc
```

OpenClaw will automatically discover all models you've pulled in Ollama.

### Step 4: Verify the Connection

```bash
ollama list                    # Shows your downloaded models
openclaw models list           # Shows what OpenClaw can see
```

Both should show the same models.

### Step 5: Configure as Heartbeat/Fallback Model

In your `openclaw.json`, set your model priority so the local model handles cheap tasks and Claude handles the heavy lifting. The exact configuration depends on your setup, but the principle is:
- Heartbeats and routine checks: local model (free)
- Email drafting and basic tasks: Claude Haiku (cheap)
- Complex reasoning and important work: Claude Sonnet/Opus (premium)

### Running Ollama Automatically

Ollama has a built-in auto-launch feature. If you installed via Homebrew on Mac, it should start automatically when your computer boots. If it doesn't, you can ask OpenClaw to set up a launch agent for it.

**Important:** Make sure Ollama is running before starting OpenClaw if you're using local models for heartbeats. The migration guide notes: "If using Ollama for heartbeats, make sure it's running before starting the gateway."

---

## Part 15: Troubleshooting Common Issues

These are the problems the community ran into most often, and their solutions:

| Problem | What's Happening | Solution |
|---------|-----------------|----------|
| **"Rate limited" errors** | You've sent too many messages too fast | Switch to API keys, set up model fallbacks, use Venice.ai, or wait for the limit to reset |
| **AI stops responding** | Gateway crashed or connection lost | Run `openclaw doctor` then `openclaw gateway restart` |
| **Telegram bot not pairing** | Pairing code wasn't approved | Run `openclaw pairing approve telegram <CODE>` — check your terminal for the code |
| **"XCode out of date"** | Mac needs updated developer tools | Update XCode from the App Store — one member hit this exact issue during install |
| **High token costs** | Heartbeats using expensive models | Switch heartbeats to Ollama, implement session resets, use cron schedules instead of constant checking |
| **AI taking dangerous actions** | Insufficient guardrails | Enable `exec.ask: "on"`, run in Docker sandbox, limit tool access |
| **Can't access from outside home** | No remote access configured | Install Tailscale on both machines (see Step 7) |
| **VPS running out of memory** | Not enough RAM | Set up a 4GB swap file (see Part 5, VPS section) |
| **Lost configuration/memory** | No backups | Restore from backup (you set these up in Step 6, right?) — then set up backups if you haven't |
| **Port 18789 conflict** | Another program using the same port | Run `sudo lsof -i :18789` to find what's using it, then stop that program or reconfigure |
| **Models not showing up** | Ollama not running or not connected | Make sure Ollama is running (`ollama list`), check OLLAMA_API_KEY is set |
| **Browser automation failing** | Virtual displays don't work right | Use a physical machine with a "dummy HDMI plug" — cloud VMs struggle with browser automation |

### The Nuclear Option

If everything is broken and you can't figure out why:
```bash
openclaw gateway stop
openclaw doctor --fix
openclaw gateway restart
```

If that still doesn't work, check `openclaw logs --follow` for error messages, and share them in the community for help.

---

## Part 16: Quick-Start Recommended Path

If you're feeling overwhelmed by all this information, here's the exact path I'd recommend based on community consensus. Follow this week by week.

### Week 1: Foundation
1. **Get your hardware ready.** If buying new: Mac Mini M4 Pro 64GB. If starting cheap: use your existing laptop (keep it plugged in, prevent sleep mode). If you prefer cloud: set up a DigitalOcean or Hetzner VPS ($5-10/month).
2. **Install OpenClaw** using the one-line installer (Part 5, Step 2)
3. **Connect Telegram** as your first channel (Part 5, Step 4)
4. **Use Claude Max subscription** to start (simplest option — $100-200/month)
5. **Set up daily backups** (Part 5, Step 6 — do this before anything else)
6. **Install Tailscale** for remote access if using a Mac Mini at home (Part 5, Step 7)

### Week 2: Your First AI Employee
1. **Create your first agent profile** — start with an email/calendar assistant (simplest, most immediate value)
2. **Set up heartbeats** on a 30-minute schedule so it proactively checks for new items
3. **Give it read-only access** to a dedicated email account (not your main personal one)
4. **Observe for a few days** before expanding any permissions — watch what it does, how it responds, build trust

### Week 3: Optimise Costs
1. **Install Ollama** and pull Qwen 2.5 3B (Part 14)
2. **Switch heartbeats** to the local model — immediate cost savings
3. **Configure session resets** so conversations don't grow infinitely expensive
4. **Set up cron jobs** for predictable tasks (email at 9 AM and 5 PM instead of checking constantly)

### Week 4: Scale to a Team
1. **Create your second agent** — a content writer or market researcher (whatever delivers more value for your business)
2. **Set up agent chains** — have agent 1 automatically pass work to agent 2
3. **Create dedicated Telegram groups** per "department" (Research, Content, Operations)
4. **Consider switching to API keys** if you're hitting subscription rate limits regularly

### Month 2+: Advanced Operations
1. **Build custom MCP servers** for tools specific to your business
2. **Set up the local vector memory system** for zero-cost long-term recall (Part 13)
3. **Explore multi-agent orchestration** for complex workflows
4. **Add more communication channels** (Slack for your team, WhatsApp for personal use)
5. **Consider Venice.ai** as an LLM router if managing multiple model providers becomes complex
6. **Evaluate whether you need a second machine** for security isolation or performance

---

## Appendix A: Useful Links & Resources

### Official Resources
- **OpenClaw Official Site:** https://openclaw.ai
- **OpenClaw Documentation:** https://docs.openclaw.ai
- **OpenClaw GitHub:** https://github.com/openclaw/openclaw (also github.com/clawdbot/clawdbot)

### Setup Guides (External)
- **PromptLayer Installation Guide:** https://blog.promptlayer.com/how-to-install-openclaw-step-by-step-guide-formerly-clawdbot-moltbot/
- **Complete Mac Mini Guide (marc0.dev):** https://www.marc0.dev/en/blog/openclaw-mac-mini-the-complete-guide-to-running-your-own-ai-agent-in-2026-1770057455419
- **BitLaunch Multi-Platform Guide:** https://bitlaunch.io/blog/install-configure-openclaw/
- **Creator Economy 24/7 Employee Tutorial:** https://creatoreconomy.so/p/full-tutorial-set-up-your-247-ai-employee-clawd-molt
- **Codecademy Setup Tutorial:** https://www.codecademy.com/article/open-claw-tutorial-installation-to-first-chat-setup
- **MacStories Review:** https://www.macstories.net/stories/clawdbot-showed-me-what-the-future-of-personal-ai-assistants-looks-like/

### Skills & Extensions
- **Community Skills Collection:** https://github.com/VoltAgent/awesome-openclaw-skills
- **Agent Swarm Workflow Skill:** https://github.com/Dicklesworthstone/agent_flywheel_clawdbot_skills_and_integrations

### Tools Referenced
- **Ollama (local AI models):** https://ollama.com
- **Tailscale (secure remote access):** https://tailscale.com
- **Venice.ai (LLM router):** https://venice.ai
- **BMAD Agent Method:** https://github.com/aj-geddes/claude-code-bmad-skills
- **Beads (memory management):** https://github.com/steveyegge/beads

### Configuration Reference
- **OpenClaw Configuration Guide:** https://moltfounders.com/openclaw-configuration
- **Ollama Provider Docs:** https://docs.openclaw.ai/providers/ollama

---

## Appendix B: Glossary for Non-Technical Readers

| Term | What It Actually Means |
|------|----------------------|
| **API Key** | A password-like code that lets one piece of software talk to another. Like a key card that lets your robot into a building. You get these from AI providers like Anthropic or OpenAI. |
| **Token** | A small chunk of text — roughly 3/4 of a word. AI models charge per token they process. More tokens = more cost. A single email might be 500 tokens. |
| **RAM** | Random Access Memory — your computer's short-term working memory. More RAM means the computer can juggle more tasks and run bigger AI models simultaneously. Not to be confused with storage (how much stuff you can save). |
| **Heartbeat** | A scheduled check-in where the AI wakes up and looks for new work. Like an employee who checks their inbox every 30 minutes. |
| **Cron Job** | A task scheduled to run automatically at specific times. Like setting an alarm — "check emails at 9 AM and 5 PM every weekday." Named after "chronos" (time). |
| **SSH** | Secure Shell — a way to remotely control another computer by typing commands. Like remote desktop, but text-based. |
| **VPS** | Virtual Private Server — a computer in the cloud that you rent monthly. It's always on, always connected to the internet. Think of it as renting a small office in a data centre. |
| **Ollama** | Free, open-source software that runs AI models directly on your own computer. No internet needed, no per-query cost. Like having the AI brain physically in your office instead of calling a hotline. |
| **MCP Server** | Model Context Protocol server — a plugin that connects your AI to an external service. Each MCP server is like installing a new app that gives the AI a new capability (access to Google Sheets, Slack, a CRM, etc.). |
| **Vector Memory** | A way to store information so AI can search by *meaning*, not just exact keywords. If you stored "the sky is blue" and searched for "colour of the atmosphere," vector memory would find it. Regular search wouldn't. |
| **Webhook** | An automatic notification sent from one system to another when something happens. Like a domino — when one falls, it pushes the next. "When the research agent finishes, automatically tell the content writer." |
| **Daemon** | A program that runs silently in the background, always ready. Like a butler standing in the hallway, waiting for instructions. OpenClaw runs as a daemon so it's always available even when you're not actively using the terminal. |
| **WSL2** | Windows Subsystem for Linux — a feature that lets Windows computers run Linux software. Needed because OpenClaw is built for Mac/Linux. Think of it as a translator layer. |
| **Headless** | Running a computer without a monitor, keyboard, or mouse attached. You control it entirely from another device over the network. Perfect for a Mac Mini tucked in a closet. |
| **Context Window** | How much text the AI can "see" and process at one time. Like a desk — a bigger desk lets you spread out more papers. Bigger context windows handle longer conversations but cost more tokens. |
| **Sandbox** | A restricted environment that limits what software can access. Like a playpen for programs — the AI can work inside but can't reach anything outside. Used for security. |
| **Fallback** | A backup option that kicks in automatically when the primary option fails. "If Claude is rate-limited, automatically switch to GPT." Keeps your AI employee working even when one provider has issues. |
| **Gateway** | The core OpenClaw service that manages connections between your AI, your messaging channels, and your tools. Think of it as the receptionist in your AI office — it routes messages to the right place. |
| **Embedding** | A mathematical representation of text that captures its meaning. Used by vector memory to find related information. You don't need to understand the math — just know it's how the AI "indexes" its memories. |
| **OAuth** | A secure way to grant an app limited access to your accounts (like email) without giving it your password. When OpenClaw accesses your Gmail, it uses OAuth so it never actually knows your password. |

---

## Appendix C: Quick Reference Card

### Essential Commands
```bash
# Installation
curl -fsSL https://openclaw.ai/install.sh | bash

# Setup wizard
openclaw onboard

# Health check
openclaw doctor

# View logs
openclaw logs --follow

# Restart gateway
openclaw gateway restart

# List connected models
openclaw models list

# Install Ollama models
ollama pull qwen2.5:3b
ollama pull glm-4.7-flash
ollama list
```

### Essential Configuration (openclaw.json)
```json
{
  "agent": {
    "model": "anthropic/claude-sonnet-4-5",
    "heartbeat": { "every": "30m", "target": "last" }
  },
  "session": {
    "reset": { "mode": "daily", "hour": 3 }
  },
  "tools": {
    "elevated": { "ask": "on" }
  },
  "sandbox": {
    "mode": "non-main"
  }
}
```

### Daily Checklist for Your AI Workforce
- [ ] Check `openclaw doctor` — all systems healthy?
- [ ] Review any flagged items from your AI employees
- [ ] Approve or deny any pending actions (if consent mode is on)
- [ ] Check backup ran successfully
- [ ] Review token/API usage for cost awareness
- [ ] Give new tasks or adjust priorities as needed

---

*Guide compiled February 2026. OpenClaw is actively developed — commands and features may evolve. When in doubt, check docs.openclaw.ai for the latest.*

*Sources: "Built With AI - Advanced" community discussions (January-February 2026), OpenClaw official documentation, community setup guides from PromptLayer, marc0.dev, Creator Economy, BitLaunch, and Codecademy.*
