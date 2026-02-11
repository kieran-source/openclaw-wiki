// OpenClaw Wiki Content - Part 2
const contentPart2 = `
<section id="installation">
    <h2>Step-by-Step Installation Guide</h2>

    <h3>What You'll Need Before Starting</h3>
    <ul>
        <li>A computer that will stay on — Mac Mini, laptop, or VPS</li>
        <li>A Claude API key OR Claude Max subscription</li>
        <li>Node.js version 22 or newer</li>
        <li>A Telegram account (easiest first channel)</li>
        <li>About 20-30 minutes of time</li>
    </ul>

    <h3>Step 1: Install Node.js</h3>
    <p>Node.js is the engine that runs OpenClaw.</p>

    <p><strong>On Mac:</strong></p>
    <pre><code>curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.0/install.sh | bash
# Close and reopen Terminal, then:
nvm install 22
node --version  # Should show v22.x.x</code></pre>

    <p><strong>On Windows:</strong></p>
    <ol>
        <li>Open PowerShell as Administrator</li>
        <li>Run: <code>wsl --install</code></li>
        <li>Restart your computer</li>
        <li>Open the Ubuntu app</li>
        <li>Run the same Mac commands above</li>
    </ol>

    <h3>Step 2: Install OpenClaw</h3>
    <p><strong>Option A: One-line installer (recommended):</strong></p>
    <pre><code>curl -fsSL https://openclaw.ai/install.sh | bash</code></pre>

    <p><strong>Option B: Manual install via npm:</strong></p>
    <pre><code>npm install -g openclaw@latest
openclaw onboard --install-daemon</code></pre>

    <div class="callout callout-info">
        <div class="callout-title">ℹ️ What's a Daemon?</div>
        <p>A daemon is a program that runs silently in the background, like a butler waiting for instructions. The <code>--install-daemon</code> flag makes OpenClaw start automatically when your computer boots up.</p>
    </div>

    <h3>Step 3: Run the Setup Wizard</h3>
    <pre><code>openclaw onboard</code></pre>

    <p>This launches a friendly wizard that will ask you to:</p>
    <ol>
        <li><strong>Choose your AI model provider</strong> — Pick "Anthropic Claude" and paste your API key</li>
        <li><strong>Connect a messaging channel</strong> — Choose Telegram (instructions below)</li>
        <li><strong>Set up the workspace</strong> — Default location is fine</li>
        <li><strong>Install default skills</strong> — Accept the defaults</li>
    </ol>

    <h3>Step 4: Set Up Telegram</h3>
    <ol>
        <li>Open Telegram and search for <strong>@BotFather</strong> (blue verified checkmark)</li>
        <li>Send it: <code>/newbot</code></li>
        <li>Give it a name like "My Business Assistant"</li>
        <li>Give it a username like <code>mybiz_assistant_bot</code> (must end in "bot")</li>
        <li>BotFather gives you a <strong>token</strong> — copy this long string</li>
        <li>Paste the token when the OpenClaw wizard asks for it</li>
        <li>Send any message to your new bot in Telegram (like "hello")</li>
        <li>In your terminal, you'll see a pairing code. Run:</li>
    </ol>
    <pre><code>openclaw pairing approve telegram &lt;CODE&gt;</code></pre>

    <div class="callout callout-success">
        <div class="callout-title">✅ Test It!</div>
        <p>You should now be able to text your AI employee in Telegram! Try: "What can you do?" or "Summarise the latest tech news."</p>
    </div>

    <h3>Step 5: Verify Everything Works</h3>
    <pre><code>openclaw doctor</code></pre>

    <p>This automatically checks:</p>
    <ul>
        <li>Is your AI connection working?</li>
        <li>Is your messaging channel paired?</li>
        <li>Is the gateway running?</li>
        <li>Are there any configuration issues?</li>
    </ul>

    <p>To see what's happening in real-time:</p>
    <pre><code>openclaw logs --follow</code></pre>

    <h3>Step 6: Set Up Automatic Backups (DO THIS NOW)</h3>
    <div class="callout callout-danger">
        <div class="callout-title">⚠️ Critical: Don't Skip Backups</div>
        <p>Your AI employee builds up memory, conversation history, custom skills, and configuration over time. Losing this is like losing months of an employee's institutional knowledge.</p>
    </div>

    <p>Tell your AI employee to set up its own backups by sending this via Telegram:</p>
    <blockquote>"Please set up a cron job to backup your home directory ~/.openclaw into a zip file every night at 2 AM. Save backups to ~/Documents/openclaw-backups. Keep the last 14 days of backups and automatically delete anything older."</blockquote>

    <p>For extra safety, sync backups to cloud storage (iCloud, Dropbox, Google Drive).</p>

    <h3>Step 7: Set Up Remote Access (Mac Mini at Home)</h3>
    <p>Use <strong>Tailscale</strong> for secure remote access:</p>
    <ol>
        <li>Go to tailscale.com and create a free account</li>
        <li>Download Tailscale on your Mac Mini and install it</li>
        <li>Download Tailscale on your phone/laptop</li>
        <li>Sign in with the same account on both devices</li>
    </ol>

    <p>That's it! Your devices are now connected through a private, encrypted tunnel. You can SSH into your Mac Mini from anywhere in the world, securely.</p>

    <div class="callout callout-info">
        <div class="callout-title">🔒 Why Tailscale?</div>
        <p>It's free for personal use, incredibly easy to set up (no router configuration needed), and creates a private network only your devices can access. It's the standard community recommendation.</p>
    </div>
</section>

<section id="agents">
    <h2>Setting Up Your AI "Employees" (Agent Profiles)</h2>

    <p>Instead of one generic assistant, you create <strong>specialised agents</strong> — each with their own personality, skills, knowledge, and area of responsibility.</p>

    <h3>How Agent Profiles Work</h3>
    <p>Each agent gets its own:</p>
    <ul>
        <li><strong>Name and persona</strong> — "Sarah the SEO Analyst" or "Chris the Content Writer"</li>
        <li><strong>System instructions</strong> — What they know, how they behave, their responsibilities</li>
        <li><strong>Skills</strong> — Which tools they can use (browser, email, file system, APIs)</li>
        <li><strong>Workspace</strong> — Their own private folder of files and memory</li>
        <li><strong>Channel binding</strong> — Which chat conversations they respond in</li>
        <li><strong>Model assignment</strong> — Which AI brain they use</li>
    </ul>

    <h3>Example: Building a 3-Employee AI Team</h3>

    <h4>Employee 1: "Alex" — Research & Analytics Agent</h4>
    <ul>
        <li><strong>Role:</strong> Market research, competitor monitoring, SEO analysis, weekly reports</li>
        <li><strong>Connected to:</strong> Web browser, Google Search, analytics tools, file system</li>
        <li><strong>Model:</strong> Claude Sonnet (needs solid reasoning)</li>
        <li><strong>Channel:</strong> Dedicated Telegram group "Research Team"</li>
    </ul>

    <p><strong>How to set up:</strong> Send this to your main OpenClaw bot:</p>
    <blockquote>"Create a new agent profile called Alex. Alex is a research and analytics specialist. Their job is to monitor our market, track competitors, research trends, and produce weekly analysis reports. They should be thorough, data-driven, and proactive about surfacing important insights."</blockquote>

    <h4>Employee 2: "Maya" — Content Writer Agent</h4>
    <ul>
        <li><strong>Role:</strong> Blog posts, social media content, email newsletters, landing page copy</li>
        <li><strong>Connected to:</strong> File system, web browser, Alex's keyword outputs</li>
        <li><strong>Model:</strong> Claude Sonnet for final content, Haiku for drafts</li>
        <li><strong>Channel:</strong> Dedicated Telegram group "Content Team"</li>
    </ul>

    <h4>Employee 3: "Jordan" — Operations & Email Agent</h4>
    <ul>
        <li><strong>Role:</strong> Email drafting, inbox management, calendar, daily briefings</li>
        <li><strong>Connected to:</strong> Email (read-only at first), calendar, file system</li>
        <li><strong>Model:</strong> Claude Haiku for routine tasks, escalates to Sonnet for complex responses</li>
        <li><strong>Channel:</strong> WhatsApp (feels like texting a personal assistant)</li>
    </ul>

    <h3>The Agent Chain — Where Real Magic Happens</h3>
    <p>The most powerful setup is agents that <strong>pass work to each other automatically</strong>.</p>

    <div class="callout callout-success">
        <div class="callout-title">💡 Community Example</div>
        <blockquote>"My content writer gets keywords from my SEO analytics agent... who pulls revenue trends from my reporting agent. SEO girl finishes her keyword research and posts it which fires a webhook to the content girl to write it."</blockquote>
        <p>Like an assembly line, but for knowledge work.</p>
    </div>
</section>

<section id="use-cases">
    <h2>High-ROI Use Cases — What Actually Works</h2>

    <p>Based on dozens of real community reports, here are the use cases that deliver the highest return on investment.</p>

    <h3>Tier 1: Highest ROI — Start Here</h3>

    <h4>1. Outbound Sales & Lead Generation</h4>
    <p><strong>What it does:</strong> Pulls leads from databases, researches each prospect's company, writes personalised outreach scripts, manages follow-up sequences.</p>
    <div class="callout callout-success">
        <div class="callout-title">💬 Community Proof</div>
        <blockquote>"Got clawdbot to code me an outbound AI agent flow for cold calling shopify CEOs... she pulls leads from apollo, researches the company and customizes each outbound script... pretty slick"</blockquote>
    </div>
    <p><strong>Potential savings:</strong> Replaces or augments a $3,000-5,000/month Sales Development Representative.</p>

    <h4>2. Email Management & Response Drafting</h4>
    <p><strong>What it does:</strong> Scans incoming emails on a schedule, drafts responses in your voice, flags urgent items, handles routine customer inquiries autonomously.</p>
    <p><strong>Potential savings:</strong> 1-2 hours/day of inbox management time back.</p>

    <h4>3. Content Creation Pipeline</h4>
    <p><strong>What it does:</strong> Keyword research, content briefs, article drafting, editing, publishing. End-to-end content production.</p>
    <div class="callout callout-success">
        <div class="callout-title">💬 Community Proof</div>
        <blockquote>"100k content pages with content alone."</blockquote>
        <blockquote>"Hire someone to crank these out for a couple months, unsub and you have a few hundred YT vids aging on your top keywords."</blockquote>
    </div>
    <p><strong>Potential savings:</strong> Replaces a $2,000-4,000/month content writer for routine production work.</p>

    <h4>4. Rapid MVP & Website Building</h4>
    <p><strong>What it does:</strong> Describe a product idea via chat, get a working website or application.</p>
    <div class="callout callout-success">
        <div class="callout-title">💬 Community Proof</div>
        <blockquote>"Spun up new online venture in 10 minutes"</blockquote>
        <blockquote>"Fully baked MVP, built and launched in an hour"</blockquote>
    </div>
    <p><strong>Potential savings:</strong> Weeks of development time or thousands in freelancer costs.</p>

    <h3>Tier 2: High ROI — Set Up Next</h3>

    <h4>5. Social Media Monitoring & Content</h4>
    <p>Monitors your timelines, summarises trends, tracks competitors, drafts posts, learns from successful content in your niche.</p>

    <h4>6. SEO Analysis & Optimisation</h4>
    <p>Pulls data from Google Search Console, identifies underperforming pages, generates specific recommendations, creates content briefs for target keywords.</p>

    <h4>7. Calendar & Scheduling Intelligence</h4>
    <p>Creates personalised weekly briefings, manages scheduling conflicts, integrates with health data to factor in your energy levels.</p>

    <h3>Tier 3: Creative & Experimental</h3>

    <h4>8. Ad Creative Generation & Testing</h4>
    <p>Generate ad copy variations, create image prompts, A/B test concepts before spending ad budget.</p>

    <h4>9. Automated Code Testing & QA</h4>
    <div class="callout callout-info">
        <div class="callout-title">💡 Advanced Pattern</div>
        <blockquote>"One guy has his ClawdBot control a Claude instance and it runs through his app testing things and then instructs Claude to fix the changes"</blockquote>
        <p>Basically, an AI QA engineer.</p>
    </div>

    <h4>10. Personal Knowledge Management</h4>
    <blockquote>"You can just forward it stuff in telegram or slack and tell it to put it in the vault"</blockquote>
    <p>Everything you come across gets organised automatically into your Obsidian knowledge base.</p>

    <h4>11. Voice-Activated Office Assistant</h4>
    <blockquote>"A python script that listens to my mac's mic and triggers clawdbot whenever I say 'jarvis'"</blockquote>
    <p>Hands-free AI access.</p>
</section>

<section id="scaling">
    <h2>One Computer vs Many — When to Scale</h2>

    <h3>When One Computer Is Enough (Most People)</h3>
    <ul>
        <li>You're running 1-5 agents with moderate workloads</li>
        <li>Your agents aren't all doing heavy computing tasks simultaneously</li>
        <li>You have a Mac Mini M4 Pro with 64GB RAM</li>
        <li>Your total monthly AI API usage is under $500</li>
    </ul>

    <p>For most small business operations, <strong>one well-configured Mac Mini handles everything.</strong> Don't over-engineer this.</p>

    <h3>When You Need Multiple Computers</h3>
    <ul>
        <li>You're running many agents that all need to do heavy tasks simultaneously</li>
        <li><strong>Security isolation:</strong> Sensitive operations on a separate machine</li>
        <li><strong>Reliability:</strong> If one machine goes down, the others keep working</li>
        <li><strong>Geographic distribution:</strong> Bots in different regions for latency/compliance</li>
    </ul>

    <h3>The Practical Scaling Path</h3>
    <ol>
        <li><strong>Start with one machine</strong> running all your agents</li>
        <li><strong>If you hit performance limits,</strong> add a second machine for your heaviest-workload agents</li>
        <li><strong>If you need isolation,</strong> separate by trust level — public-facing agents on one machine, sensitive operations on another</li>
        <li><strong>Multiple VPS instances</strong> (e.g., 3 Hetzner servers at $10/month each) can be cheaper and more flexible than one powerful machine</li>
    </ol>

    <h3>The Security Argument for Separation</h3>
    <div class="callout callout-danger">
        <div class="callout-title">🔒 Community's #1 Security Recommendation</div>
        <p><strong>Run OpenClaw on its own dedicated machine, NOT your personal computer.</strong></p>
        <p>When asked about security consensus, the answer was straightforward: "Put it on its own machine."</p>
    </div>

    <p><strong>Why this matters:</strong></p>
    <ul>
        <li>OpenClaw has deep access to your computer — files, browser, potentially messages and email</li>
        <li>A specially crafted malicious email could theoretically instruct the AI to take unwanted actions</li>
        <li>The $500 cost of a Mac Mini is cheap insurance for keeping your personal machine safe</li>
    </ul>
</section>
`;

// Append to existing content
document.addEventListener('DOMContentLoaded', () => {
    const contentContainer = document.getElementById('content-sections');
    if (contentContainer) {
        contentContainer.innerHTML += contentPart2;
    }
});
