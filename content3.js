// OpenClaw Wiki Content - Part 3 (Final sections)
const contentPart3 = `
<section id="skills">
    <h2>Skills & MCP Servers — Giving Your Employees Tools</h2>

    <h3>What Are Skills?</h3>
    <p>Skills are pre-built abilities you install for your AI employees. Like hiring a human who "knows Excel" vs one who doesn't — skills determine what your AI employee can actually <em>do</em>.</p>

    <p><strong>Examples of skills:</strong></p>
    <ul>
        <li><strong>Browser skill</strong> — Navigate websites, fill out forms, scrape data, take screenshots</li>
        <li><strong>File system skill</strong> — Read, create, edit, and organise files</li>
        <li><strong>Email skill</strong> — Send, read, and manage emails</li>
        <li><strong>Calendar skill</strong> — Create events, check availability, send invites</li>
        <li><strong>Page Cloner QA</strong> — Compare website designs for visual quality assurance</li>
        <li><strong>Reddit Reader</strong> — Monitor and scrape Reddit for research</li>
        <li><strong>Agent Swarm Workflow</strong> — Coordinate multiple agents on complex tasks</li>
    </ul>

    <p>Browse community-built skills at: <a href="https://github.com/VoltAgent/awesome-openclaw-skills" target="_blank">github.com/VoltAgent/awesome-openclaw-skills</a></p>

    <h3>What Are MCP Servers? (In Plain English)</h3>
    <p>MCP stands for "Model Context Protocol." In plain English, MCP servers are <strong>plugins that connect your AI employee to external tools and services.</strong> Think of them as apps on a phone — each one gives the AI a new capability.</p>

    <p><strong>For example:</strong></p>
    <ul>
        <li>An MCP server for your CRM lets the AI look up and update customer records</li>
        <li>An MCP server for Google Sheets lets the AI read and write spreadsheets</li>
        <li>An MCP server for Fireflies.ai lets the AI access meeting transcripts</li>
    </ul>

    <div class="callout callout-success">
        <div class="callout-title">🤯 Mind-Blowing Feature</div>
        <p>You can ask OpenClaw to <strong>build its own MCP servers.</strong></p>
        <blockquote>"Clawdbot accomplished writing an entire private MCP server for an API I use frequently... scraped the docs, and created custom skills."</blockquote>
        <p>Tell your AI employee to read the documentation for a tool you use, and it will build its own integration. No coding required from you.</p>
    </div>

    <h3>How Many Skills/MCP Servers Should You Run?</h3>
    <p>Be selective. Each running MCP server uses about <strong>200MB of RAM.</strong> If you have 10 running, that's 2GB of RAM just for plugins.</p>

    <p><strong>Recommendation:</strong></p>
    <ul>
        <li>Enable 3-5 core skills that you use constantly (browser, file system, email)</li>
        <li>Enable additional skills only when needed for specific tasks</li>
        <li>Configure different sessions with different skills active — your research agent gets browser + scraping skills, your email agent gets email + calendar skills</li>
    </ul>

    <h3>Creating Custom Skills</h3>
    <p>You have two options:</p>
    <ol>
        <li><strong>Ask OpenClaw to create them:</strong> Simply tell it "I need you to be able to interact with [tool/service]. Here's their API documentation: [link]." OpenClaw can read the docs and build its own integration skill.</li>
        <li><strong>Install community skills:</strong> Browse the awesome-openclaw-skills repository and install pre-built skills that others have created and tested.</li>
    </ol>
</section>

<section id="cost">
    <h2>Cost Optimization — The Token Efficiency Playbook</h2>

    <p>This section alone could save you hundreds or thousands of dollars per month.</p>

    <h3>Understanding the Cost Problem</h3>
    <p>AI models charge by "tokens" — roughly, chunks of text (a token is about 3/4 of a word). <strong>Every single interaction costs tokens:</strong></p>
    <ul>
        <li>Every message you send</li>
        <li>Every response the AI generates</li>
        <li>Every document or email the AI reads</li>
        <li>Every webpage the AI browses</li>
        <li>The entire conversation history that the AI re-reads with each new message</li>
    </ul>

    <p>An always-on AI employee that checks in every 30 minutes, reads emails, browses the web, and maintains long conversation history can burn through $100-3,000+/month in API costs alone.</p>

    <h3>The Tiered Model Architecture (Biggest Single Cost Saver)</h3>
    <p>Configure your agents with <strong>fallback models</strong> in priority order:</p>

    <pre><code>1st choice: Local Ollama model (Qwen 2.5) — $0 per query
2nd choice: Claude Haiku — very cheap
3rd choice: Claude Sonnet — moderate cost
4th choice: Claude Opus — expensive, only when needed</code></pre>

    <p>OpenClaw tries the first model. If it fails or can't handle the task, it falls to the next one. Simple tasks stay cheap. Complex tasks get the premium brain. Automatic.</p>

    <h3>The Complete Cost-Saving Playbook</h3>

    <h4>1. Run heartbeats on local models <span class="badge badge-tip">Biggest Saver</span></h4>
    <p>Instead of Claude checking "anything new?" every 30 minutes ($$$), your free local model does it.</p>
    <p><strong>Estimated savings:</strong> $50-150/month</p>

    <h4>2. Use session resets</h4>
    <p>Long conversations cost exponentially more. Every new message requires the AI to re-read the ENTIRE previous conversation. Configure automatic resets:</p>
    <ul>
        <li>Daily reset at a quiet hour (e.g., 3 AM)</li>
        <li>Reset after 2 hours of inactivity</li>
        <li>Reset after completing a major task</li>
    </ul>
    <p><strong>Estimated savings:</strong> 20-40% of token costs</p>

    <h4>3. Use cron jobs instead of heartbeats for predictable tasks</h4>
    <p>If you need emails checked at 9 AM and 5 PM only, schedule those exact times instead of checking every 30 minutes.</p>
    <p><strong>Estimated savings:</strong> Up to 90% of monitoring costs</p>

    <h4>4. Pull data into files instead of querying through the AI</h4>
    <p>Instead of having the AI scan your inbox through its API connection (expensive), have a simple script pull new emails into a text file. The AI reads the compact file instead.</p>
    <div class="callout callout-info">
        <div class="callout-title">💡 Community Approach</div>
        <blockquote>"What I'm doing is running a cron to pull latest emails into a context file for it to review so it's not baked into the LLM heartbeat"</blockquote>
    </div>
    <p><strong>Estimated savings:</strong> Significant for email/data-heavy workflows</p>

    <h4>5. Spawn fresh sub-agents for each task</h4>
    <p>Instead of one massive, ever-growing conversation, have your main agent create fresh sub-conversations for each task. Each starts with a clean, cheap context.</p>
    <p><strong>Estimated savings:</strong> 30-50% on complex multi-task workflows</p>

    <h4>6. Use Venice.ai as a router</h4>
    <p>Let Venice automatically route to the cheapest model that can handle each task, and manage rate limits across providers.</p>

    <h3>Realistic Monthly Cost Estimates</h3>
    <table>
        <thead>
            <tr>
                <th>Setup Level</th>
                <th>Description</th>
                <th>Estimated Monthly Cost</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Free tier</strong></td>
                <td>Local models only via Ollama on Mac Mini</td>
                <td>$0 (hardware cost only)</td>
            </tr>
            <tr>
                <td><strong>Budget</strong></td>
                <td>Claude Max subscription + local heartbeats</td>
                <td>$100-200</td>
            </tr>
            <tr>
                <td><strong>Moderate</strong></td>
                <td>Mixed API usage (mostly Haiku, some Sonnet)</td>
                <td>$50-300</td>
            </tr>
            <tr>
                <td><strong>Professional</strong></td>
                <td>Multiple Sonnet agents, regular use</td>
                <td>$300-1,000</td>
            </tr>
            <tr>
                <td><strong>Power user</strong></td>
                <td>Multiple Opus agents, heavy automation</td>
                <td>$1,000-5,000</td>
            </tr>
        </tbody>
    </table>

    <p>The sweet spot for most small business owners is the <strong>Budget to Moderate</strong> range: a Claude Max subscription for the AI brain, with local models handling routine tasks.</p>
</section>

<section id="alternatives">
    <h2>OpenClaw vs Alternatives</h2>

    <h3>OpenClaw vs Claude Cowork</h3>
    <p>Claude Cowork is Anthropic's official "always-on" assistant feature.</p>

    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>OpenClaw</th>
                <th>Claude Cowork</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Talk via Telegram/WhatsApp/Slack</td>
                <td>✅ Yes</td>
                <td>❌ No</td>
            </tr>
            <tr>
                <td>Runs on your own hardware</td>
                <td>✅ Yes</td>
                <td>❌ No (cloud only)</td>
            </tr>
            <tr>
                <td>Custom skills & MCP servers</td>
                <td>✅ Extensive</td>
                <td>⚠️ Limited</td>
            </tr>
            <tr>
                <td>Persistent 24/7 employee</td>
                <td>✅ Yes</td>
                <td>⚠️ Partially</td>
            </tr>
            <tr>
                <td>Local AI models (free)</td>
                <td>✅ Yes</td>
                <td>❌ No</td>
            </tr>
            <tr>
                <td>Setup difficulty</td>
                <td>⚠️ Medium</td>
                <td>✅ Easy</td>
            </tr>
        </tbody>
    </table>

    <p><strong>Choose OpenClaw if:</strong> You want a full AI employee accessible via messaging apps, running 24/7 on your own hardware, with deep customisation.</p>
    <p><strong>Choose Claude Cowork if:</strong> You primarily need a coding assistant with safer built-in permissions, and don't need messaging app integration.</p>

    <h3>OpenClaw vs N8N / Make / Zapier</h3>
    <p>These are workflow automation tools — "if this happens, then do that" — not AI employees.</p>

    <p><strong>They're complementary, not competing:</strong></p>
    <ul>
        <li>N8N/Make/Zapier are great at connecting apps and triggering automated workflows</li>
        <li>OpenClaw adds the "thinking" and "decision-making" layer</li>
        <li><strong>Best combination:</strong> OpenClaw agents trigger N8N workflows via webhooks. The AI decides <em>what</em> to do, N8N handles the <em>execution plumbing</em>.</li>
    </ul>
</section>

<section id="security">
    <h2>Security Best Practices</h2>

    <p>An AI employee with access to your email, files, and web browser is powerful — and potentially dangerous if not properly secured.</p>

    <h3>The Non-Negotiable Rules</h3>

    <h4>1. Run on a dedicated machine <span class="badge badge-important">Critical</span></h4>
    <p>Not your personal laptop. Not the computer with your bank logins. A $500-800 Mac Mini is cheap insurance.</p>

    <h4>2. Create fresh, separate accounts</h4>
    <p>New Apple ID. New Gmail address. New accounts for everything. Don't give it YOUR personal logins.</p>

    <h4>3. Start with read-only access and expand gradually</h4>
    <p>Give the AI permission to READ your email but not SEND. READ your calendar but not CREATE events. Once you've verified it behaves correctly over a few days, expand permissions incrementally.</p>

    <h4>4. Enable explicit consent mode</h4>
    <p>In your OpenClaw configuration, set <code>exec.ask: "on"</code> — this means the AI must ask your permission before running commands on your computer.</p>

    <h4>5. Never put API keys or backups in public repositories</h4>
    <div class="callout callout-danger">
        <div class="callout-title">⚠️ Warning from Community</div>
        <blockquote>"I have a backup script that zips to icloud, I would not put this in a repo, very danger."</blockquote>
        <p>Your backups may contain API keys, conversation history, and personal data.</p>
    </div>

    <h4>6. Be cautious with third-party skills</h4>
    <p>Review skills before installing. Don't enable auto-update from unknown sources.</p>

    <h4>7. Use Docker sandbox mode for maximum isolation</h4>
    <p>Run OpenClaw inside a Docker container — this limits what it can access on your computer. Set <code>sandbox.mode: "all"</code> in your config.</p>

    <h4>8. Protect your Control UI with Tailscale</h4>
    <p>Don't expose OpenClaw's web interface to the public internet. Use Tailscale so only your devices can access the management interface.</p>

    <h3>The Email Attack Vector (The Scariest Real Risk)</h3>
    <p>Someone sends you a specially crafted email with embedded instructions. When your AI employee reads the email, it could be tricked into following those instructions.</p>

    <p><strong>Mitigations:</strong></p>
    <ul>
        <li>Don't give the AI direct email API access — have a cron job pull emails into a text file</li>
        <li>Use explicit consent mode so the AI asks before taking any action</li>
        <li>Start with read-only email access</li>
        <li>Be especially cautious about automated email replies</li>
    </ul>

    <h3>What the Community Actually Does</h3>
    <p><strong>Realistic middle ground:</strong> Dedicated Mac Mini, separate email account, read-only access initially, consent mode for file modifications and sending messages.</p>
    <p>Start cautious. You can always open up access later. You can't un-send an email or un-delete a file.</p>
</section>

<section id="memory">
    <h2>The Local Memory System (Zero-Cost Intelligence)</h2>

    <h3>Why This Matters</h3>
    <p>By default, every time your AI employee "thinks" or recalls information, it costs API tokens. But you can set up a <strong>local memory system</strong> using Ollama that gives your AI a searchable long-term memory — completely free, running on your own hardware.</p>

    <h3>How It Works (In Simple Terms)</h3>
    <ol>
        <li>When your AI has a conversation or learns something new, that information gets saved as a file on your computer</li>
        <li>A local AI model (running free on your Mac Mini via Ollama) processes these files and creates searchable "embeddings" — like an index in a book, but for meaning rather than just keywords</li>
        <li>When your AI employee needs to recall past information, it searches this local index — instantly, for free</li>
    </ol>

    <div class="callout callout-info">
        <div class="callout-title">💡 Community Implementation</div>
        <blockquote>"Every 30 mins on a cron it goes through the JSONL of my conversations, sends it to qwen, then embeds it into vector DB for daily summaries."</blockquote>
        <blockquote>"Agent Zero-inspired memory architecture using 100% local resources. Background processor extracts typed memories from sessions via Qwen, hybrid vector+BM25 search via Ollama embeddings — zero API cost."</blockquote>
    </div>

    <h3>What Your AI Employee "Remembers"</h3>
    <p>With this system, your AI builds a growing knowledge base of:</p>
    <ul>
        <li>Past decisions and the reasoning behind them</li>
        <li>Your preferences and working style</li>
        <li>Project history, milestones, and context</li>
        <li>Customer information and interaction history</li>
        <li>What worked and what didn't in previous tasks</li>
        <li>Your business processes and SOPs</li>
    </ul>

    <p>All stored locally on your Mac Mini. All searchable. All at zero ongoing cost. And because it's local, it's completely private — nothing goes to the cloud.</p>
</section>

<section id="ollama">
    <h2>Setting Up Ollama (Local AI Models)</h2>

    <h3>Step 1: Install Ollama</h3>
    <p><strong>On Mac:</strong></p>
    <pre><code>brew install ollama</code></pre>
    <p>Or visit <a href="https://ollama.com" target="_blank">ollama.com</a> and download the Mac installer.</p>

    <p><strong>On Linux/VPS:</strong></p>
    <pre><code>curl -fsSL https://ollama.com/install.sh | sh</code></pre>

    <h3>Step 2: Pull Your First Model</h3>
    <p><strong>For heartbeats and simple tasks (runs on any Mac):</strong></p>
    <pre><code>ollama pull qwen2.5:3b</code></pre>
    <p><em>Why Qwen 2.5 3B: It's small enough to run on any Mac but smart enough for routine monitoring, memory processing, and simple tasks. It costs nothing, forever.</em></p>

    <p><strong>For more capable local tasks (needs 64GB RAM Mac):</strong></p>
    <pre><code>ollama pull qwen2.5-coder:32b</code></pre>

    <p><strong>For good tool-calling ability (recommended for OpenClaw):</strong></p>
    <pre><code>ollama pull glm-4.7-flash</code></pre>
    <p><em>Why GLM-4.7-Flash: 9 billion parameter model with excellent tool-calling ability and a 128K context window.</em></p>

    <h3>Step 3: Connect Ollama to OpenClaw</h3>
    <pre><code>export OLLAMA_API_KEY="ollama-local"</code></pre>

    <p>To make this permanent (so it works after restart):</p>
    <pre><code>echo 'export OLLAMA_API_KEY="ollama-local"' >> ~/.zshrc</code></pre>

    <h3>Step 4: Verify the Connection</h3>
    <pre><code>ollama list                    # Shows your downloaded models
openclaw models list           # Shows what OpenClaw can see</code></pre>

    <p>Both should show the same models.</p>

    <h3>Step 5: Configure as Heartbeat/Fallback Model</h3>
    <p>In your <code>openclaw.json</code>, set your model priority so the local model handles cheap tasks and Claude handles the heavy lifting:</p>
    <ul>
        <li>Heartbeats and routine checks: local model (free)</li>
        <li>Email drafting and basic tasks: Claude Haiku (cheap)</li>
        <li>Complex reasoning and important work: Claude Sonnet/Opus (premium)</li>
    </ul>
</section>
`;

// Append to existing content
document.addEventListener('DOMContentLoaded', () => {
    const contentContainer = document.getElementById('content-sections');
    if (contentContainer) {
        contentContainer.innerHTML += contentPart3;
    }
});
