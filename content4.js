// OpenClaw Wiki Content - Part 4 (Final sections: troubleshooting, quickstart, resources, glossary)
const contentPart4 = `
<section id="troubleshooting">
    <h2>Troubleshooting Common Issues</h2>

    <p>These are the problems the community ran into most often, and their solutions:</p>

    <table>
        <thead>
            <tr>
                <th>Problem</th>
                <th>What's Happening</th>
                <th>Solution</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>"Rate limited" errors</strong></td>
                <td>Too many messages too fast</td>
                <td>Switch to API keys, set up model fallbacks, use Venice.ai, or wait for limit reset</td>
            </tr>
            <tr>
                <td><strong>AI stops responding</strong></td>
                <td>Gateway crashed or connection lost</td>
                <td>Run <code>openclaw doctor</code> then <code>openclaw gateway restart</code></td>
            </tr>
            <tr>
                <td><strong>Telegram bot not pairing</strong></td>
                <td>Pairing code wasn't approved</td>
                <td>Run <code>openclaw pairing approve telegram &lt;CODE&gt;</code></td>
            </tr>
            <tr>
                <td><strong>"XCode out of date"</strong></td>
                <td>Mac needs updated developer tools</td>
                <td>Update XCode from the App Store</td>
            </tr>
            <tr>
                <td><strong>High token costs</strong></td>
                <td>Heartbeats using expensive models</td>
                <td>Switch heartbeats to Ollama, implement session resets, use cron schedules</td>
            </tr>
            <tr>
                <td><strong>AI taking dangerous actions</strong></td>
                <td>Insufficient guardrails</td>
                <td>Enable <code>exec.ask: "on"</code>, run in Docker sandbox, limit tool access</td>
            </tr>
            <tr>
                <td><strong>Can't access from outside home</strong></td>
                <td>No remote access configured</td>
                <td>Install Tailscale on both machines</td>
            </tr>
            <tr>
                <td><strong>VPS running out of memory</strong></td>
                <td>Not enough RAM</td>
                <td>Set up a 4GB swap file</td>
            </tr>
            <tr>
                <td><strong>Lost configuration/memory</strong></td>
                <td>No backups</td>
                <td>Restore from backup — then set up backups if you haven't!</td>
            </tr>
            <tr>
                <td><strong>Port 18789 conflict</strong></td>
                <td>Another program using the same port</td>
                <td>Run <code>sudo lsof -i :18789</code> to find what's using it</td>
            </tr>
            <tr>
                <td><strong>Models not showing up</strong></td>
                <td>Ollama not running or not connected</td>
                <td>Make sure Ollama is running (<code>ollama list</code>), check OLLAMA_API_KEY is set</td>
            </tr>
            <tr>
                <td><strong>Browser automation failing</strong></td>
                <td>Virtual displays don't work right</td>
                <td>Use a physical machine with a "dummy HDMI plug"</td>
            </tr>
        </tbody>
    </table>

    <h3>The Nuclear Option</h3>
    <p>If everything is broken and you can't figure out why:</p>
    <pre><code>openclaw gateway stop
openclaw doctor --fix
openclaw gateway restart</code></pre>

    <p>If that still doesn't work, check <code>openclaw logs --follow</code> for error messages, and share them in the community for help.</p>
</section>

<section id="quickstart">
    <h2>Quick-Start Recommended Path</h2>

    <p>If you're feeling overwhelmed by all this information, here's the exact path recommended based on community consensus. Follow this week by week.</p>

    <h3>Week 1: Foundation</h3>
    <ol>
        <li><strong>Get your hardware ready.</strong> If buying new: Mac Mini M4 Pro 64GB. If starting cheap: use your existing laptop (keep it plugged in, prevent sleep mode). If you prefer cloud: set up a DigitalOcean or Hetzner VPS ($5-10/month).</li>
        <li><strong>Install OpenClaw</strong> using the one-line installer</li>
        <li><strong>Connect Telegram</strong> as your first channel</li>
        <li><strong>Use Claude Max subscription</strong> to start (simplest option — $100-200/month)</li>
        <li><strong>Set up daily backups</strong> (do this before anything else)</li>
        <li><strong>Install Tailscale</strong> for remote access if using a Mac Mini at home</li>
    </ol>

    <h3>Week 2: Your First AI Employee</h3>
    <ol>
        <li><strong>Create your first agent profile</strong> — start with an email/calendar assistant (simplest, most immediate value)</li>
        <li><strong>Set up heartbeats</strong> on a 30-minute schedule so it proactively checks for new items</li>
        <li><strong>Give it read-only access</strong> to a dedicated email account (not your main personal one)</li>
        <li><strong>Observe for a few days</strong> before expanding any permissions — watch what it does, how it responds, build trust</li>
    </ol>

    <h3>Week 3: Optimise Costs</h3>
    <ol>
        <li><strong>Install Ollama</strong> and pull Qwen 2.5 3B</li>
        <li><strong>Switch heartbeats</strong> to the local model — immediate cost savings</li>
        <li><strong>Configure session resets</strong> so conversations don't grow infinitely expensive</li>
        <li><strong>Set up cron jobs</strong> for predictable tasks (email at 9 AM and 5 PM instead of checking constantly)</li>
    </ol>

    <h3>Week 4: Scale to a Team</h3>
    <ol>
        <li><strong>Create your second agent</strong> — a content writer or market researcher (whatever delivers more value for your business)</li>
        <li><strong>Set up agent chains</strong> — have agent 1 automatically pass work to agent 2</li>
        <li><strong>Create dedicated Telegram groups</strong> per "department" (Research, Content, Operations)</li>
        <li><strong>Consider switching to API keys</strong> if you're hitting subscription rate limits regularly</li>
    </ol>

    <h3>Month 2+: Advanced Operations</h3>
    <ol>
        <li><strong>Build custom MCP servers</strong> for tools specific to your business</li>
        <li><strong>Set up the local vector memory system</strong> for zero-cost long-term recall</li>
        <li><strong>Explore multi-agent orchestration</strong> for complex workflows</li>
        <li><strong>Add more communication channels</strong> (Slack for your team, WhatsApp for personal use)</li>
        <li><strong>Consider Venice.ai</strong> as an LLM router if managing multiple model providers becomes complex</li>
        <li><strong>Evaluate whether you need a second machine</strong> for security isolation or performance</li>
    </ol>
</section>

<section id="resources">
    <h2>Appendix A: Useful Links & Resources</h2>

    <h3>Official Resources</h3>
    <ul>
        <li><strong>OpenClaw Official Site:</strong> <a href="https://openclaw.ai" target="_blank">openclaw.ai</a></li>
        <li><strong>OpenClaw Documentation:</strong> <a href="https://docs.openclaw.ai" target="_blank">docs.openclaw.ai</a></li>
        <li><strong>OpenClaw GitHub:</strong> <a href="https://github.com/openclaw/openclaw" target="_blank">github.com/openclaw/openclaw</a></li>
    </ul>

    <h3>Setup Guides (External)</h3>
    <ul>
        <li><strong>PromptLayer Installation Guide:</strong> <a href="https://blog.promptlayer.com/how-to-install-openclaw-step-by-step-guide-formerly-clawdbot-moltbot/" target="_blank">blog.promptlayer.com</a></li>
        <li><strong>Complete Mac Mini Guide:</strong> <a href="https://www.marc0.dev/en/blog/openclaw-mac-mini-the-complete-guide-to-running-your-own-ai-agent-in-2026-1770057455419" target="_blank">marc0.dev</a></li>
        <li><strong>BitLaunch Multi-Platform Guide:</strong> <a href="https://bitlaunch.io/blog/install-configure-openclaw/" target="_blank">bitlaunch.io</a></li>
        <li><strong>Creator Economy Tutorial:</strong> <a href="https://creatoreconomy.so/p/full-tutorial-set-up-your-247-ai-employee-clawd-molt" target="_blank">creatoreconomy.so</a></li>
        <li><strong>Codecademy Setup Tutorial:</strong> <a href="https://www.codecademy.com/article/open-claw-tutorial-installation-to-first-chat-setup" target="_blank">codecademy.com</a></li>
        <li><strong>MacStories Review:</strong> <a href="https://www.macstories.net/stories/clawdbot-showed-me-what-the-future-of-personal-ai-assistants-looks-like/" target="_blank">macstories.net</a></li>
    </ul>

    <h3>Skills & Extensions</h3>
    <ul>
        <li><strong>Community Skills Collection:</strong> <a href="https://github.com/VoltAgent/awesome-openclaw-skills" target="_blank">github.com/VoltAgent/awesome-openclaw-skills</a></li>
        <li><strong>Agent Swarm Workflow Skill:</strong> <a href="https://github.com/Dicklesworthstone/agent_flywheel_clawdbot_skills_and_integrations" target="_blank">github.com/Dicklesworthstone</a></li>
    </ul>

    <h3>Tools Referenced</h3>
    <ul>
        <li><strong>Ollama (local AI models):</strong> <a href="https://ollama.com" target="_blank">ollama.com</a></li>
        <li><strong>Tailscale (secure remote access):</strong> <a href="https://tailscale.com" target="_blank">tailscale.com</a></li>
        <li><strong>Venice.ai (LLM router):</strong> <a href="https://venice.ai" target="_blank">venice.ai</a></li>
        <li><strong>BMAD Agent Method:</strong> <a href="https://github.com/aj-geddes/claude-code-bmad-skills" target="_blank">github.com/aj-geddes</a></li>
        <li><strong>Beads (memory management):</strong> <a href="https://github.com/steveyegge/beads" target="_blank">github.com/steveyegge/beads</a></li>
    </ul>

    <h3>Configuration Reference</h3>
    <ul>
        <li><strong>OpenClaw Configuration Guide:</strong> <a href="https://moltfounders.com/openclaw-configuration" target="_blank">moltfounders.com</a></li>
        <li><strong>Ollama Provider Docs:</strong> <a href="https://docs.openclaw.ai/providers/ollama" target="_blank">docs.openclaw.ai/providers/ollama</a></li>
    </ul>
</section>

<section id="glossary">
    <h2>Appendix B: Glossary for Non-Technical Readers</h2>

    <table>
        <thead>
            <tr>
                <th>Term</th>
                <th>What It Actually Means</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>API Key</strong></td>
                <td>A password-like code that lets one piece of software talk to another. Like a key card that lets your robot into a building. You get these from AI providers like Anthropic or OpenAI.</td>
            </tr>
            <tr>
                <td><strong>Token</strong></td>
                <td>A small chunk of text — roughly 3/4 of a word. AI models charge per token they process. More tokens = more cost. A single email might be 500 tokens.</td>
            </tr>
            <tr>
                <td><strong>RAM</strong></td>
                <td>Random Access Memory — your computer's short-term working memory. More RAM means the computer can juggle more tasks and run bigger AI models simultaneously. Not to be confused with storage (how much stuff you can save).</td>
            </tr>
            <tr>
                <td><strong>Heartbeat</strong></td>
                <td>A scheduled check-in where the AI wakes up and looks for new work. Like an employee who checks their inbox every 30 minutes.</td>
            </tr>
            <tr>
                <td><strong>Cron Job</strong></td>
                <td>A task scheduled to run automatically at specific times. Like setting an alarm — "check emails at 9 AM and 5 PM every weekday." Named after "chronos" (time).</td>
            </tr>
            <tr>
                <td><strong>SSH</strong></td>
                <td>Secure Shell — a way to remotely control another computer by typing commands. Like remote desktop, but text-based.</td>
            </tr>
            <tr>
                <td><strong>VPS</strong></td>
                <td>Virtual Private Server — a computer in the cloud that you rent monthly. It's always on, always connected to the internet. Think of it as renting a small office in a data centre.</td>
            </tr>
            <tr>
                <td><strong>Ollama</strong></td>
                <td>Free, open-source software that runs AI models directly on your own computer. No internet needed, no per-query cost. Like having the AI brain physically in your office instead of calling a hotline.</td>
            </tr>
            <tr>
                <td><strong>MCP Server</strong></td>
                <td>Model Context Protocol server — a plugin that connects your AI to an external service. Each MCP server is like installing a new app that gives the AI a new capability (access to Google Sheets, Slack, a CRM, etc.).</td>
            </tr>
            <tr>
                <td><strong>Vector Memory</strong></td>
                <td>A way to store information so AI can search by <em>meaning</em>, not just exact keywords. If you stored "the sky is blue" and searched for "colour of the atmosphere," vector memory would find it. Regular search wouldn't.</td>
            </tr>
            <tr>
                <td><strong>Webhook</strong></td>
                <td>An automatic notification sent from one system to another when something happens. Like a domino — when one falls, it pushes the next. "When the research agent finishes, automatically tell the content writer."</td>
            </tr>
            <tr>
                <td><strong>Daemon</strong></td>
                <td>A program that runs silently in the background, always ready. Like a butler standing in the hallway, waiting for instructions. OpenClaw runs as a daemon so it's always available even when you're not actively using the terminal.</td>
            </tr>
            <tr>
                <td><strong>WSL2</strong></td>
                <td>Windows Subsystem for Linux — a feature that lets Windows computers run Linux software. Needed because OpenClaw is built for Mac/Linux. Think of it as a translator layer.</td>
            </tr>
            <tr>
                <td><strong>Headless</strong></td>
                <td>Running a computer without a monitor, keyboard, or mouse attached. You control it entirely from another device over the network. Perfect for a Mac Mini tucked in a closet.</td>
            </tr>
            <tr>
                <td><strong>Context Window</strong></td>
                <td>How much text the AI can "see" and process at one time. Like a desk — a bigger desk lets you spread out more papers. Bigger context windows handle longer conversations but cost more tokens.</td>
            </tr>
            <tr>
                <td><strong>Sandbox</strong></td>
                <td>A restricted environment that limits what software can access. Like a playpen for programs — the AI can work inside but can't reach anything outside. Used for security.</td>
            </tr>
            <tr>
                <td><strong>Fallback</strong></td>
                <td>A backup option that kicks in automatically when the primary option fails. "If Claude is rate-limited, automatically switch to GPT." Keeps your AI employee working even when one provider has issues.</td>
            </tr>
            <tr>
                <td><strong>Gateway</strong></td>
                <td>The core OpenClaw service that manages connections between your AI, your messaging channels, and your tools. Think of it as the receptionist in your AI office — it routes messages to the right place.</td>
            </tr>
            <tr>
                <td><strong>Embedding</strong></td>
                <td>A mathematical representation of text that captures its meaning. Used by vector memory to find related information. You don't need to understand the math — just know it's how the AI "indexes" its memories.</td>
            </tr>
            <tr>
                <td><strong>OAuth</strong></td>
                <td>A secure way to grant an app limited access to your accounts (like email) without giving it your password. When OpenClaw accesses your Gmail, it uses OAuth so it never actually knows your password.</td>
            </tr>
        </tbody>
    </table>
</section>

<section id="quick-reference">
    <h2>Appendix C: Quick Reference Card</h2>

    <h3>Essential Commands</h3>
    <pre><code># Installation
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
ollama list</code></pre>

    <h3>Essential Configuration (openclaw.json)</h3>
    <pre><code>{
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
}</code></pre>

    <h3>Daily Checklist for Your AI Workforce</h3>
    <ul>
        <li>☐ Check <code>openclaw doctor</code> — all systems healthy?</li>
        <li>☐ Review any flagged items from your AI employees</li>
        <li>☐ Approve or deny any pending actions (if consent mode is on)</li>
        <li>☐ Check backup ran successfully</li>
        <li>☐ Review token/API usage for cost awareness</li>
        <li>☐ Give new tasks or adjust priorities as needed</li>
    </ul>
</section>

<footer style="margin-top: 4rem; padding: 2rem; text-align: center; border-top: 1px solid var(--dark-border); color: var(--text-muted);">
    <p><em>Guide compiled February 2026. OpenClaw is actively developed — commands and features may evolve. When in doubt, check <a href="https://docs.openclaw.ai" target="_blank">docs.openclaw.ai</a> for the latest.</em></p>
    <p style="margin-top: 1rem;"><strong>Sources:</strong> "Built With AI - Advanced" community discussions (January-February 2026), OpenClaw official documentation, community setup guides from PromptLayer, marc0.dev, Creator Economy, BitLaunch, and Codecademy.</p>
</footer>
`;

// Append to existing content
document.addEventListener('DOMContentLoaded', () => {
    const contentContainer = document.getElementById('content-sections');
    if (contentContainer) {
        contentContainer.innerHTML += contentPart4;
    }
});
