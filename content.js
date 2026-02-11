// OpenClaw Wiki Content
const content = `
<section id="intro">
    <h2>What Is OpenClaw and Why Should You Care?</h2>
    
    <h3>The One-Liner</h3>
    <p>OpenClaw is a <strong>free, open-source AI assistant that lives on a computer you control</strong> and talks to you through messaging apps you already use (Telegram, WhatsApp, Slack, Discord, iMessage, and more). Think of it as a really smart employee you can text tasks to — and it works 24/7 without breaks, holidays, or benefits.</p>

    <h3>The Name History (So You Don't Get Confused)</h3>
    <p>The project has been renamed twice. This is important because you'll find tutorials and conversations using all three names — they're all the same thing:</p>
    <ul>
        <li><strong>ClawdBot</strong> (November 2025) — the original name you'll see in older tutorials and videos</li>
        <li><strong>MoltBot</strong> (January 2026) — a brief transition name lasting about a week</li>
        <li><strong>OpenClaw</strong> (late January 2026) — the current, official name</li>
    </ul>
    <p>The terminal command is now <code>openclaw</code>. If an old guide tells you to type <code>clawdbot</code> or <code>moltbot</code>, just replace it with <code>openclaw</code>.</p>

    <h3>Why This Matters for Your Business</h3>
    <p>Instead of hiring a VA, content writer, researcher, social media manager, SEO specialist, or outbound sales rep, you set up OpenClaw "agents" — each one configured with specific instructions, skills, and access to tools. They can:</p>
    <ul>
        <li>Draft and send emails on your behalf</li>
        <li>Monitor and manage social media accounts</li>
        <li>Research competitors, markets, and trends</li>
        <li>Write content and SEO-optimised articles</li>
        <li>Build and deploy simple websites and landing pages</li>
        <li>Manage your calendar and daily schedule</li>
        <li>Run outbound sales sequences with personalised scripts</li>
        <li>Monitor your code, servers, and scheduled tasks</li>
        <li>Pull analytics and create reports</li>
        <li>Manage your inbox and flag what needs your attention</li>
    </ul>

    <div class="callout callout-success">
        <div class="callout-title">💬 Community Proof</div>
        <blockquote>"Built and launched a fully baked MVP in an hour."</blockquote>
        <blockquote>"Spun up a new online venture in 10 minutes."</blockquote>
    </div>

    <h3>What Makes It Different from ChatGPT or Claude?</h3>
    <p>When you use ChatGPT or Claude in a browser, the conversation resets. It doesn't know what you talked about yesterday. It can't send emails. It can't check your calendar. It can't browse the web autonomously. It can't run scheduled tasks while you sleep.</p>
    <p>OpenClaw is <strong>persistent</strong> (it remembers), <strong>connected</strong> (it can access your tools and apps), and <strong>proactive</strong> (it can check things on a schedule and reach out to you). It's the difference between a consultant you call occasionally and an employee who's always on the clock.</p>
</section>

<section id="hardware">
    <h2>Hardware — What Computer Should You Run This On?</h2>

    <h3>The Big Decision: Local Machine vs Cloud Server (VPS)</h3>
    <p>This is the first fork in the road. Here's the honest comparison:</p>

    <table>
        <thead>
            <tr>
                <th>Factor</th>
                <th>Local Machine (Mac Mini)</th>
                <th>Cloud Server (VPS)</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Monthly cost</strong></td>
                <td>$0 after purchase (~$3-5/month electricity)</td>
                <td>$5-50/month depending on specs</td>
            </tr>
            <tr>
                <td><strong>Setup difficulty</strong></td>
                <td>Slightly harder (remote access setup)</td>
                <td>Slightly easier (instant access)</td>
            </tr>
            <tr>
                <td><strong>Performance</strong></td>
                <td>Excellent (dedicated hardware)</td>
                <td>Good (shared resources)</td>
            </tr>
            <tr>
                <td><strong>Privacy</strong></td>
                <td>Maximum — stays in your home</td>
                <td>Data passes through cloud provider</td>
            </tr>
            <tr>
                <td><strong>Local AI models</strong></td>
                <td>Yes — saves huge money long-term</td>
                <td>Limited unless expensive GPU servers</td>
            </tr>
            <tr>
                <td><strong>Reliability</strong></td>
                <td>Depends on home internet/power</td>
                <td>99.9% uptime guaranteed</td>
            </tr>
        </tbody>
    </table>

    <div class="callout callout-warning">
        <div class="callout-title">⚡ Community Consensus</div>
        <p><strong>A Mac Mini at home is the best long-term option for most people.</strong> It's a one-time purchase, draws only 20-40 watts (like a dim lightbulb), completely silent, can run local AI models that cost $0 per query, and can access your local network.</p>
    </div>

    <h3>Which Mac Mini? The M4 vs M4 Pro Decision</h3>

    <h4>Mac Mini M4 with 24GB RAM (~$800)</h4>
    <p><span class="badge badge-tip">Good to Start</span></p>
    <ul>
        <li>Can run OpenClaw and basic local AI models</li>
        <li>Handles 7-8 billion parameter models</li>
        <li>You'll hit memory limits with multiple heavy tasks</li>
        <li><em>Think: one part-time employee who can't multitask well</em></li>
    </ul>

    <h4>Mac Mini M4 Pro with 64GB RAM (~$2,000)</h4>
    <p><span class="badge badge-new">Community Favorite</span></p>
    <ul>
        <li>Runs 30-32 billion parameter models comfortably</li>
        <li>Handles multiple agents simultaneously</li>
        <li>Future-proof as AI models improve</li>
        <li><em>Think: a small team working at the same time</em></li>
    </ul>

    <div class="callout callout-info">
        <div class="callout-title">🧠 What Does "RAM" Mean?</div>
        <p>RAM is your computer's short-term working memory. A 32-billion parameter model needs roughly 20-40GB of RAM. With 24GB, you're maxed out with one medium model. With 64GB, you can run a smart model AND have room for OpenClaw, your browser, and other processes simultaneously.</p>
    </div>

    <h3>The VPS Route (If You Don't Want Hardware at Home)</h3>
    <ul>
        <li><strong>Hetzner</strong> — Best value. Servers from ~$5/month</li>
        <li><strong>DigitalOcean</strong> — Extremely easy to set up. "Took 2 mins" per community</li>
        <li><strong>Railway</strong> — Good for developers, easy deployment</li>
    </ul>

    <div class="callout callout-success">
        <div class="callout-title">💰 Cost Reality Check</div>
        <p>Renting cloud servers is cheaper for experimenting. Buying your own Mac Mini is cheaper once you're running AI employees full-time.</p>
    </div>
</section>

<section id="channels">
    <h2>Communication Channels — How You'll Talk to Your AI Employees</h2>
    
    <p>OpenClaw connects to your messaging apps so you can chat with your AI employee the same way you'd text a human team member.</p>

    <table>
        <thead>
            <tr>
                <th>Channel</th>
                <th>Best For</th>
                <th>Setup</th>
                <th>Key Notes</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Telegram</strong></td>
                <td>Most popular choice</td>
                <td>Medium</td>
                <td>Create via @BotFather. Can create multiple bots easily</td>
            </tr>
            <tr>
                <td><strong>WhatsApp</strong></td>
                <td>Personal assistant feel</td>
                <td>Easy</td>
                <td>QR code pairing. Feels like texting a human</td>
            </tr>
            <tr>
                <td><strong>Slack</strong></td>
                <td>Business/team environments</td>
                <td>Medium</td>
                <td>Perfect if your team already uses Slack</td>
            </tr>
            <tr>
                <td><strong>Discord</strong></td>
                <td>Tech-savvy teams</td>
                <td>Medium</td>
                <td>Requires Developer Portal setup</td>
            </tr>
            <tr>
                <td><strong>iMessage</strong></td>
                <td>Apple ecosystem users</td>
                <td>Easy</td>
                <td>Only works if OpenClaw runs on a Mac</td>
            </tr>
        </tbody>
    </table>

    <h3>Which Should You Pick?</h3>
    <p><strong>For solo use:</strong> Start with <strong>Telegram</strong> or <strong>WhatsApp</strong>.</p>
    <ul>
        <li>WhatsApp feels like texting a real assistant</li>
        <li>Telegram is the community favourite — create multiple bots for free, supports group chats</li>
    </ul>

    <p><strong>For a team:</strong> <strong>Slack</strong> if you already use it. Add the bot to specific channels per department.</p>

    <h3>The Multi-Channel Power Move</h3>
    <p>You can connect the <strong>same</strong> OpenClaw instance to <strong>multiple channels simultaneously</strong>. Your AI employee can be available on:</p>
    <ul>
        <li>Telegram for your personal quick tasks</li>
        <li>Slack for your team collaboration</li>
        <li>WhatsApp for your executive assistant functions</li>
    </ul>
    <p>All running through the same brain, with the same memory and context.</p>

    <div class="callout callout-success">
        <div class="callout-title">🎯 Team "Departments" Pattern</div>
        <p>Create separate chat groups per business function, each with its own AI agent:</p>
        <ul>
            <li>Telegram group "SEO Research" with your research agent</li>
            <li>Telegram group "Content Pipeline" with your writing agent</li>
            <li>Telegram group "Sales Outreach" with your outbound agent</li>
        </ul>
    </div>
</section>

<section id="models">
    <h2>Choosing Your AI "Brain" (Language Models)</h2>

    <p>OpenClaw itself is free and open-source. But it needs an AI model (like Claude, GPT, etc.) as its "brain." You choose which brain to give each employee.</p>

    <h3>The Three Strategies</h3>

    <h4>Strategy 1: Claude Max Subscription — Simplest to Start</h4>
    <ul>
        <li><strong>Cost:</strong> $100-200/month</li>
        <li><strong>Setup:</strong> Run <code>claude setup-token</code> and paste into OpenClaw</li>
        <li><strong>Pros:</strong> Simple. No per-message billing. Predictable cost.</li>
        <li><strong>Cons:</strong> You WILL hit rate limits with heavy use</li>
        <li><strong>Best for:</strong> Getting started, light-to-moderate usage</li>
    </ul>

    <h4>Strategy 2: API Keys — Most Flexible, Pay-Per-Use</h4>
    <ul>
        <li><strong>Cost:</strong> $50-$3,000+/month depending on usage</li>
        <li><strong>Where:</strong> console.anthropic.com (Claude), platform.openai.com (GPT)</li>
        <li><strong>Pros:</strong> Much higher rate limits. Can switch between models.</li>
        <li><strong>Cons:</strong> Costs can balloon quickly</li>
        <li><strong>Best for:</strong> Serious business use, heavy automation</li>
    </ul>

    <h4>Strategy 3: Local Models via Ollama — Free After Hardware</h4>
    <ul>
        <li><strong>Cost:</strong> $0 per query, forever</li>
        <li><strong>How:</strong> Install Ollama and download AI models that run on your machine</li>
        <li><strong>Pros:</strong> Completely free. Maximum privacy. No rate limits ever.</li>
        <li><strong>Cons:</strong> Less capable than Claude/GPT for complex tasks</li>
        <li><strong>Best for:</strong> Routine tasks, heartbeats, cost-conscious operations</li>
    </ul>

    <h3>The Smart Hybrid Approach (What Power Users Do)</h3>
    <p>Use a <strong>tiered system</strong> where different tasks use different brains:</p>

    <table>
        <thead>
            <tr>
                <th>Tier</th>
                <th>Model</th>
                <th>Cost</th>
                <th>Use For</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Tier 1</strong></td>
                <td>Local (Ollama)</td>
                <td>$0/query</td>
                <td>Heartbeats, simple lookups, memory search</td>
            </tr>
            <tr>
                <td><strong>Tier 2</strong></td>
                <td>Claude Haiku / GPT-4o-mini</td>
                <td>Fractions of a cent</td>
                <td>Email drafting, summaries, basic research</td>
            </tr>
            <tr>
                <td><strong>Tier 3</strong></td>
                <td>Claude Sonnet / GPT-4o</td>
                <td>Few cents</td>
                <td>Complex analysis, strategy, code writing</td>
            </tr>
            <tr>
                <td><strong>Tier 4</strong></td>
                <td>Claude Opus</td>
                <td>Most expensive</td>
                <td>Critical decisions, high-stakes content</td>
            </tr>
        </tbody>
    </table>

    <div class="callout callout-danger">
        <div class="callout-title">⚠️ The #1 Cost Trap: Heartbeats</div>
        <p>A heartbeat is like an alarm clock for your AI. Every 30 minutes, it "wakes up" and checks for new tasks.</p>
        <p><strong>The trap:</strong> If your heartbeat uses Claude Opus, you're paying premium prices for the AI to check "anything new? nope." every 30 minutes, all day, all night. That's $50-150+/month spent on... checking for nothing.</p>
        <p><strong>The fix:</strong> Run heartbeats on a free local model. Only escalate to Claude when it actually finds something important.</p>
    </div>

    <h3>Model Comparison at a Glance</h3>
    <table>
        <thead>
            <tr>
                <th>Model</th>
                <th>Where</th>
                <th>Cost</th>
                <th>Best For</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Qwen 2.5 (3B)</td>
                <td>Local via Ollama</td>
                <td>Free</td>
                <td>Heartbeats, monitoring, memory</td>
            </tr>
            <tr>
                <td>Qwen 2.5 (14B)</td>
                <td>Local via Ollama</td>
                <td>Free</td>
                <td>More capable local tasks</td>
            </tr>
            <tr>
                <td>GLM-4.7-Flash (9B)</td>
                <td>Local via Ollama</td>
                <td>Free</td>
                <td>Good at using tools, 128K context</td>
            </tr>
            <tr>
                <td>Claude Haiku</td>
                <td>Cloud API</td>
                <td>Very cheap</td>
                <td>Quick tasks, drafting</td>
            </tr>
            <tr>
                <td>Claude Sonnet 4.5</td>
                <td>Cloud API</td>
                <td>Moderate</td>
                <td>Most business tasks, content</td>
            </tr>
            <tr>
                <td>Claude Opus</td>
                <td>Cloud API</td>
                <td>Expensive</td>
                <td>Complex strategy, critical decisions</td>
            </tr>
        </tbody>
    </table>
</section>

<!-- Content continues in next part -->
`;

// Inject content into the page
document.addEventListener('DOMContentLoaded', () => {
    const contentContainer = document.getElementById('content-sections');
    if (contentContainer) {
        contentContainer.innerHTML = content;
    }
});
