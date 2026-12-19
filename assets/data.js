/* SkillHub — 数据层
 * 本文件由 collector/ 采集服务生成，请勿手工编辑。
 * 生成时间：2026-12-19T09:07:15.334600+00:00
 * 数据来源：GitHub 公开仓库 | 收录 350 个 | 安全拦截 23 个
 * 内容指纹：ba884b968d13
 */

window.SKILLHUB_DATA = {
  "DOMAINS": [
    {
      "id": "code",
      "name": "代码开发",
      "desc": "代码审查、重构、依赖分析与提交规范检查",
      "count": 146,
      "icon": "⌘"
    },
    {
      "id": "doc",
      "name": "文档与内容",
      "desc": "写作、改写、翻译与技术文档排版",
      "count": 76,
      "icon": "▤"
    },
    {
      "id": "data",
      "name": "数据与分析",
      "desc": "清洗、迁移、可视化与查询优化",
      "count": 44,
      "icon": "◫"
    },
    {
      "id": "ops",
      "name": "运维与部署",
      "desc": "CI 流水线、容器编排与故障排查",
      "count": 31,
      "icon": "◉"
    },
    {
      "id": "test",
      "name": "测试与质量",
      "desc": "用例生成、覆盖率分析与缺陷复现",
      "count": 19,
      "icon": "◎"
    },
    {
      "id": "design",
      "name": "设计与多媒体",
      "desc": "界面走查、素材生成与无障碍检查",
      "count": 34,
      "icon": "◇"
    }
  ],
  "LICENSES": [
    {
      "id": "MIT",
      "count": 222
    },
    {
      "id": "UNKNOWN",
      "count": 66
    },
    {
      "id": "Apache-2.0",
      "count": 49
    },
    {
      "id": "AGPL-3.0",
      "count": 3
    },
    {
      "id": "GPL-3.0",
      "count": 3
    },
    {
      "id": "CC-BY-4.0",
      "count": 2
    },
    {
      "id": "CC0-1.0",
      "count": 2
    },
    {
      "id": "EPL-2.0",
      "count": 1
    },
    {
      "id": "UPL-1.0",
      "count": 1
    },
    {
      "id": "CC-BY-SA-4.0",
      "count": 1
    }
  ],
  "SKILLS": [
    {
      "id": "rea",
      "name": "rea",
      "domain": "code",
      "desc": "See a feature you like. Understand how it works, down to the binary level.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "morluto",
      "repo": "morluto/rea",
      "repoUrl": "https://github.com/morluto/rea",
      "stars": 504278,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "skills",
        "superpowers",
        "andrej-karpathy"
      ],
      "installs": 302566,
      "rank": 1
    },
    {
      "id": "skills",
      "name": "skills",
      "domain": "code",
      "desc": "My agent skills that I use every day to do real engineering - not vibe coding.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "mattpocock",
      "repo": "mattpocock/skills",
      "repoUrl": "https://github.com/mattpocock/skills",
      "stars": 352416,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nclaude plugin install mattpocock-skills@claude-plugins-official\n\ncodex plugin marketplace add mattpocock/skills\ncodex plugin add mattpocock-skills@mattpocock\n\ncopilot plugin marketplace add mattpocock/skills\ncopilot plugin install mattpocock-skills@mattpocock\n\n{\n  \"extraKnownMarketplaces\": {\n    \"mattpocock\": { \"source\": { \"source\": \"github\", \"repo\": \"mattpocock/skills\" }, \"autoUpdate\": true }\n  }\n}\n\ngemini skills install https://github.com/mattpocock/skills.git --path skills/engineering\ngemini skills install https://github.com/mattpocock/skills.git --path skills/productivity\n\nnpx skills@latest add mattpocock/skills -a <agent>  # cursor, opencode, devin, windsurf, amp, pi; omit -a to choose\n\nnpx skills@1.10.1 add https://github.com/mattpocock/skills/tree/<full-sha>/skills/engineering/domain-modeling --copy\n",
      "readme": [
        "claude plugin install mattpocock-skills@claude-plugins-official",
        "codex plugin marketplace add mattpocock/skills",
        "codex plugin add mattpocock-skills@mattpocock"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "superpowers",
        "andrej-karpathy"
      ],
      "installs": 211449,
      "rank": 2
    },
    {
      "id": "superpowers",
      "name": "superpowers",
      "domain": "code",
      "desc": "Superpowers is a complete software development methodology for your coding agents, built on top of a set of composable skills and some initi",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "obra",
      "repo": "obra/superpowers",
      "repoUrl": "https://github.com/obra/superpowers",
      "stars": 340610,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n  /plugin install superpowers@claude-plugins-official\n  \n  /plugin marketplace add obra/superpowers-marketplace\n  \n  /plugin install superpowers@superpowers-marketplace\n  \nagy plugin install https://github.com/obra/superpowers\n\n  devin plugins install obra/superpowers\n  \n  droid plugin marketplace add https://github.com/obra/superpowers\n  \n  droid plugin install superpowers@superpowers\n  \n  gemini extensions install https://github.com/obra/superpowers\n  ",
      "readme": [
        "/plugin install superpowers@claude-plugins-official",
        "/plugin marketplace add obra/superpowers-marketplace",
        "/plugin install superpowers@superpowers-marketplace"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "andrej-karpathy"
      ],
      "installs": 204366,
      "rank": 3
    },
    {
      "id": "code-reviewer",
      "name": "code-reviewer",
      "domain": "ops",
      "desc": "Reviews code for quality, security, and maintainability",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "affaan-m",
      "repo": "affaan-m/ECC",
      "repoUrl": "https://github.com/affaan-m/ECC",
      "stars": 324827,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: code-reviewer\ndescription: Reviews code for quality, security, and maintainability\ntools: Read, Grep, Glob, Bash\nmodel: opus\nplan -> test -> implement -> review -> verify -> remember -> improve\n\n   node --version\n   npx.cmd --version\n   git --version\n   claude --version\n   \nnpx ecc-universal@2.2.3 install --guided\n\nnpx ecc-universal@2.2.3 install --guided \\\n  --harness claude --harness codex --harness kimi \\\n  --claude-scope local --claude-hooks standard \\\n  --profile core --yes\n\nnpx ecc-universal@2.2.3 install --guided --harness codex --dry-run\nnpx ecc-universal@2.2.3 install --profile core --target kimi --dry-run\n\nnpx ecc-universal@2.2.3 consult \"security reviews\" --target claude\nnpx ecc-universal@2.2.3 install --profile minimal --target claude --with capability:machine-learning\nnpx ecc-universal@2.2.3 doctor --target kimi\n\n/plugin marketplace add https://github.com/affaan-m/ECC\n/plugin install ecc@ecc\n\ngit clone https://github.com/affaan-m/ECC.git\ncd ECC\nmkdir -p ~/.claude/rules/ecc\ncp -R rules/common ~/.claude/rules/ecc/\ncp -R rules/typescript ~/.claude/rules/ecc/  # replace with your stack\n",
      "readme": [
        "Use the or . Both install the same ecc@ecc plugin. Choose one and do not stack a full manual Claude install on top.",
        "Your agent can write code, but ECC gives it a coordinated engineering system and toolbox: it plans before it builds, verifies changes with tests, reviews its own work from a fresh context, remembers w",
        "Instead of rebuilding that process in every prompt, you install it once and make it part of how your agent works."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "impeccable",
        "security-audit",
        "cowagent"
      ],
      "installs": 194896,
      "rank": 4
    },
    {
      "id": "andrej-karpathy",
      "name": "andrej-karpathy",
      "domain": "code",
      "desc": "A single CLAUDE.md file to improve Claude Code behavior, derived from on LLM coding pitfalls.",
      "license": "UNKNOWN",
      "version": "2026-04-20",
      "author": "multica-ai",
      "repo": "multica-ai/andrej-karpathy-skills",
      "repoUrl": "https://github.com/multica-ai/andrej-karpathy-skills",
      "stars": 241963,
      "updatedDays": 242,
      "updated": "8 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Project-Specific Guidelines\n\n- Use TypeScript strict mode\n- All API endpoints must have tests\n- Follow the existing error handling patterns in `src/utils/errors.ts`\n\n1. [Step] → verify: [check]\n2. [Step] → verify: [check]\n3. [Step] → verify: [check]\n\n/plugin marketplace add forrestchang/andrej-karpathy-skills\n\n/plugin install andrej-karpathy-skills@karpathy-skills\n\ncurl -o CLAUDE.md https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md\n\necho \"\" >> CLAUDE.md\ncurl https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md >> CLAUDE.md\n\n## Project-Specific Guidelines\n\n- Use TypeScript strict mode\n- All API endpoints must have tests\n- Follow the existing error handling patterns in `src/utils/errors.ts`\n",
      "readme": [
        "- Use TypeScript strict mode",
        "- All API endpoints must have tests",
        "- Follow the existing error handling patterns in src/utils/errors.ts"
      ],
      "versions": [
        {
          "v": "2026-04-20",
          "d": "索引自最近一次提交",
          "t": "8 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 145177,
      "rank": 5
    },
    {
      "id": "ponytail",
      "name": "ponytail",
      "domain": "code",
      "desc": "He says nothing. He writes one line. It works.",
      "license": "MIT",
      "version": "2026-12-14",
      "author": "DietrichGebert",
      "repo": "DietrichGebert/ponytail",
      "repoUrl": "https://github.com/DietrichGebert/ponytail",
      "stars": 216229,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<p align=\"center\">\n  <a href=\"https://ponytail.dev/soon\"><img src=\"assets/waitlist-banner.png\" alt=\"Something's coming, join the waitlist\" width=\"760\"></a>\n</p>\n\n## Already built with Ponytail\n\n<a href=\"https://theretriever.app\">\n  <picture>\n    <source media=\"(prefers-color-scheme: dark)\" srcset=\"assets/retriever-logo-dark.svg\">\n    <img src=\"assets/retriever-logo-light.svg\" height=\"128\" alt=\"Retriever\">\n  </picture>\n</a>\n<a href=\"https://photoreunion.app/?ref=ponytail-gh\">\n  <picture>\n    <source media=\"(prefers-color-scheme: dark)\" srcset=\"assets/photoreunion-logo-dark.svg\">\n    <img src=\"assets/photoreunion-logo-light.svg\" height=\"128\" alt=\"PhotoReunion\">\n  </picture>\n</a>\n<a href=\"https://braids.page/?ref=ponytail-gh\">\n  <picture>\n    <source media=\"(prefers-color-scheme: dark)\" srcset=\"assets/braids-logo-dark.svg\">\n    <img src=\"assets/braids-logo-light.svg\" height=\"128\" alt=\"Braids\">\n  </picture>\n</a>\n\n/plugin marketplace add DietrichGebert/ponytail\n\ncodex plugin marketplace add DietrichGebert/ponytail\ncodex plugin add ponytail@ponytail\n",
      "readme": [
        "/plugin marketplace add DietrichGebert/ponytail",
        "codex plugin marketplace add DietrichGebert/ponytail",
        "codex plugin add ponytail@ponytail"
      ],
      "versions": [
        {
          "v": "2026-12-14",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 129737,
      "rank": 6
    },
    {
      "id": "my-skill-name",
      "name": "my-skill-name",
      "domain": "code",
      "desc": "A clear description of what this skill does and when to use it",
      "license": "UNKNOWN",
      "version": "2026-12-17",
      "author": "anthropics",
      "repo": "anthropics/skills",
      "repoUrl": "https://github.com/anthropics/skills",
      "stars": 209647,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: my-skill-name\ndescription: A clear description of what this skill does and when to use it\n/plugin marketplace add anthropics/skills\n\n/plugin install document-skills@anthropic-agent-skills\n/plugin install example-skills@anthropic-agent-skills\n\n---\nname: my-skill-name\ndescription: A clear description of what this skill does and when to use it\n---\n\n# My Skill Name\n\n[Add your instructions here that Claude will follow when this skill is active]\n\n## Examples\n- Example usage 1\n- Example usage 2\n\n## Guidelines\n- Guideline 1\n- Guideline 2\n",
      "readme": [
        "Skills are folders of instructions, scripts, and resources that Claude loads dynamically to improve performance on specialized tasks. Skills teach Claude how to complete specific tasks in a repeatable",
        "For more information, check out:",
        "This repository contains skills that demonstrate what's possible with Claude's skills system. These skills range from creative applications (art, music, design) to technical tasks (testing web apps, M"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 125788,
      "rank": 7
    },
    {
      "id": "ui-ux-pro-max",
      "name": "ui-ux-pro-max",
      "domain": "design",
      "desc": "An AI skill that provides design intelligence for building professional UI/UX across multiple platforms and frameworks.",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "nextlevelbuilder",
      "repo": "nextlevelbuilder/ui-ux-pro-max-skill",
      "repoUrl": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      "stars": 165471,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<p align=\"center\">\n  <span>Check Out Our New Skill:</span>\n  <br/>\n  <a href=\"https://github.com/viettranx/3dviz-pro-max\" target=\"_blank\">\n    <picture>\n      <source media=\"(prefers-color-scheme: dark)\" srcset=\"https://cdn.nextlevelbuilder.io/skills/3dviz/wordmark-dark.svg\">\n      <img src=\"https://cdn.nextlevelbuilder.io/skills/3dviz/wordmark.svg\" alt=\"3Dviz Pro Max\" height=\"56\">\n    </picture>\n  </a>\n</p>\n\n<p align=\"center\"><b>Turn an idea into a 3D scene worth exploring.</b></p>\n\n<p align=\"center\">\n  <img src=\"https://cdn.nextlevelbuilder.io/skills/3dviz/harness-village.gif\" width=\"800\" alt=\"Harness Village: a fantasy village with camera navigation and animated creatures\">\n</p>\n\n<p align=\"center\">\n  <sub><b>Visual inspiration, not a benchmark.</b> An author-supplied project recorded <i>before</i> this skill existed; its UI contains Vietnamese. Historical footage, not an English demo or a runtime test of the skill — see <a href=\"https://github.com/viettranx/3dviz-pro-max/blob/main/docs/demos/README.md\">media provenance</a>.</sub>\n</p>\n\n<p align=\"center\">\n  🤌 Website: <a href=\"https://3dviz.dev/\" target=\"_blank\">https://3dviz.dev/</a>\n</p>\n\n+--------------------------------------",
      "readme": [
        "🤌 Website: https://3dviz.dev/",
        "│ 1. USER REQUEST │",
        "│ \"Build a landing page for my beauty spa\" │"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "agent-skills",
        "career-ops",
        "cherry-studio"
      ],
      "installs": 99282,
      "rank": 8
    },
    {
      "id": "awesome-llm-apps",
      "name": "awesome-llm-apps",
      "domain": "code",
      "desc": "100+ open-source AI agents, agent skills, and RAG apps. Hand-built, tested end-to-end, Apache-2.0.",
      "license": "Apache-2.0",
      "version": "2026-12-18",
      "author": "Shubhamsaboo",
      "repo": "Shubhamsaboo/awesome-llm-apps",
      "repoUrl": "https://github.com/Shubhamsaboo/awesome-llm-apps",
      "stars": 148539,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard\n\ngit clone https://github.com/Shubhamsaboo/awesome-llm-apps.git\ncd awesome-llm-apps/starter_ai_agents/ai_travel_agent\npip install -r requirements.txt\nstreamlit run travel_agent.py\n",
      "readme": [
        "npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard",
        "git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git",
        "cd awesome-llm-apps/starter_ai_agents/ai_travel_agent"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 89123,
      "rank": 9
    },
    {
      "id": "gstack",
      "name": "gstack",
      "domain": "test",
      "desc": "gstack: ship agent-written code you can trust. Review that catches blocking bugs, a guard that catches destructive commands, and a PR that c",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "garrytan",
      "repo": "garrytan/gstack",
      "repoUrl": "https://github.com/garrytan/gstack",
      "stars": 144916,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nYou:    I want to build a daily briefing app for my calendar.\nYou:    /office-hours\nClaude: I'm going to push back on the framing. What you described is a\n        personal chief of staff, not a briefing app.\n        [challenges your premises, writes a design doc the next skills read]\nYou:    /autoplan\n        [CEO, design and eng reviews of the plan; asks you only taste calls]\nYou:    Approve plan. Build it.\nYou:    /review\n        [AUTO-FIXED] 2 issues. [ASK] Race condition → you approve the fix.\nYou:    /qa https://staging.myapp.com\n        [opens a real browser, reproduces a bug, fixes it, adds a test]\nYou:    /gstack-ship\n        Tests: 42 → 51 (+9 new). PR opened with the tests and review results.\n\nInstall gstack from https://github.com/garrytan/gstack\n\nInstall gstack from https://github.com/garrytan/gstack\n\ngit clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup\n\ngit clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/gstack && cd ~/gstack && ./setup --host codex\n\ngit clone --single-branch --depth 1 https://github.com/garrytan/gstack.git /tmp/gstack-bootstrap && bash /tmp",
      "readme": [
        "gstack: ship agent-written code you can trust. Review that catches blocking bugs, a guard that catches destructive commands, and a PR that carries its own evidence. gstack tests itself in public again",
        "Inside Claude Code, Codex CLI ($ mentions), and other coding agents, gstack gives you slash-command roles: /office-hours pushes back on your idea, /review catches production bugs in your diff, /qa tes",
        "Start on any local diff with /review, or run /gstack-ship when ready to open a PR. Free and MIT-licensed, built by , President & CEO of , for daily use."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "agents",
        "performing-memory-forensics-with-volatility3",
        "pm"
      ],
      "installs": 86949,
      "rank": 10
    },
    {
      "id": "taste",
      "name": "taste",
      "domain": "code",
      "desc": "Taste Skill 2.6 helps your coding agent design and build websites, portfolios and dashboards. Give it a brief and your assets. It picks a la",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "Leonxlnx",
      "repo": "Leonxlnx/taste-skill",
      "repoUrl": "https://github.com/Leonxlnx/taste-skill",
      "stars": 131136,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add Leonxlnx/taste-skill --skill design-taste-frontend\n\ngit clone --depth 1 --branch v2.6.0 --single-branch https://github.com/Leonxlnx/taste-skill.git taste-26\ncd taste-26\nnode tools/pack.mjs\n\nnpx skills add https://github.com/Leonxlnx/taste-skill --skill \"design-taste-frontend\"\n\n/plugin marketplace add Leonxlnx/taste-skill\n/plugin install taste-skill@taste-skill\n\ncodex plugin marketplace add Leonxlnx/taste-skill\ncodex plugin add taste-skill@taste-skill\n\npi install git:github.com/Leonxlnx/taste-skill\n\nnode \"<skill>/scripts/look.mjs\" --assets images\nnode \"<skill>/scripts/look.mjs\" --assets fonts --name type\nnode \"<skill>/scripts/look.mjs\" --assets footage --name film\n\nnode \"<skill>/scripts/look.mjs\" --assets images --cover 1:15,10,75,90\n",
      "readme": [
        "npx skills add Leonxlnx/taste-skill --skill design-taste-frontend",
        "git clone --depth 1 --branch v2.6.0 --single-branch https://github.com/Leonxlnx/taste-skill.git taste-26",
        "node tools/pack.mjs"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 78681,
      "rank": 11
    },
    {
      "id": "impeccable",
      "name": "impeccable",
      "domain": "ops",
      "desc": "The bar for what you ship when you build with AI agents. Inside your agent, Impeccable removes slop, improves what's there, creates what's n",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "pbakaus",
      "repo": "pbakaus/impeccable",
      "repoUrl": "https://github.com/pbakaus/impeccable",
      "stars": 128267,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "permissions:\n  contents: read\n  security-events: write\nsteps:\n  - uses: actions/checkout@v4\n  - run: npx impeccable detect --sarif src/ > impeccable.sarif || test $? -eq 2\n  - uses: github/codeql-action/upload-sarif@v3\n    with:\n      sarif_file: impeccable.sarif\n      category: impeccable\n\n/impeccable critique the onboarding flow\n/impeccable quieter the landing page\n/impeccable polish settings\n/impeccable harden checkout\n\nnpx impeccable detect src/                   # scan a directory\nnpx impeccable detect https://example.com    # scan a rendered page (uses your installed Chrome or Edge)\nnpx impeccable detect --json .               # machine-readable output\nnpx impeccable detect --github src/          # GitHub Actions annotations\nnpx impeccable detect --sarif src/           # SARIF 2.1.0 for code scanning\nnpx impeccable detect --gitlab src/          # GitLab Code Quality report\nnpx impeccable detect --list-rules           # every rule with its id and description\nnpx impeccable detect --report-unused-ignores src/  # inline ignores that waive nothing\n\npermissions:\n  contents: read\n  security-events: write\nsteps:\n  - uses: actions/checkout@v4\n  - run: npx impeccable detect --sarif sr",
      "readme": [
        "The bar for what you ship when you build with AI agents. Inside your agent, Impeccable removes slop, improves what's there, creates what's new, and checks the result with critique and audit.",
        "From your project root:",
        "It installs the skills for your coding tools. No account needed."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "security-audit",
        "cowagent"
      ],
      "installs": 76960,
      "rank": 12
    },
    {
      "id": "caveman",
      "name": "caveman",
      "domain": "code",
      "desc": "21% less than Codex per solved task on Terminal-Bench 4. Same model on both sides.",
      "license": "Apache-2.0",
      "version": "2026-12-16",
      "author": "JuliusBrussee",
      "repo": "JuliusBrussee/caveman",
      "repoUrl": "https://github.com/JuliusBrussee/caveman",
      "stars": 127544,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<img src=\"docs/assets/caveman-logo-banner.png\" alt=\"Caveman\" width=\"720\">\n\n# why many token when few do trick\n\n**Caveman make your AI agent say less and read less. Code stay exact. Brain still big.**\n\n<a href=\"https://github.com/JuliusBrussee/caveman/stargazers\"><img src=\"https://img.shields.io/github/stars/JuliusBrussee/caveman?style=flat-square&color=F0A63C&label=stars\" alt=\"GitHub stars\"></a>\n<a href=\"https://www.npmjs.com/package/@caveman-ai/cli\"><img src=\"https://img.shields.io/npm/dm/@caveman-ai/cli?style=flat-square&color=F0A63C&label=cli%20downloads\" alt=\"npm downloads\"></a>\n<a href=\"./INSTALL.md\"><img src=\"https://img.shields.io/badge/works_with-30%2B_agents-orange?style=flat-square\" alt=\"30+ agents\"></a>\n<a href=\"#license\"><img src=\"https://img.shields.io/badge/license-Apache--2.0-green?style=flat-square\" alt=\"License\"></a>\n\n<table>\n<tr>\n<td align=\"center\" width=\"25%\"><h3>42.9% cheaper</h3>whole Claude Code sessions<br><sub><a href=\"#read-less-429-cheaper-sessions\">32 coding &amp; ops tasks</a>, Sonnet 5.5, 32 of 32 passed, 0 cache busts</sub></td>\n<td align=\"center\" width=\"25%\"><h3>0.46×</h3>the cost of Opus at xhigh, with Auto<br><sub><a href=\"#auto-046x-the-cost-of-opu",
      "readme": [
        "Caveman make your AI agent say less and read less. Code stay exact. Brain still big.",
        "Cited by · A/B tested by · Remade for Elasticsearch on",
        "1 on · 1 on GitHub Trending · \"No way this actually works.\""
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 76526,
      "rank": 13
    },
    {
      "id": "agent-skills",
      "name": "agent-skills",
      "domain": "design",
      "desc": "Production-grade engineering skills for AI coding agents.",
      "license": "MIT",
      "version": "2026-12-03",
      "author": "addyosmani",
      "repo": "addyosmani/agent-skills",
      "repoUrl": "https://github.com/addyosmani/agent-skills",
      "stars": 125679,
      "updatedDays": 16,
      "updated": "16 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 1
      },
      "skillmd": "## Commands\n\n10 slash commands that map to the development lifecycle. Each one activates the right skills automatically.\n\n| What you're doing | Command | Key principle |\n|-------------------|---------|---------------|\n| Define what to build | `/spec` | Spec before code |\n| Plan how to build it | `/plan` | Small, atomic tasks |\n| Build incrementally | `/build` | One slice at a time |\n| Prove it works | `/test` | Tests are proof |\n| Set the quality bar | `/constraints` | Decide it once, enforce it everywhere |\n| Review before merge | `/review` | Improve code health |\n| Audit web performance | `/webperf` | Measure before you optimize |\n| Audit accessibility | `/a11y` | Automation is a smoke test; manual verification completes the audit |\n| Simplify the code | `/code-simplify` | Clarity over cleverness |\n| Ship to production | `/ship` | Faster is safer |\n\nIn Claude Code these install as plugin commands. Where a built-in command has the same name, as `/review` does, use the namespaced form: `/agent-skills:review`.\n\nWant fewer manual steps once the spec exists? **`/build auto`** generates the plan and implements every task in a single approved pass — you approve the plan once, then it ru",
      "readme": [
        "10 slash commands that map to the development lifecycle. Each one activates the right skills automatically.",
        "In Claude Code these install as plugin commands. Where a built-in command has the same name, as /review does, use the namespaced form: /agent-skills:review.",
        "Want fewer manual steps once the spec exists? /build auto generates the plan and implements every task in a single approved pass — you approve the plan once, then it runs autonomously. It removes the "
      ],
      "versions": [
        {
          "v": "2026-12-03",
          "d": "索引自最近一次提交",
          "t": "16 天前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "career-ops",
        "cherry-studio"
      ],
      "installs": 75407,
      "rank": 14
    },
    {
      "id": "paperclip",
      "name": "paperclip",
      "domain": "data",
      "desc": "Sign up for the Paperclip Cloud waitlist →",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "paperclipai",
      "repo": "paperclipai/paperclip",
      "repoUrl": "https://github.com/paperclipai/paperclip",
      "stars": 122995,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n┌──────────────────────────────────────────────────────────────┐\n│                       PAPERCLIP SERVER                       │\n│                                                              │\n│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │\n│  │Identity & │  │  Work &   │  │ Heartbeat │  │Governance │  │\n│  │  Access   │  │   Tasks   │  │ Execution │  │& Approvals│  │\n│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │\n│                                                              │\n│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │\n│  │ Org Chart │  │Workspaces │  │  Plugins  │  │  Budget   │  │\n│  │ & Agents  │  │ & Runtime │  │           │  │ & Costs   │  │\n│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │\n│                                                              │\n│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │\n│  │ Routines  │  │ Secrets & │  │ Activity  │  │  Company  │  │\n│  │& Schedules│  │  Storage  │  │ & Events  │  │Portability│  │\n│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │\n└──────────────────────────────────────────────────────────────┘\n         ▲              ▲    ",
      "readme": [
        "│ │Identity & │ │ Work & │ │ Heartbeat │ │Governance │ │",
        "│ │ Access │ │ Tasks │ │ Execution │ │& Approvals│ │",
        "│ │ Org Chart │ │Workspaces │ │ Plugins │ │ Budget │ │"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "archify",
        "hyperframes",
        "understand-anything"
      ],
      "installs": 73797,
      "rank": 15
    },
    {
      "id": "archify",
      "name": "archify",
      "domain": "data",
      "desc": "Interactive diagramming for AI agents — turn ideas, docs, or codebases into validated HTML visuals.",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "tt-a1i",
      "repo": "tt-a1i/archify",
      "repoUrl": "https://github.com/tt-a1i/archify",
      "stars": 112228,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nInstall Archify for me by reading https://raw.githubusercontent.com/tt-a1i/archify/main/llms.txt\n\nUse Archify to diagram a web request: Browser calls the API,\nthe API checks Redis, and a cache miss queries PostgreSQL and fills the cache.\n\nUse Archify to answer as one page: our API's P99 went from 80 ms to 600 ms\nwhile the mean barely moved. What is the likely cause, and how should we investigate?\n\nUse archify Code Analysis on this repository: show module coupling, dependency cycles and hotspots.\n\nUse archify to add a guided story to this diagram and export it as a video.\n\nInstall Archify for me by reading https://raw.githubusercontent.com/tt-a1i/archify/main/llms.txt\n\nnpx -y skills@latest add https://archify.si --skill archify --skill archify-pr --agent cursor --global --copy --yes\n\nnpx -y skills@latest add https://archify.si --skill archify --skill archify-pr --agent cursor --agent codex --agent claude-code --agent opencode --agent github-copilot --agent devin --global --copy --yes\n",
      "readme": [
        "Install Archify for me by reading https://raw.githubusercontent.com/tt-a1i/archify/main/llms.txt",
        "Use Archify to diagram a web request: Browser calls the API,",
        "the API checks Redis, and a cache miss queries PostgreSQL and fills the cache."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "hyperframes",
        "understand-anything"
      ],
      "installs": 67336,
      "rank": 16
    },
    {
      "id": "hyperframes",
      "name": "hyperframes",
      "domain": "data",
      "desc": "The open-source AI video editor: create, edit, remake.",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "heygen-com",
      "repo": "heygen-com/hyperframes",
      "repoUrl": "https://github.com/heygen-com/hyperframes",
      "stars": 110305,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add heygen-com/hyperframes     # pick \"Core Skills\" in the picker\n# or, with no picker (scripts, CI):\nnpx hyperframes skills update\n\n# Agents that use .agents/plugins/marketplace.json:\n# add heygen-com/hyperframes as a marketplace, then install hyperframes@hyperframes\n\n# Claude Code\nclaude plugin marketplace add heygen-com/hyperframes\nclaude plugin install hyperframes@hyperframes\n\n# Codex\ncodex plugin marketplace add heygen-com/hyperframes\ncodex plugin add hyperframes@hyperframes\n\nnpx hyperframes init my-video\ncd my-video\nnpx hyperframes preview      # live preview in the browser\nnpx hyperframes render       # render to MP4\n\n<div id=\"stage\" data-composition-id=\"launch\" data-start=\"0\" data-width=\"1920\" data-height=\"1080\">\n  <video\n    class=\"clip\"\n    data-start=\"0\"\n    data-duration=\"6\"\n    data-track-index=\"0\"\n    src=\"intro.mp4\"\n    muted\n    playsinline\n  ></video>\n\n  <h1 id=\"title\" class=\"clip\" data-start=\"1\" data-duration=\"4\" data-track-index=\"1\">Launch day</h1>\n\n  <audio\n    data-start=\"0\"\n    data-duration=\"6\"\n    data-track-index=\"2\"\n    data-volume=\"0.5\"\n    src=\"music.wav\"\n  ></audio>\n\n  <script src=\"https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js\"></scri",
      "readme": [
        "npx skills add heygen-com/hyperframes pick \"Core Skills\" in the picker",
        "npx hyperframes skills update",
        "claude plugin marketplace add heygen-com/hyperframes"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "understand-anything"
      ],
      "installs": 66183,
      "rank": 17
    },
    {
      "id": "understand-anything",
      "name": "Understand-Anything",
      "domain": "data",
      "desc": "Turn any codebase, knowledge base, or docs into an interactive knowledge graph you can explore, search, and ask questions about.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "KnowifyLab",
      "repo": "KnowifyLab/Understand-Anything",
      "repoUrl": "https://github.com/KnowifyLab/Understand-Anything",
      "stars": 96993,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "**You just joined a new team. The codebase is 200,000 lines of code. Where do you even start?**\n\nUnderstand Anything is a [Claude Code Plugin](https://code.claude.com/docs/en/plugins-reference#plugins-reference) that analyzes your project with a multi-agent pipeline, builds a knowledge graph of every file, function, class, and dependency, then gives you an interactive dashboard to explore it all visually. Stop reading code blind. Start seeing the big picture.\n\n> **The goal isn't a graph that wows you with how complex your codebase is — it's a graph that quietly teaches you how every piece fits together.**\n\n/plugin marketplace add KnowifyLab/Understand-Anything\n/plugin install understand-anything\n\n# Generate Chinese content (知识图节点描述和 Dashboard UI)\n/understand --language zh\n\n# Supported languages: en (default), zh, zh-TW, ja, ko, ru, vi\n\n# Ask anything about the codebase\n/understand-chat How does the payment flow work?\n\n# Analyze impact of your current changes\n/understand-diff\n\n# Deep-dive into a specific file or function\n/understand-explain src/auth/login.ts\n\n# Generate an onboarding guide for new team members\n/understand-onboard\n\n# Extract business domain knowledge (domains, flows,",
      "readme": [
        "You just joined a new team. The codebase is 200,000 lines of code. Where do you even start?",
        "Understand Anything is a that analyzes your project with a multi-agent pipeline, builds a knowledge graph of every file, function, class, and dependency, then gives you an interactive dashboard to exp",
        "/plugin marketplace add KnowifyLab/Understand-Anything"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 58195,
      "rank": 18
    },
    {
      "id": "career-ops",
      "name": "career-ops",
      "domain": "design",
      "desc": "The open-source AI job search agent.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "career-ops-hq",
      "repo": "career-ops-hq/career-ops",
      "repoUrl": "https://github.com/career-ops-hq/career-ops",
      "stars": 89415,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ncd career-ops\nclaude   # or codex / qwen / opencode / agy / grok — open your AI CLI here\n\ngit clone https://github.com/career-ops-hq/career-ops.git\ncd career-ops && npm install\nnpx playwright install chromium   # only needed for PDF generation\n# On a non-Debian/Ubuntu Linux distro (Fedora, Arch, ...), Chromium's system\n# libraries aren't installed by the line above — install them yourself with\n# your distro's package manager if PDF generation fails to launch the browser\n# (Playwright's own docs list the required libraries per platform).\n\n# 2. Open your AI CLI in this directory. On first launch it walks you\n#    through setup (your CV, profile and target roles) by chatting\nclaude   # or codex / opencode / qwen / agy / grok\n\n# Then ask your CLI to adapt the system to you:\n# \"Change the archetypes to backend engineering roles\"\n# \"Translate the modes to English\"\n# \"Add these 5 companies to portals.yml\"\n# \"Update my profile with this CV I'm pasting\"\n\n# 3. Start using\n# Paste a job URL or JD text to trigger auto-pipeline.\n# Every other mode, and how to ask for it in your CLI: see Usage below.\n\nnode scan.mjs --verify          # zero-token discovery + Playwright liveness check\n\nnpm run se",
      "readme": [
        "cd career-ops",
        "claude or codex / qwen / opencode / agy / grok — open your AI CLI here",
        "git clone https://github.com/career-ops-hq/career-ops.git"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "cherry-studio"
      ],
      "installs": 53649,
      "rank": 19
    },
    {
      "id": "security-audit",
      "name": "security-audit",
      "domain": "ops",
      "desc": "A coding-agent skill that turns your agent into a security auditor. It audits a whole codebase, reviews each change in CI against the result",
      "license": "MIT",
      "version": "2026-12-17",
      "author": "cloudflare",
      "repo": "cloudflare/security-audit-skill",
      "repoUrl": "https://github.com/cloudflare/security-audit-skill",
      "stars": 88870,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nsecurity audit this codebase\nsecurity review of this branch against main\nwrite a threat model file for this repository\n\ngit clone https://github.com/cloudflare/security-audit-skill.git ~/src/security-audit-skill\n\nSKILLS=~/.config/opencode/skills   # the directory of your harness, from the table\nmkdir -p \"$SKILLS\"\nrm -rf \"${SKILLS:?}/security-audit\" && cp -rL ~/src/security-audit-skill/skills/security-audit \"$SKILLS/security-audit\"\nls \"$SKILLS/security-audit/SKILL.md\"   # check: the harness reads this file\n\ndo a security review, output to ~/audits/my-project\n\nsecurity review of this branch against main\n\nwrite a threat model file for this repository\n\nsecurity audit of ./services/auth only                 # --scope: a part of the repository\nsecurity audit this codebase, with a second unit pass  # more coverage for high-stakes code\nsecurity audit this codebase at medium effort          # lower cost and time; high is the default\nsecurity audit this codebase, the agents may read ../auth-service   # a repository that this code trusts\nsecurity audit of the changes since the last audit, baseline ~/audits/my-project/report/baseline.json   # incremental audit\n",
      "readme": [
        "security audit this codebase",
        "security review of this branch against main",
        "write a threat model file for this repository"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "cowagent"
      ],
      "installs": 53322,
      "rank": 20
    },
    {
      "id": "last30days",
      "name": "last30days",
      "domain": "code",
      "desc": "The 1 agentic social search engine — scored by upvotes, likes, views, and real money, not editors.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "mvanhorn",
      "repo": "mvanhorn/last30days-skill",
      "repoUrl": "https://github.com/mvanhorn/last30days-skill",
      "stars": 85751,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "Reddit upvotes. X likes. YouTube transcripts. TikTok engagement. Polymarket odds backed by real money and insider information. That's millions of people voting with their attention and their wallets every day. /last30days searches all of it in parallel, scores it by what real people actually engage with, and an AI agent judge synthesizes it into one brief.\n\nGoogle aggregates editors. /last30days searches people.\n\nYou can't get this search anywhere else because no single AI has access to all of it. Google search doesn't touch Reddit comments or X posts. ChatGPT has a deal with Reddit but can't search X or TikTok. Gemini has YouTube but not Reddit. Claude has none of them natively. Each platform is a walled garden with its own API, its own tokens, its own auth. But you can bring your own keys and browser sessions, and suddenly an AI agent can search all of them at once, score them against each other, and tell you what actually matters.\n\nThat's the unlock. Not one better search engine. A dozen disconnected platforms, bridged by an agent.\n\n```\n/last30days Peter Steinberger\n```\n\nYou have a meeting tomorrow. You Google them. You get their LinkedIn from 2023. /last30days gives you what th",
      "readme": [
        "Reddit upvotes. X likes. YouTube transcripts. TikTok engagement. Polymarket odds backed by real money and insider information. That's millions of people voting with their attention and their wallets e",
        "Google aggregates editors. /last30days searches people.",
        "You can't get this search anywhere else because no single AI has access to all of it. Google search doesn't touch Reddit comments or X posts. ChatGPT has a deal with Reddit but can't search X or TikTo"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 51450,
      "rank": 21
    },
    {
      "id": "diagram-design",
      "name": "diagram-design",
      "domain": "code",
      "desc": "An agent skill that draws diagrams as one self-contained HTML + SVG file, in your brand.54 diagram types. No shadows. No Mermaid slop.",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "cathrynlavery",
      "repo": "cathrynlavery/diagram-design",
      "repoUrl": "https://github.com/cathrynlavery/diagram-design",
      "stars": 82916,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Install\n\nWorks with any host that reads Agent Skills, including Cursor, Claude Code, Codex, Qoder, GitHub Copilot, Gemini CLI, Cline, Windsurf and Amp:\n\n```bash\nnpx skills add cathrynlavery/diagram-design\n```\n\nIn Claude Code, the plugin marketplace gets you updates and the slash commands:\n\n```text\n/plugin marketplace add cathrynlavery/diagram-design\n/plugin install diagram-design@diagram-design\n```\n\nOfficial builds come only from this repository. LittleMight, Cathryn Lavery's company, publishes the plugin directory listings; a listing under any other name is an unofficial copy. [PRIVACY.md](PRIVACY.md) lists what the skill sends over the network.\n\n<details>\n<summary><b>Claude Code</b>: turn on auto-update</summary>\n\nAfter installing, run `/plugin`, open **Marketplaces**, select **diagram-design**, and choose **Enable auto-update**. Claude Code disables auto-update by default for third-party marketplaces; after this toggle, it refreshes the marketplace and installed plugin in the background after startup. Run `/reload-plugins` when prompted, or let the next session load the update.\n\n</details>\n\n<details>\n<summary><b>Claude Desktop</b></summary>\n\nClaude Desktop's skill upload reje",
      "readme": [
        "Works with any host that reads Agent Skills, including Cursor, Claude Code, Codex, Qoder, GitHub Copilot, Gemini CLI, Cline, Windsurf and Amp:",
        "In Claude Code, the plugin marketplace gets you updates and the slash commands:",
        "Official builds come only from this repository. LittleMight, Cathryn Lavery's company, publishes the plugin directory listings; a listing under any other name is an unofficial copy. lists what the ski"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 49749,
      "rank": 22
    },
    {
      "id": "humanizer",
      "name": "humanizer",
      "domain": "doc",
      "desc": "Make AI writing sound like you. An editing skill for English prose.",
      "license": "MIT",
      "version": "2026-12-13",
      "author": "blader",
      "repo": "blader/humanizer",
      "repoUrl": "https://github.com/blader/humanizer",
      "stars": 82289,
      "updatedDays": 6,
      "updated": "6 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nHumanize this as a casual note from me, the developer. I kept sending\nemails that said “see attached” with no attachment. Lead with that.\n\n🚀 We’re thrilled to unveil Undo Send! It’s not just a 10-second safety net.\nIt’s a game-changer that empowers you to send with confidence.\n\nHumanize this in my voice.\n\nWriting sample:\n[paste something you wrote]\n\nDraft:\n[paste the text to edit]\n\n/plugin marketplace add blader/humanizer\n/plugin install humanizer@humanizer\n\nnpx skills add blader/humanizer --global --agent codex\n\ncodex plugin marketplace add blader/humanizer\ncodex plugin add humanizer@humanizer\n\nnpx skills add blader/humanizer --global --agent cursor\n\ngh skill preview blader/humanizer humanizer\ngh skill install blader/humanizer humanizer\n\npi install git:github.com/blader/humanizer\n",
      "readme": [
        "Humanize this as a casual note from me, the developer. I kept sending",
        "emails that said “see attached” with no attachment. Lead with that.",
        "🚀 We’re thrilled to unveil Undo Send! It’s not just a 10-second safety net."
      ],
      "versions": [
        {
          "v": "2026-12-13",
          "d": "索引自最近一次提交",
          "t": "6 天前",
          "cur": true
        }
      ],
      "related": [
        "academic-research",
        "librechat",
        "reactive-resume"
      ],
      "installs": 49373,
      "rank": 23
    },
    {
      "id": "claude-code-best-practice",
      "name": "claude-code-best-practice",
      "domain": "code",
      "desc": "from vibe coding to agentic engineering - practice makes claude perfect",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "shanraisshan",
      "repo": "shanraisshan/claude-code-best-practice",
      "repoUrl": "https://github.com/shanraisshan/claude-code-best-practice",
      "stars": 73849,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 44309,
      "rank": 24
    },
    {
      "id": "hallmark",
      "name": "hallmark",
      "domain": "code",
      "desc": "A design skill for Claude Code, Codex, Cursor and OpenCode that refuses to look AI-generated.",
      "license": "MIT",
      "version": "2026-11-11",
      "author": "Nutlope",
      "repo": "Nutlope/hallmark",
      "repoUrl": "https://github.com/Nutlope/hallmark",
      "stars": 71352,
      "updatedDays": 37,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/hallmark redesign ./src/app\n/hallmark audit ./index.html\n",
      "readme": [
        "/hallmark redesign ./src/app",
        "/hallmark audit ./index.html"
      ],
      "versions": [
        {
          "v": "2026-11-11",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 42811,
      "rank": 25
    },
    {
      "id": "marketing",
      "name": "marketing",
      "domain": "data",
      "desc": "A collection of AI agent skills focused on marketing tasks. Built for technical marketers and founders who want AI coding agents to help wit",
      "license": "MIT",
      "version": "2026-12-17",
      "author": "coreyhaines31",
      "repo": "coreyhaines31/marketingskills",
      "repoUrl": "https://github.com/coreyhaines31/marketingskills",
      "stars": 67133,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nflowchart TD\n    PM[\"<b>product-marketing</b><br/><i>(read by all other skills first)</i>\"]\n\n    PM --> SEO & CRO & CC & PAID & GR & GTM & STRAT\n\n    SEO[\"<b>SEO &amp; Content</b><br/><br/>seo-audit<br/>ai-seo<br/>site-arch<br/>programm<br/>schema<br/>content<br/>aso<br/>link-build\"]\n    CRO[\"<b>CRO</b><br/><br/>cro<br/>signup<br/>onboarding<br/>popups<br/>paywalls\"]\n    CC[\"<b>Content &amp; Copy</b><br/><br/>copywriting<br/>copy-edit<br/>cold-email<br/>emails<br/>social<br/>video<br/>image<br/>sms\"]\n    PAID[\"<b>Paid &amp; Measurement</b><br/><br/>ads<br/>ad-creative<br/>ab-testing<br/>analytics\"]\n    GR[\"<b>Growth &amp; Retention</b><br/><br/>referrals<br/>free-tools<br/>churn-prevent<br/>community<br/>lead-magnet<br/>co-mktg\"]\n    GTM[\"<b>Sales &amp; GTM</b><br/><br/>revops<br/>sales-enable<br/>launch<br/>pricing<br/>competitors<br/>comp-profile<br/>directory<br/>prospecting\"]\n    STRAT[\"<b>Strategy</b><br/><br/>mktg-ideas<br/>mktg-psych<br/>customer-research<br/>reverse-eng-mktg\"]\n\n    SEO & CRO & CC & PAID & GR & GTM & STRAT --> XREF\n\n    XREF[\"<b>Skills cross-reference each other</b><br/><br/>copywriting ↔ cro ↔ ab-testing<br/>revops ↔ sales-enablement ↔ cold-email<br/>seo-a",
      "readme": [
        "PM[\"product-marketing(read by all other skills first)\"]",
        "PM -- SEO & CRO & CC & PAID & GR & GTM & STRAT",
        "SEO[\"SEO Contentseo-auditai-seosite-archprogrammschemacontentasolink-build\"]"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 40279,
      "rank": 26
    },
    {
      "id": "i-have-adhd",
      "name": "i-have-adhd",
      "domain": "code",
      "desc": "ADHD-friendly outputs. No ADHD diagnosis needed!",
      "license": "MIT",
      "version": "2026-12-10",
      "author": "ayghri",
      "repo": "ayghri/i-have-adhd",
      "repoUrl": "https://github.com/ayghri/i-have-adhd",
      "stars": 67081,
      "updatedDays": 9,
      "updated": "9 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nInstall the i-have-adhd skill/plugin from https://github.com/ayghri/i-have-adhd, refer to the repo's AGENTS.md for instructions.\n\nclaude plugin uninstall i-have-adhd            # drop the upstream copy first:\nclaude plugin marketplace remove i-have-adhd   # fork and upstream share both names\nclaude plugin marketplace add <your-username>/i-have-adhd\nclaude plugin install i-have-adhd@i-have-adhd\n",
      "readme": [
        "Install the i-have-adhd skill/plugin from https://github.com/ayghri/i-have-adhd, refer to the repo's AGENTS.md for instructions.",
        "claude plugin uninstall i-have-adhd drop the upstream copy first:",
        "claude plugin marketplace remove i-have-adhd fork and upstream share both names"
      ],
      "versions": [
        {
          "v": "2026-12-10",
          "d": "索引自最近一次提交",
          "t": "9 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 40248,
      "rank": 27
    },
    {
      "id": "academic-research",
      "name": "academic-research",
      "domain": "doc",
      "desc": "A comprehensive suite of Claude Code skills for academic research, covering the full pipeline from research to publication.",
      "license": "UNKNOWN",
      "version": "2026-12-19",
      "author": "Imbad0202",
      "repo": "Imbad0202/academic-research-skills",
      "repoUrl": "https://github.com/Imbad0202/academic-research-skills",
      "stars": 61158,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Architecture & pipeline\n\n**👉 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** — the full pipeline view: flow diagram, stage-by-stage matrix, data-access flow, skill dependency graph, quality gates, and mode list.\n\nThe architecture doc supersedes the sprawling pipeline description that used to live here. Everything about *what runs in which stage* now lives in one place.\n\n## Quick install\n\n**Prerequisites**\n\n- [Claude Code](https://docs.claude.com/en/docs/claude-code/setup) (latest; plugin packaging requires recent versions)\n- `ANTHROPIC_API_KEY` exported, or set on first `claude` run\n- *Optional:* Pandoc for DOCX, tectonic for APA 7.0 PDF (Markdown output works without either). Papers containing CJK text also need a [CJK font](docs/SETUP.md) for PDF output.\n- *Optional (real Python):* needed only for the write-scope guard and a few opt-in commands; the core skills are prompt-driven. Details, including the Windows notes on Git Bash and the Microsoft Store Python stub, are in [docs/SETUP.md § Python (optional)](docs/SETUP.md#python-optional).\n\n> **Which controls are active in *your* install channel?** Availability varies by install channel. See the per-channel map: [docs/CONTROL_AVA",
      "readme": [
        "👉 — the full pipeline view: flow diagram, stage-by-stage matrix, data-access flow, skill dependency graph, quality gates, and mode list.",
        "The architecture doc supersedes the sprawling pipeline description that used to live here. Everything about what runs in which stage now lives in one place.",
        "- (latest; plugin packaging requires recent versions)"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "librechat",
        "reactive-resume"
      ],
      "installs": 36694,
      "rank": 28
    },
    {
      "id": "scientific",
      "name": "scientific",
      "domain": "data",
      "desc": "A collection of 177 scientific and research skills for AI agents, created by . The skills cover biology, chemistry, medicine, physics, engin",
      "license": "MIT",
      "version": "2026-12-14",
      "author": "K-Dense-AI",
      "repo": "K-Dense-AI/scientific-agent-skills",
      "repoUrl": "https://github.com/K-Dense-AI/scientific-agent-skills",
      "stars": 60968,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "These skills enable your AI agent to seamlessly work with specialized scientific libraries, databases, and tools across multiple scientific domains. While the agent can use any Python package or API on its own, these explicitly defined skills provide curated documentation and examples that make it significantly stronger and more reliable for the workflows below:\n- 🧬 Bioinformatics & Genomics - Sequence analysis, single-cell RNA-seq, pooled CRISPR screens, primer design, amplicon microbiomes, variant annotation, phylogenetics\n- 🧪 Cheminformatics & Drug Discovery - Molecular property prediction, virtual screening, ADMET analysis, molecular docking, lead optimization, calibrated 1D NMR processing\n- 🔬 Proteomics & Mass Spectrometry - LC-MS/MS processing, peptide identification, spectral matching, protein quantification\n- 🏥 Clinical Research & Evidence Workflows - Clinical trials, pharmacogenomics, variant evidence review, pharmacokinetic/pharmacodynamic modelling and dose-regimen evaluation, aggregate decision-support evaluation, source-bound draft report structures, and formatting of clinician-authored treatment decisions\n- 🧠 Healthcare AI & Biosignal Research - EHR and model research",
      "readme": [
        "These skills enable your AI agent to seamlessly work with specialized scientific libraries, databases, and tools across multiple scientific domains. While the agent can use any Python package or API o",
        "- 🧬 Bioinformatics & Genomics - Sequence analysis, single-cell RNA-seq, pooled CRISPR screens, primer design, amplicon microbiomes, variant annotation, phylogenetics",
        "- 🧪 Cheminformatics & Drug Discovery - Molecular property prediction, virtual screening, ADMET analysis, molecular docking, lead optimization, calibrated 1D NMR processing"
      ],
      "versions": [
        {
          "v": "2026-12-14",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 36580,
      "rank": 29
    },
    {
      "id": "awesome-claude-code",
      "name": "awesome-claude-code",
      "domain": "code",
      "desc": "_A hand-picked collection of the finest of resources for the most awesome of agents, , the undisputed champion of coding companions, from th",
      "license": "UNKNOWN",
      "version": "2026-12-19",
      "author": "hesreallyhim",
      "repo": "hesreallyhim/awesome-claude-code",
      "repoUrl": "https://github.com/hesreallyhim/awesome-claude-code",
      "stars": 60329,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 36197,
      "rank": 30
    },
    {
      "id": "open-code-review",
      "name": "open-code-review",
      "domain": "code",
      "desc": "Open Code Review is an AI-powered code review CLI tool. It originated as Alibaba Group's internal official AI code review assistant — over t",
      "license": "Apache-2.0",
      "version": "2026-12-18",
      "author": "alibaba",
      "repo": "alibaba/open-code-review",
      "repoUrl": "https://github.com/alibaba/open-code-review",
      "stars": 59652,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpm install -g @alibaba-group/open-code-review\n\nocr config provider          # Select a built-in provider or add a custom one\nocr config model             # Pick a model for the active provider\n\ncd your-project\n\n# Workspace mode — review all staged, unstaged, and untracked changes\nocr review\n\n# Current branch — review changes since it diverged from main (--to defaults to HEAD)\nocr review --from main\n\n# Branch range — reviews feature-branch's changes since it diverged from main (merge-base mode)\nocr review --from main --to feature-branch\n\n# Single commit\nocr review --commit abc123\n\n# Resume an interrupted range or commit review\nocr session list\nocr review --from main --to feature-branch --resume <session-id>\n\n# Full-file scan — review whole files instead of a diff (no git history needed)\nocr scan                          # scan the entire repository\nocr scan --path internal/agent    # scan a directory or specific files\nocr scan --resume <session-id>   # resume an interrupted full-file scan\n\n# Save results to a file (recommended for AI host agents)\nocr review --format json --output result.json\n\n# Delegation mode — let your AI coding agent perform the review itself\n# OCR handles file",
      "readme": [
        "npm install -g @alibaba-group/open-code-review",
        "ocr config provider Select a built-in provider or add a custom one",
        "ocr config model Pick a model for the active provider"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 35791,
      "rank": 31
    },
    {
      "id": "obsidian",
      "name": "obsidian",
      "domain": "code",
      "desc": "Agent Skills for use with Obsidian.",
      "license": "MIT",
      "version": "2026-12-14",
      "author": "obsidianmd",
      "repo": "obsidianmd/obsidian-skills",
      "repoUrl": "https://github.com/obsidianmd/obsidian-skills",
      "stars": 59289,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nclaude plugin marketplace add obsidianmd/obsidian-skills\nclaude plugin install obsidian@obsidian-skills\n\n/plugin marketplace add obsidianmd/obsidian-skills\n/plugin install obsidian@obsidian-skills\n\ncodex plugin marketplace add obsidianmd/obsidian-skills\n\nagy plugin install obsidian@antigravity-plugins-partners\n\nopenclaw plugins install @obsidian/obsidian\n\nnpx skills add https://github.com/obsidianmd/obsidian-skills\n",
      "readme": [
        "claude plugin marketplace add obsidianmd/obsidian-skills",
        "claude plugin install obsidian@obsidian-skills",
        "/plugin marketplace add obsidianmd/obsidian-skills"
      ],
      "versions": [
        {
          "v": "2026-12-14",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 35573,
      "rank": 32
    },
    {
      "id": "cherry-studio",
      "name": "cherry-studio",
      "domain": "design",
      "desc": "Cherry Studio is an AI workstation for Windows, macOS, and Linux. Chat with multiple models, work with agents, build knowledge bases, create",
      "license": "AGPL-3.0",
      "version": "2026-12-19",
      "author": "CherryHQ",
      "repo": "CherryHQ/cherry-studio",
      "repoUrl": "https://github.com/CherryHQ/cherry-studio",
      "stars": 54555,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 32733,
      "rank": 33
    },
    {
      "id": "awesome-openclaw",
      "name": "awesome-openclaw",
      "domain": "code",
      "desc": "Discover 5300+ community-built OpenClaw skills, organized by category.",
      "license": "MIT",
      "version": "2026-12-13",
      "author": "VoltAgent",
      "repo": "VoltAgent/awesome-openclaw-skills",
      "repoUrl": "https://github.com/VoltAgent/awesome-openclaw-skills",
      "stars": 54331,
      "updatedDays": 6,
      "updated": "6 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-13",
          "d": "索引自最近一次提交",
          "t": "6 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 32598,
      "rank": 34
    },
    {
      "id": "agentic-awesome",
      "name": "agentic-awesome",
      "domain": "code",
      "desc": "Agentic Awesome Skills is a library of 3,858+ installable skills for AI coding agents. Each SKILL.md file gives your agent a repeatable way",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "sickn33",
      "repo": "sickn33/agentic-awesome-skills",
      "repoUrl": "https://github.com/sickn33/agentic-awesome-skills",
      "stars": 51778,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngh skill preview sickn33/agentic-awesome-skills skills/brainstorming/SKILL.md@v22.7.0\ngh skill install sickn33/agentic-awesome-skills skills/brainstorming/SKILL.md --agent codex --scope user --pin v22.7.0\n",
      "readme": [
        "gh skill preview sickn33/agentic-awesome-skills skills/brainstorming/SKILL.md@v22.7.0",
        "gh skill install sickn33/agentic-awesome-skills skills/brainstorming/SKILL.md --agent codex --scope user --pin v22.7.0"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 31066,
      "rank": 35
    },
    {
      "id": "cowagent",
      "name": "CowAgent",
      "domain": "ops",
      "desc": "CowAgent is your own open-source AI agent. It runs on your computer, phone and server, plans and completes tasks proactively with tools, ski",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "zhayujie",
      "repo": "zhayujie/CowAgent",
      "repoUrl": "https://github.com/zhayujie/CowAgent",
      "stars": 48409,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nbash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)\n\nirm https://cdn.link-ai.tech/code/cow/run.ps1 | iex\n\ncurl -O https://cdn.link-ai.tech/code/cow/docker-compose.yml\ndocker compose up -d\n\ncow start | stop | restart        # service control\ncow status | logs                  # status and logs\ncow update                         # pull latest code and restart\ncow skill install <name>           # install a skill\ncow install-browser                # install browser automation\ncow pair                           # generate a pairing code to connect a phone or other device\n\n/skill list                   # list installed skills\n/skill search <keyword>        # search the marketplace\n/skill install <name>          # one-click install\n",
      "readme": [
        "bash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)",
        "irm https://cdn.link-ai.tech/code/cow/run.ps1 iex",
        "curl -O https://cdn.link-ai.tech/code/cow/docker-compose.yml"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 29045,
      "rank": 36
    },
    {
      "id": "librechat",
      "name": "LibreChat",
      "domain": "doc",
      "desc": "src=\"https://img.shields.io/discord/1086345563026489514?label=&logo=discord&style=for-the-badge&logoWidth=20&logoColor=white&labelColor=0000",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "LibreChat-AI",
      "repo": "LibreChat-AI/LibreChat",
      "repoUrl": "https://github.com/LibreChat-AI/LibreChat",
      "stars": 48374,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 🌐 Resources\n\n**GitHub Repo:**\n  - **RAG API:** [github.com/LibreChat-AI/rag-api](https://github.com/LibreChat-AI/rag-api)\n  - **Website:** [github.com/LibreChat-AI/librechat.ai](https://github.com/LibreChat-AI/librechat.ai)\n\n**Other:**\n  - **Website:** [librechat.ai](https://librechat.ai)\n  - **Documentation:** [librechat.ai/docs](https://librechat.ai/docs)\n  - **Blog:** [librechat.ai/blog](https://librechat.ai/blog)\n\n",
      "readme": [
        "GitHub Repo:"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "reactive-resume"
      ],
      "installs": 29024,
      "rank": 37
    },
    {
      "id": "reactive-resume",
      "name": "reactive-resume",
      "domain": "doc",
      "desc": "Reactive Resume is a free and open-source resume builder for writing resumes and cover letters, checking your work, and tracking job applica",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "reactive-resume",
      "repo": "reactive-resume/reactive-resume",
      "repoUrl": "https://github.com/reactive-resume/reactive-resume",
      "stars": 46717,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n# Clone the repository\ngit clone --depth=1 https://github.com/reactive-resume/reactive-resume.git reactive-resume\ncd reactive-resume\n\n# Create your local configuration\ncp .env.example .env\n# Edit .env: set AUTH_SECRET and a separate ENCRYPTION_SECRET.\n# Generate each secret with: openssl rand -hex 32\n\n# Build the app and start PostgreSQL, Redis, and SeaweedFS\ndocker compose up -d --build\n\n# Open http://localhost:3000 in your browser\n\n# Docker Hub\ndocker pull amruthpillai/reactive-resume:latest\n\n# GitHub Container Registry\ndocker pull ghcr.io/reactive-resume/reactive-resume:latest\n",
      "readme": [
        "git clone --depth=1 https://github.com/reactive-resume/reactive-resume.git reactive-resume",
        "cd reactive-resume",
        "cp .env.example .env"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 28030,
      "rank": 38
    },
    {
      "id": "reverse",
      "name": "reverse",
      "domain": "ops",
      "desc": "Cybersecurity Skills Router 逆向技能路由包",
      "license": "MIT",
      "version": "2026-11-14",
      "author": "zhaoxuya520",
      "repo": "zhaoxuya520/reverse-skill",
      "repoUrl": "https://github.com/zhaoxuya520/reverse-skill",
      "stars": 46585,
      "updatedDays": 34,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nUser task\n  → RULES.md\n  → MASTER-ROUTING / master-route.ps1|.sh (PRIMARY)\n  → case-init / scope.md (auth + network_profile; no target ACT until ready)\n  → Scenario skill → tools / MCP / scripts\n  → timeline + Evidence→Finding→Path → report + field-journal\n\ngit clone https://github.com/zhaoxuya520/reverse-skill.git\n\n# 1. Routing regression — 221 (hint → expected PRIMARY) cases, fails CI on any mismatch\npowershell -NoProfile -ExecutionPolicy Bypass -File skills/scripts/test-routing.ps1\n# 2. Structure coherence + supply-chain pin gate (unpinned auto-install fails)\npowershell -NoProfile -ExecutionPolicy Bypass -File skills/scripts/verify-routing-coherence.ps1\n# 3. Smoke: verify + script parse + quick route matrix\npowershell -NoProfile -ExecutionPolicy Bypass -File skills/scripts/smoke.ps1\n# 4. INDEX.md drift check (regenerate with extract-summaries.ps1 if dirty)\npowershell -NoProfile -ExecutionPolicy Bypass -File skills/scripts/extract-summaries.ps1 -Check\n\n.\n├── README.md / README_zh.md / README_AI.md\n├── RULES.md / RULES_zh.md\n├── skills/\n│   ├── MASTER-ROUTING.md / SKILL.md / routing.md\n│   ├── ops/                   # ops contracts\n│   ├── scripts/               # master-route, c",
      "readme": [
        "→ MASTER-ROUTING / master-route.ps1.sh (PRIMARY)",
        "→ case-init / scope.md (auth + network_profile; no target ACT until ready)",
        "→ Scenario skill → tools / MCP / scripts"
      ],
      "versions": [
        {
          "v": "2026-11-14",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 27951,
      "rank": 39
    },
    {
      "id": "agents",
      "name": "agents",
      "domain": "test",
      "desc": "New: A deterministic judge scored the Verified versions of two workflows. or join the . Verified is a paid product from Major7 Apps, founded",
      "license": "MIT",
      "version": "2026-12-14",
      "author": "wshobson",
      "repo": "wshobson/agents",
      "repoUrl": "https://github.com/wshobson/agents",
      "stars": 43934,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nmake generate-all\nmake validate STRICT=1\nmake garden\n\nuv run --project plugins/plugin-eval plugin-eval score plugins/python-development/skills/python-testing-patterns --depth quick\n\n/plugin marketplace add wshobson/agents\n/plugin install python-development@claude-code-workflows\n\n/python-development:python-scaffold Create a FastAPI service with tests\n\ncodex plugin marketplace add wshobson/agents\ncodex plugin add python-development@claude-code-workflows\n\ngh skill install wshobson/agents python-testing-patterns\nnpx skills add wshobson/agents --skill python-testing-patterns\n\ngh repo clone wshobson/agents ~/agents\ncd ~/agents\n\nmake install-opencode\nmake install-antigravity\nmake install-copilot\nmake install-pi\n",
      "readme": [
        "make generate-all",
        "make validate STRICT=1",
        "uv run --project plugins/plugin-eval plugin-eval score plugins/python-development/skills/python-testing-patterns --depth quick"
      ],
      "versions": [
        {
          "v": "2026-12-14",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "performing-memory-forensics-with-volatility3",
        "pm"
      ],
      "installs": 26360,
      "rank": 40
    },
    {
      "id": "claude-code-game-studios",
      "name": "Claude-Code-Game-Studios",
      "domain": "code",
      "desc": "Describe a game. Claude Code asks a few questions, writes a one-page brief,",
      "license": "MIT",
      "version": "2026-11-09",
      "author": "Donchitos",
      "repo": "Donchitos/Claude-Code-Game-Studios",
      "repoUrl": "https://github.com/Donchitos/Claude-Code-Game-Studios",
      "stars": 43690,
      "updatedDays": 39,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Make me a game\n\nOpen Claude Code in a copy of this repository and say what you want:\n\n```\n/prototype a fishing game where the rare fish only bite at dusk\n```\n\n1. **A few questions.** One round, picked from the genre: the choices that\n   shape the game, how it should feel, how it looks, how hard it is, the goal.\n   Each has a usual answer, so \"you pick\" works. A vague idea (\"a racing game\")\n   gets two or three one-line pitches to choose from first.\n2. **A one-page brief.** `design/game-brief.md`: your words kept as you typed\n   them, the look, the first minute, the challenge, the features and what is\n   left for later. You read it and say Build it, or change something first.\n3. **A first build.** A browser game in `prototypes/<name>/` that opens with a\n   double-click: every figure drawn, no emoji art, no copy of another game, and\n   not trivially easy. Your session builds it at its own effort (\"build it at\n   medium\" is cheaper and thinner).\n4. **Checked before you get it.** A few scripted key presses in a headless\n   browser show it opens with no errors and responds; text that is too small,\n   overlapping or off screen and screens that freeze are fixed in one round; and\n   eve",
      "readme": [
        "Open Claude Code in a copy of this repository and say what you want:",
        "1. A few questions. One round, picked from the genre: the choices that",
        "shape the game, how it should feel, how it looks, how hard it is, the goal."
      ],
      "versions": [
        {
          "v": "2026-11-09",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 26214,
      "rank": 41
    },
    {
      "id": "awesome-copilot",
      "name": "awesome-copilot",
      "domain": "code",
      "desc": "A community-created collection of custom agents, instructions, skills, hooks, workflows, and plugins to supercharge your GitHub Copilot expe",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "github",
      "repo": "github/awesome-copilot",
      "repoUrl": "https://github.com/github/awesome-copilot",
      "stars": 42264,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ncopilot plugin install <plugin-name>@awesome-copilot\n\ncopilot plugin marketplace add github/awesome-copilot\ncopilot plugin install <plugin-name>@awesome-copilot\n",
      "readme": [
        "copilot plugin install @awesome-copilot",
        "copilot plugin marketplace add github/awesome-copilot"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 25358,
      "rank": 42
    },
    {
      "id": "nuwa",
      "name": "nuwa",
      "domain": "code",
      "desc": "动画由 huashu-motion 制作，女娲形象与每一种画风都由代码绘制",
      "license": "MIT",
      "version": "2026-12-10",
      "author": "alchaincyf",
      "repo": "alchaincyf/nuwa-skill",
      "repoUrl": "https://github.com/alchaincyf/nuwa-skill",
      "stars": 40763,
      "updatedDays": 8,
      "updated": "8 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<a name=\"效果示例\"></a>\n\n## 效果示例 · Examples\n\n```\n用户      ❯ 我同时想做自媒体、写书、做独立开发，精力完全不够\n\nNaval     ❯ 你列了三个欲望。每个欲望都是你跟不快乐签的一份合同。\n            不是精力不够，是合同太多。\n            \n            问你自己：哪一个做起来你会忘记时间？\n            那个就是你的特定知识所在。\n            \n            不是三选一。是先一，再一，再一。\n            串行复利，不是并行内耗。\n```\n\n```\n用户      ❯ 我们的SaaS产品获客成本太高了\n\n马斯克     ❯ 先别想怎么降。先算物理极限。\n            获客的最小必要动作是什么？用户从知道你到付费，\n            信息传递的理论最短路径是什么？\n            \n            现在你的实际路径是理论路径的几倍？\n            如果超过3倍，中间一定有可以砍掉的步骤。\n            不是优化漏斗，是质疑漏斗本身该不该存在。\n```\n\n再来一个大家更熟悉的。蒸馏乔布斯之后，问他「OpenAI和Anthropic谁的方向对」：\n\n```\n用户      ❯ OpenAI和Anthropic谁的方向是对的？\n\n乔布斯    ❯ 你问错了。这不是一场关于方向的竞赛。\n            这是一场关于品味的竞赛。\n\n            OpenAI像1985年的微软。什么都做，什么都要赢。\n            这种策略能赢市场份额。Bill Gates就是这么赢的。\n            问题是——当你什么都做的时候，你不可能每件事都做到\n            insanely great。\n\n            Anthropic更像早期的Apple。聚焦。\n            Focus means saying no to a hundred good ideas.\n\n            但两家公司都犯了一个我绝对不会犯的错误——\n            他们不控制硬件。\n\n            最终赢的可能是同时控制芯片、模型和用户界面的人。\n            你知道现在谁在同时做这三件事吗？Apple.\n```\n\n这不是角色扮演。乔布斯用的是「聚焦即说不」和「端到端控制」心智模型，Naval用的是「欲望即合同」，马斯克用的是「渐近极限法」。**它们不是在复读名人语录，是在用名人的认知框架帮你分析。**\n\n用户      ❯ 我同时想做自媒体、写书、做独立开发，精力完全不够\n\nNaval     ❯ 你列了三个欲望。每个欲望都是",
      "readme": [
        "再来一个大家更熟悉的。蒸馏乔布斯之后，问他「OpenAI和Anthropic谁的方向对」：",
        "这不是角色扮演。乔布斯用的是「聚焦即说不」和「端到端控制」心智模型，Naval用的是「欲望即合同」，马斯克用的是「渐近极限法」。它们不是在复读名人语录，是在用名人的认知框架帮你分析。",
        "用户 ❯ 我同时想做自媒体、写书、做独立开发，精力完全不够"
      ],
      "versions": [
        {
          "v": "2026-12-10",
          "d": "索引自最近一次提交",
          "t": "8 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 24457,
      "rank": 43
    },
    {
      "id": "book-to",
      "name": "book-to",
      "domain": "doc",
      "desc": "Beyond Books. From human knowledge to measurable Agent Skills.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "virgiliojr94",
      "repo": "virgiliojr94/book-to-skill",
      "repoUrl": "https://github.com/virgiliojr94/book-to-skill",
      "stars": 40569,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 🤔 Why\n\n<img align=\"right\" width=\"200\" src=\"docs/assets/booklin.png\" alt=\"Booklin — the book-to-skill mascot, a purple wizard holding a book\">\n\nYou buy a great technical book. You read it once. Three months later you can't remember chapter 7 existed.\n\nThe usual workarounds don't help:\n- 📄 \"Let me just search the PDF\" → you get a list of pages, not answers\n- 🧠 \"I'll ask the agent about this book\" → it either hallucinates or says it doesn't have the content\n- 📝 \"I'll take notes as I read\" → you end up with a 200-line doc you never open again\n\n**book-to-skill solves this by turning the book into a structured skill your agent loads on demand.**\n\nOnce installed, you just type `/your-book-slug replication` and the agent reads the right chapter and answers from the chapter text. No digging through PDFs. The book becomes part of your workflow.\n\nWorks with any host that supports the open [Agent Skills](https://github.com/agentskills/agentskills) standard — GitHub Copilot CLI, Amp, Claude Code, Codex, Hermes Agent, OpenCode, and OpenClaw all read the same `SKILL.md` format.\n/book-to-skill <path|folder|glob> [skill-name]   # convert local files (PDF, EPUB, DOCX, MD…)\n/book-to-skill search \"",
      "readme": [
        "You buy a great technical book. You read it once. Three months later you can't remember chapter 7 existed.",
        "The usual workarounds don't help:",
        "- 📄 \"Let me just search the PDF\" → you get a list of pages, not answers"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 24341,
      "rank": 44
    },
    {
      "id": "claude-bughunter",
      "name": "Claude-BugHunter",
      "domain": "ops",
      "desc": "Built by — Bug Hunting & GenAI Security Research.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "elementalsouls",
      "repo": "elementalsouls/Claude-BugHunter",
      "repoUrl": "https://github.com/elementalsouls/Claude-BugHunter",
      "stars": 39554,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## What is this?\n\n`claude-bughunter` is a drop-in skill bundle for the [Claude Code skills system](https://docs.claude.com/en/docs/claude-code/skills). Install once and Claude Code stops being a chatbot and starts behaving like a senior bug-hunting researcher or red-team operator: it knows the techniques, the chain templates, the VRT mappings, the platform CVE chains, and the hygiene — and it stays in scope.\n\nFour layers stack:\n\n- **Think** — `bb-methodology` + `redteam-mindset`: the 5-phase non-linear workflow, critical-thinking framework, and red-team operator discipline.\n- **Hunt webapps** — 58 `hunt-*` skills curated from 681 disclosed HackerOne reports: per-class detection patterns, payloads, bypass tables, and chain templates.\n- **Hit the perimeter** — enterprise platform chains (M365/Entra, Okta, vCenter, SSL-VPN appliances, SharePoint, cloud IAM): current 2024–2026 CVE chains + post-credential escalation.\n- **Ship it** — `triage-validation` + reporting + `evidence-hygiene`: the 7-Question Gate, VRT-aware severity, OOS rebuttals, PII redaction, and red-team deliverables.\n\nAll triggered automatically by topic — describe what you're testing in plain English and the relevant sk",
      "readme": [
        "claude-bughunter is a drop-in skill bundle for the . Install once and Claude Code stops being a chatbot and starts behaving like a senior bug-hunting researcher or red-team operator: it knows the tech",
        "Four layers stack:",
        "- Think — bb-methodology + redteam-mindset: the 5-phase non-linear workflow, critical-thinking framework, and red-team operator discipline."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 23732,
      "rank": 45
    },
    {
      "id": "langfuse",
      "name": "langfuse",
      "domain": "ops",
      "desc": "Feature Request",
      "license": "UNKNOWN",
      "version": "2026-12-19",
      "author": "langfuse",
      "repo": "langfuse/langfuse",
      "repoUrl": "https://github.com/langfuse/langfuse",
      "stars": 38815,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n  # Get a copy of the latest Langfuse repository\n  git clone --depth=1 https://github.com/langfuse/langfuse.git\n  cd langfuse\n\n  # Run the langfuse docker compose\n  docker compose up\n  \nInstall the Langfuse Agent Skill from github.com/langfuse/skills\nand use it to add tracing to this application with Langfuse\nfollowing best practices.\n",
      "readme": [
        "git clone --depth=1 https://github.com/langfuse/langfuse.git",
        "docker compose up",
        "Install the Langfuse Agent Skill from github.com/langfuse/skills"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 23289,
      "rank": 46
    },
    {
      "id": "claude-code",
      "name": "claude-code",
      "domain": "code",
      "desc": "A collection of official Agent Skills from leading development teams and the community.",
      "license": "MIT",
      "version": "2026-12-15",
      "author": "VoltAgent",
      "repo": "VoltAgent/claude-code-skills",
      "repoUrl": "https://github.com/VoltAgent/claude-code-skills",
      "stars": 38226,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-15",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 22935,
      "rank": 47
    },
    {
      "id": "performing-memory-forensics-with-volatility3",
      "name": "performing-memory-forensics-with-volatility3",
      "domain": "test",
      "desc": "Analyze memory dumps to extract running processes, network connections, injected code, and malware artifacts using the Volatility3 framework.",
      "license": "Apache-2.0",
      "version": "1.2",
      "author": "mukul975",
      "repo": "mukul975/Anthropic-Cybersecurity-Skills",
      "repoUrl": "https://github.com/mukul975/Anthropic-Cybersecurity-Skills",
      "stars": 37765,
      "updatedDays": 9,
      "updated": "9 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "> ⚠️ **Community Project** — This is an independent, community-created project. Not affiliated with Anthropic PBC.\n>\n> 🔐 **Authorized & lawful use only.** This library includes offensive and dual-use techniques (e.g. red-team C2, phishing simulation, exploitation) intended for **authorized penetration testing, security research, defense, and education**. Only use them against systems you own or have **explicit written permission** to test, and comply with all applicable laws and rules of engagement. You are solely responsible for how you use these skills. See [SECURITY.md](SECURITY.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).\n\n## Give any AI agent the security skills of a senior analyst\n\nA junior analyst knows which Volatility3 plugin to run on a suspicious memory dump, which Sigma rules catch Kerberoasting, and how to scope a cloud breach across three providers. **Your AI agent doesn't — unless you give it these skills.**\n\nThis repo contains **818 structured cybersecurity skills** spanning **34 security domains**, each following the [agentskills.io](https://agentskills.io) open standard.  The library maps across **six industry frameworks** — MITRE ATT&CK, NIST CSF 2.0, MITRE ",
      "readme": [
        "A junior analyst knows which Volatility3 plugin to run on a suspicious memory dump, which Sigma rules catch Kerberoasting, and how to scope a cloud breach across three providers. Your AI agent doesn't",
        "This repo contains 818 structured cybersecurity skills spanning 34 security domains, each following the open standard. The library maps across six industry frameworks — MITRE ATT&CK, NIST CSF 2.0, MIT",
        "Each skill maps to the frameworks that fit its subject — ATT&CK and NIST CSF are near-universal, while ATLAS, AI RMF, D3FEND, and F3 apply where they're relevant. Framework coverage across the 817 ski"
      ],
      "versions": [
        {
          "v": "1.2",
          "d": "索引自最近一次提交",
          "t": "9 天前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "pm"
      ],
      "installs": 22659,
      "rank": 48
    },
    {
      "id": "claude-seo",
      "name": "claude-seo",
      "domain": "doc",
      "desc": "Claude SEO (claude-seo): free, open-source SEO audit plugin for Claude Code by Agrici Daniel.",
      "license": "MIT",
      "version": "2026-12-16",
      "author": "AgriciDaniel",
      "repo": "AgriciDaniel/claude-seo",
      "repoUrl": "https://github.com/AgriciDaniel/claude-seo",
      "stars": 36253,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "# Schema Markup Report: rankenstein.pro/about\n\n| Metric              | Value                                       |\n|---------------------|---------------------------------------------|\n| JSON-LD Blocks      | 3                                           |\n| Schema Types        | Organization, WebSite, SoftwareApplication  |\n| Critical Issues     | 2                                           |\n| Warnings            | 5                                           |\n| Passed Checks       | 18                                          |\n| Overall Grade       | B+ (solid foundation, actionable gaps)      |\n\n**Critical Issue:** The `founder` property only includes Daniel Agrici.\nBenjamin Samar (Co-Founder and Technical Director) is displayed on the page\nbut absent from the schema. This content-schema mismatch can confuse search engines.\n\n# Schema Markup Report: rankenstein.pro/about\n\n| Metric              | Value                                       |\n|---------------------|---------------------------------------------|\n| JSON-LD Blocks      | 3                                           |\n| Schema Types        | Organization, WebSite, SoftwareApplication  |\n| Critical Issues     | 2      ",
      "readme": [
        "Critical Issue: The founder property only includes Daniel Agrici.",
        "Benjamin Samar (Co-Founder and Technical Director) is displayed on the page",
        "but absent from the schema. This content-schema mismatch can confuse search engines."
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 21751,
      "rank": 49
    },
    {
      "id": "claude-code-templates",
      "name": "claude-code-templates",
      "domain": "data",
      "desc": "An open catalog of components for Claude Code, installable with one command.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "davila7",
      "repo": "davila7/claude-code-templates",
      "repoUrl": "https://github.com/davila7/claude-code-templates",
      "stars": 35119,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n# Browse the catalog and install interactively\nnpx claude-code-templates@latest\n\n# Install one component\nnpx claude-code-templates@latest --skill creative-design/frontend-design\n\n# Install a stack in one command\nnpx claude-code-templates@latest \\\n  --agent development-team/frontend-developer \\\n  --command testing/generate-tests \\\n  --mcp integration/github-integration\n\nnpx claude-code-templates@latest --skill creative-design/frontend-design\nnpx claude-code-templates@latest --agent development-tools/code-reviewer\nnpx claude-code-templates@latest --command performance/optimize-bundle-size\nnpx claude-code-templates@latest --mcp database/postgresql-integration\nnpx claude-code-templates@latest --setting mcp/mcp-timeouts\nnpx claude-code-templates@latest --hook git/conventional-commits\nnpx claude-code-templates@latest --mod security/secret-redactor      # Claude Code 2.1.287+\nnpx claude-code-templates@latest --loop engineering/docs-sweep-loop  # also installs the components the loop uses\nnpx claude-code-templates@latest --plugin productivity/champion-kit  # via the aitmpl marketplace, Claude Code 2.1.288+\n",
      "readme": [
        "npx claude-code-templates@latest",
        "npx claude-code-templates@latest --skill creative-design/frontend-design",
        "npx claude-code-templates@latest \\"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 21071,
      "rank": 50
    },
    {
      "id": "frontend-slides",
      "name": "frontend-slides",
      "domain": "design",
      "desc": "A coding-agent skill for creating stunning HTML presentations — from scratch or by converting PowerPoint files. It is packaged as a Claude C",
      "license": "MIT",
      "version": "2026-06-23",
      "author": "zarazhangrui",
      "repo": "zarazhangrui/frontend-slides",
      "repoUrl": "https://github.com/zarazhangrui/frontend-slides",
      "stars": 34752,
      "updatedDays": 178,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/plugin marketplace add https://github.com/zarazhangrui/frontend-slides\n\n/plugin install frontend-slides@frontend-slides\n\n# Create the skill directory\nmkdir -p ~/.claude/skills/frontend-slides/scripts\n\n# Copy the user-facing skill files\ncp SKILL.md STYLE_PRESETS.md viewport-base.css html-template.md animation-patterns.md ~/.claude/skills/frontend-slides/\ncp -R bold-template-pack ~/.claude/skills/frontend-slides/\ncp scripts/extract-pptx.py scripts/deploy.sh scripts/export-pdf.sh ~/.claude/skills/frontend-slides/scripts/\n\ngit clone https://github.com/zarazhangrui/frontend-slides.git ~/.claude/skills/frontend-slides\n\nhttps://github.com/zarazhangrui/frontend-slides\n\n/frontend-slides:frontend-slides\n\n> \"I want to create a pitch deck for my AI startup\"\n\n/frontend-slides:frontend-slides\n\n> \"Convert my presentation.pptx to a web slideshow\"\n\nbash scripts/deploy.sh ./my-deck/\n# or\nbash scripts/deploy.sh ./presentation.html\n",
      "readme": [
        "/plugin marketplace add https://github.com/zarazhangrui/frontend-slides",
        "/plugin install frontend-slides@frontend-slides",
        "mkdir -p ~/.claude/skills/frontend-slides/scripts"
      ],
      "versions": [
        {
          "v": "2026-06-23",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 20851,
      "rank": 51
    },
    {
      "id": "cognee",
      "name": "cognee",
      "domain": "data",
      "desc": "Cognee - The Free Open-Source AI Memory Platform for Agents",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "topoteretes",
      "repo": "topoteretes/cognee",
      "repoUrl": "https://github.com/topoteretes/cognee",
      "stars": 34079,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nimport asyncio\n\nimport cognee\n\n\nasync def main():\n    # Store permanently in the knowledge graph (runs add + cognify + improve)\n    await cognee.remember(\"Cognee turns documents into AI memory.\")\n\n    # Store in session memory (fast cache, syncs to graph in background)\n    await cognee.remember(\"User prefers detailed explanations.\", session_id=\"chat_1\")\n\n    # Query with auto-routing (picks best search strategy automatically)\n    results = await cognee.recall(\"What does Cognee do?\")\n    for result in results:\n        print(result)\n\n    # Query session memory first, fall through to graph if needed\n    results = await cognee.recall(\"What does the user prefer?\", session_id=\"chat_1\")\n    for result in results:\n        print(result)\n\n    # Delete when done\n    await cognee.forget(dataset=\"main_dataset\")\n\n\nif __name__ == \"__main__\":\n    asyncio.run(main())\n\ncognee-cli remember \"Cognee turns documents into AI memory.\"\ncognee-cli recall \"What does Cognee do?\"\ncognee-cli forget --all\n\nclaude plugin marketplace add topoteretes/cognee-integrations\nclaude plugin install cognee-memory@cognee\n\ncodex plugin marketplace add topoteretes/cognee-integrations --ref main\ncodex plugin add cognee@cognee",
      "readme": [
        "import asyncio",
        "import cognee",
        "async def main():"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 20447,
      "rank": 52
    },
    {
      "id": "cli",
      "name": "cli",
      "domain": "code",
      "desc": "One CLI for all of Google Workspace — built for humans and AI agents.",
      "license": "Apache-2.0",
      "version": "2026-12-15",
      "author": "googleworkspace",
      "repo": "googleworkspace/cli",
      "repoUrl": "https://github.com/googleworkspace/cli",
      "stars": 32820,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ncargo install --git https://github.com/googleworkspace/cli --locked\n\ngws auth setup     # walks you through Google Cloud project config\ngws auth login     # subsequent OAuth login\ngws drive files list --params '{\"pageSize\": 5}'\n\n# List the 10 most recent files\ngws drive files list --params '{\"pageSize\": 10}'\n\n# Create a spreadsheet\ngws sheets spreadsheets create --json '{\"properties\": {\"title\": \"Q1 Budget\"}}'\n\n# Send a Chat message\ngws chat spaces messages create \\\n  --params '{\"parent\": \"spaces/xyz\"}' \\\n  --json '{\"text\": \"Deploy complete.\"}' \\\n  --dry-run\n\n# Introspect any method's request/response schema\ngws schema drive.files.list\n\n# Stream paginated results as NDJSON\ngws drive files list --params '{\"pageSize\": 100}' --page-all | jq -r '.files[].name'\n\ngws auth setup       # one-time: creates a Cloud project, enables APIs, logs you in\ngws auth login       # subsequent scope selection and login\n\n> gws auth login -s drive,gmail,sheets\n> \n   gws auth export --unmasked > credentials.json\n   \n   export GOOGLE_WORKSPACE_CLI_CREDENTIALS_FILE=/path/to/credentials.json\n   gws drive files list   # just works\n   \nexport GOOGLE_WORKSPACE_CLI_CREDENTIALS_FILE=/path/to/service-account.json\n",
      "readme": [
        "cargo install --git https://github.com/googleworkspace/cli --locked",
        "gws auth setup walks you through Google Cloud project config",
        "gws auth login subsequent OAuth login"
      ],
      "versions": [
        {
          "v": "2026-12-15",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 19692,
      "rank": 53
    },
    {
      "id": "huashu-design",
      "name": "huashu-design",
      "domain": "doc",
      "desc": "🌐 中文 English README →",
      "license": "MIT",
      "version": "2026-12-10",
      "author": "alchaincyf",
      "repo": "alchaincyf/huashu-design",
      "repoUrl": "https://github.com/alchaincyf/huashu-design",
      "stars": 32536,
      "updatedDays": 8,
      "updated": "8 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<p align=\"center\">\n  <img src=\"https://github.com/alchaincyf/huashu-design/releases/download/v3.0.0/launch-3.0.gif\" alt=\"huashu-design 3.0 发布片\" width=\"100%\">\n</p>\n\n<p align=\"center\"><sub>\n  ▲ 3.0 发布片 · 32 秒 · 片里每一页设计都是 3.0 自己做的，剪辑用的是 <a href=\"https://github.com/alchaincyf/huashu-motion\">huashu-motion</a><br>\n  👉 <a href=\"https://github.com/alchaincyf/huashu-design/releases/download/v3.0.0/launch-3.0.mp4\">下载 MP4（1080p · 含配乐 · 24MB）</a> ·\n  <a href=\"https://www.huasheng.ai/huashu-design-hero/\">2.0 的带音效 HTML 互动版</a>\n</sub></p>\n\n> npm i -g skills@latest        # 或 npx skills@latest add alchaincyf/huashu-design\n> \n> git clone https://github.com/alchaincyf/huashu-design.git ~/.claude/skills/huashu-design\n> \n帮我去GitHub：https://github.com/alchaincyf/huashu-design 安装这个skill的最新版本\n\ndsh plugin --profile desktop add github:alchaincyf/huashu-design\n\n「做一份 AI 心理学的演讲 PPT，推荐 3 个风格方向让我选」\n「做个 AI 番茄钟 iOS 原型，4 个核心屏幕要真能点击」\n「把这段逻辑做成 60 秒动画，导出 MP4 和 GIF」\n「帮我对这个设计做一个 6 维度评审」\n\nhuashu-design/\n├── SKILL.md                 # 主文档（给 agent 读）\n├── README.md                # 中文 README（默认，本文件）\n├── README.en.md             # 英文 README\n├── test-prompts.json        # 手动冒烟提示词（8 条）\n├── assets/                  # Starter Co",
      "readme": [
        "▲ 3.0 发布片 · 32 秒 · 片里每一页设计都是 3.0 自己做的，剪辑用的是 huashu-motion",
        "👉 下载 MP4（1080p · 含配乐 · 24MB） ·",
        "帮我去GitHub：https://github.com/alchaincyf/huashu-design 安装这个skill的最新版本"
      ],
      "versions": [
        {
          "v": "2026-12-10",
          "d": "索引自最近一次提交",
          "t": "8 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 19521,
      "rank": 54
    },
    {
      "id": "anatomy",
      "name": "anatomy",
      "domain": "data",
      "desc": "A Claude skill that explains an idea by building it as a real, working object.Also runs in Antigravity, OpenCode, Codex and MiniMax Code.Cra",
      "license": "MIT",
      "version": "2026-10-18",
      "author": "wheresryan22",
      "repo": "wheresryan22/anatomy",
      "repoUrl": "https://github.com/wheresryan22/anatomy",
      "stars": 31842,
      "updatedDays": 61,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/anatomy explain how a token bucket rate limiter works, interactive\n\nmkdir -p ~/.claude/skills/anatomy && curl -L https://github.com/wheresryan22/anatomy/archive/refs/heads/main.tar.gz | tar -xz --strip-components=1 -C ~/.claude/skills/anatomy\n\nmkdir -p ~/.gemini/antigravity/skills/anatomy && curl -L https://github.com/wheresryan22/anatomy/archive/refs/heads/main.tar.gz | tar -xz --strip-components=1 -C ~/.gemini/antigravity/skills/anatomy\n\nmkdir -p ~/.config/opencode/skills/anatomy && curl -L https://github.com/wheresryan22/anatomy/archive/refs/heads/main.tar.gz | tar -xz --strip-components=1 -C ~/.config/opencode/skills/anatomy\n\n   approval_policy = \"on-request\"\n   sandbox_mode = \"workspace-write\"\n\n   [sandbox_workspace_write]\n   network_access = true\n   writable_roots = [\"/tmp\"]\n   \n/anatomy explain how a token bucket rate limiter works, interactive\n\n/anatomy a figure for our Next.js docs on database connection pooling: a pool of 10 connections, requests borrow one and give it back, and when all 10 are busy new requests wait in a queue. A React component plus a static HTML preview, dark theme.\n\n/anatomy an isometric SVG explaining how a CDN edge cache works, cache hit vs miss, ",
      "readme": [
        "/anatomy explain how a token bucket rate limiter works, interactive",
        "mkdir -p ~/.claude/skills/anatomy && curl -L https://github.com/wheresryan22/anatomy/archive/refs/heads/main.tar.gz tar -xz --strip-components=1 -C ~/.claude/skills/anatomy",
        "mkdir -p ~/.gemini/antigravity/skills/anatomy && curl -L https://github.com/wheresryan22/anatomy/archive/refs/heads/main.tar.gz tar -xz --strip-components=1 -C ~/.gemini/antigravity/skills/anatomy"
      ],
      "versions": [
        {
          "v": "2026-10-18",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 19105,
      "rank": 55
    },
    {
      "id": "tencentdb-agent-memory",
      "name": "TencentDB-Agent-Memory",
      "domain": "doc",
      "desc": "Start all three services in one go (memory-core + memory-hub + proxy):",
      "license": "UNKNOWN",
      "version": "2026-12-19",
      "author": "TencentCloud",
      "repo": "TencentCloud/TencentDB-Agent-Memory",
      "repoUrl": "https://github.com/TencentCloud/TencentDB-Agent-Memory",
      "stars": 31548,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<td>\n   <video src=\"https://github.com/user-attachments/assets/efb1a808-1f86-4cfe-802c-f7453f7ca938\" width=\"100%\" controls autoplay loop muted playsinline></video>\n</td>\n\n# Installation\n\nStart all three services in one go (`memory-core` + `memory-hub` + `proxy`):\n\n```bash\ngit clone https://github.com/TencentCloud/TencentDB-Agent-Memory.git\ncd TencentDB-Agent-Memory/deploy/global-images\ncp .env.example .env\n$EDITOR .env       # Fill in two sets of LLM parameters (memory group + proxy group)\n./start-all.sh     # Launch everything with one command; when finished, it prints a one-liner you can paste directly into Claude\n```\n\nOpen the panel: [http://localhost:8125](http://localhost:8125).\n\nComplete installation documentation (standalone Memory Hub deployment, Proxy + Claude Code / CodeBuddy usage, stop and cleanup, port reference, etc.) is available in [**INSTALL.md**](./INSTALL.md) (中文: [INSTALL_CN.md](./INSTALL_CN.md)).\nThe MongoDB storage backend is **experimental** (off by default); see\n[INSTALL.md · MongoDB storage backend](./INSTALL.md#optional-mongodb-storage-backend-experimental-off-by-default).\n\n### Migrating data from an older version\n\nIf you're already on an older release (v1",
      "readme": [
        "Start all three services in one go (memory-core + memory-hub + proxy):",
        "Open the panel: .",
        "Complete installation documentation (standalone Memory Hub deployment, Proxy + Claude Code / CodeBuddy usage, stop and cleanup, port reference, etc.) is available in (中文: )."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 18928,
      "rank": 56
    },
    {
      "id": "guizang-ppt",
      "name": "guizang-ppt",
      "domain": "code",
      "desc": "一个适配 Claude Code / Codex 等 Agent 环境的网页 PPT 技能,用于生成单文件 HTML 横向翻页 PPT、PPT 配图和多平台封面,并内置完整的排练与演讲者模式。",
      "license": "AGPL-3.0",
      "version": "2026-10-30",
      "author": "op7418",
      "repo": "op7418/guizang-ppt-skill",
      "repoUrl": "https://github.com/op7418/guizang-ppt-skill",
      "stars": 31501,
      "updatedDays": 49,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add https://github.com/op7418/guizang-ppt-skill --skill guizang-ppt-skill\n\n帮我安装 guizang-ppt-skill。请把 https://github.com/op7418/guizang-ppt-skill 克隆到 ~/.claude/skills/guizang-ppt-skill,安装完成后检查 SKILL.md、assets/、references/ 是否存在。\n\n帮我更新 guizang-ppt-skill。请进入 ~/.claude/skills/guizang-ppt-skill 执行 git pull,然后告诉我当前最新 commit。\n\n帮我基于这篇文章做一份瑞士风 PPT,控制在 7 页左右,需要 2-3 张配图。\n\n帮我把这份 Markdown 做成杂志风演讲 PPT。\n基于这份 PPT 的核心观点,生成一张公众号 21:9 头图。\n把这张产品截图重新设计成适合 PPT 的 16:10 配图。\n给这份 PPT 补齐演讲备注和每页计划时长,然后用演讲者模式帮我排练。\n\nnpx skills add https://github.com/op7418/guizang-ppt-skill --skill guizang-ppt-skill\n\ngit clone https://github.com/op7418/guizang-ppt-skill.git ~/.claude/skills/guizang-ppt-skill\n\n根据这份大纲给每一页补齐演讲目的、讲述要点、转场和计划时长。没有提供的互动或现场信息不要猜,然后运行演讲模式校验器。\n",
      "readme": [
        "npx skills add https://github.com/op7418/guizang-ppt-skill --skill guizang-ppt-skill",
        "帮我安装 guizang-ppt-skill。请把 https://github.com/op7418/guizang-ppt-skill 克隆到 ~/.claude/skills/guizang-ppt-skill,安装完成后检查 SKILL.md、assets/、references/ 是否存在。",
        "帮我更新 guizang-ppt-skill。请进入 ~/.claude/skills/guizang-ppt-skill 执行 git pull,然后告诉我当前最新 commit。"
      ],
      "versions": [
        {
          "v": "2026-10-30",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 18900,
      "rank": 57
    },
    {
      "id": "qwen-code",
      "name": "qwen-code",
      "domain": "design",
      "desc": "The open-source AI coding agent for your terminal, editor, desktop, browser, and chat.",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "QwenLM",
      "repo": "QwenLM/qwen-code",
      "repoUrl": "https://github.com/QwenLM/qwen-code",
      "stars": 31471,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ncurl -fsSL https://qwen-code-assets.oss-cn-hangzhou.aliyuncs.com/installation/install-qwen-standalone.sh | bash\n\nirm https://qwen-code-assets.oss-cn-hangzhou.aliyuncs.com/installation/install-qwen-standalone.ps1 | iex\n\nnpm install -g @qwen-code/qwen-code@latest\n\nExplain this repository and show me where to start.\n\nimport asyncio\n\nfrom qwen_code_sdk import is_sdk_result_message, query\n\n\nasync def main() -> None:\n    result = query(\n        \"Summarize the repository layout.\",\n        {\n            \"cwd\": \"/path/to/project\",\n            \"path_to_qwen_executable\": \"qwen\",\n        },\n    )\n\n    async for message in result:\n        if is_sdk_result_message(message):\n            print(message[\"result\"])\n\n\nasyncio.run(main())\n\nqwen daemon start\nqwen daemon status\nqwen daemon logs -f\nqwen daemon stop\n\nUse Qwen Code as a coding agent. First, fetch and read this skill reference:\nhttps://raw.githubusercontent.com/QwenLM/qwen-code/refs/heads/main/.qwen/skills/qwen-code-claw/SKILL.md\nThen follow the instructions inside to install, authenticate, and use Qwen Code via acpx for all coding tasks.\n",
      "readme": [
        "curl -fsSL https://qwen-code-assets.oss-cn-hangzhou.aliyuncs.com/installation/install-qwen-standalone.sh bash",
        "irm https://qwen-code-assets.oss-cn-hangzhou.aliyuncs.com/installation/install-qwen-standalone.ps1 iex",
        "npm install -g @qwen-code/qwen-code@latest"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 18882,
      "rank": 58
    },
    {
      "id": "claude",
      "name": "claude",
      "domain": "ops",
      "desc": "435 production-ready skills for Claude Code and 12 other coding agents, covering engineering, product, marketing, compliance, finance and th",
      "license": "MIT",
      "version": "2026-12-05",
      "author": "alirezarezvani",
      "repo": "alirezarezvani/claude-skills",
      "repoUrl": "https://github.com/alirezarezvani/claude-skills",
      "stars": 31424,
      "updatedDays": 14,
      "updated": "14 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## What Are Claude Code Skills & Agent Plugins?\n\nClaude Code skills (also called agent skills or coding agent plugins) are modular instruction packages that give AI coding agents domain expertise they don't have out of the box. Each skill includes:\n\n- **SKILL.md** — structured instructions, workflows, and decision frameworks\n- **Python tools** — 824 CLI scripts (all stdlib-only, zero pip installs)\n- **Reference docs** — 931 templates, checklists, and domain-specific knowledge files\n\n**One repo, thirteen platforms.** Works natively as Claude Code plugins, Codex agent skills, Gemini CLI skills, Hermes Agent skills, Mistral Vibe skills, and converts to more tools via `scripts/convert.sh`. All 873 Python tools run anywhere Python runs.\n\n### Skills vs Agents vs Personas\n\n| | Skills | Agents | Personas |\n|---|---|---|---|\n| **Purpose** | How to execute a task | What task to do | Who is thinking |\n| **Scope** | Single domain | Single domain | Cross-domain |\n| **Voice** | Neutral | Professional | Personality-driven |\n| **Example** | \"Follow these steps for SEO\" | \"Run a security audit\" | \"Think like a startup CTO\" |\n\nAll three work together. See [Orchestration](#orchestration) for how to c",
      "readme": [
        "Claude Code skills (also called agent skills or coding agent plugins) are modular instruction packages that give AI coding agents domain expertise they don't have out of the box. Each skill includes:",
        "- SKILL.md — structured instructions, workflows, and decision frameworks",
        "- Python tools — 824 CLI scripts (all stdlib-only, zero pip installs)"
      ],
      "versions": [
        {
          "v": "2026-12-05",
          "d": "索引自最近一次提交",
          "t": "14 天前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 18854,
      "rank": 59
    },
    {
      "id": "nanoclaw",
      "name": "nanoclaw",
      "domain": "ops",
      "desc": "An AI assistant that runs agents securely in their own containers. Lightweight, built to be easily understood and completely customized for",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "nanocoai",
      "repo": "nanocoai/nanoclaw",
      "repoUrl": "https://github.com/nanocoai/nanoclaw",
      "stars": 31316,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 1
      },
      "skillmd": "<div align=\"center\">\n\n### <img src=\"https://img.shields.io/badge/NEW!-2EB67D?style=for-the-badge\" alt=\"NEW!\" valign=\"middle\"> Agents in Slack: one app per agent <img src=\"assets/slack-icon.svg\" alt=\"\" width=\"22\" valign=\"middle\">\n\nWith a free NanoClaw account, setup provisions each agent its own Slack app: manifest, avatar, and workspace install, no tokens to paste.\nSpawn teammates from chat: every one gets its own bot identity, container, and memory, with shared rooms and canvases.\n\n[![Quick Start](https://img.shields.io/badge/Quick%20Start%20%E2%86%92-4A154B?style=for-the-badge)](#quick-start)\n\n</div>\n\n> I want to install NanoClaw, a self-hosted assistant that runs agents in containers and connects them to messaging apps. The official repository is https://github.com/nanocoai/nanoclaw. Check whether this computer is ready to run its setup script, nanoclaw.sh. Use read-only checks.\n>\n> Read the requirements for my checkout, or use https://docs.nanoclaw.dev/installation if I haven't cloned it yet. Check the OS (including WSL2 on Windows), Git, Bash, Node.js, pnpm, and jq. Check whether Docker is installed and whether my user can reach its daemon.\n>\n> Tell me whether I'm ready to run",
      "readme": [
        "With a free NanoClaw account, setup provisions each agent its own Slack app: manifest, avatar, and workspace install, no tokens to paste.",
        "Spawn teammates from chat: every one gets its own bot identity, container, and memory, with shared rooms and canvases.",
        "](quick-start)"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 18789,
      "rank": 60
    },
    {
      "id": "lemo-opuscar",
      "name": "lemo-opuscar",
      "domain": "code",
      "desc": "99 film styles for your coding agent. Pick one, bring your story, and the agent makes the film, entirely in code.",
      "license": "UNKNOWN",
      "version": "2026-11-26",
      "author": "lemomo-ai",
      "repo": "lemomo-ai/lemo-opuscar",
      "repoUrl": "https://github.com/lemomo-ai/lemo-opuscar",
      "stars": 30942,
      "updatedDays": 22,
      "updated": "22 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nMake a film in the Neon Tubes style about the coffee farm my family runs.\n\nclaude plugin marketplace add lemomo-ai/lemo-opuscar\nclaude plugin install lemo-opuscar@lemolab\n\ngit clone https://github.com/lemomo-ai/lemo-opuscar.git\ncd lemo-opuscar\nclaude\n\nclaude plugin marketplace update lemolab && claude plugin update lemo-opuscar@lemolab\n\nclaude plugin uninstall lemo-opuscar@lemolab\n",
      "readme": [
        "Make a film in the Neon Tubes style about the coffee farm my family runs.",
        "claude plugin marketplace add lemomo-ai/lemo-opuscar",
        "claude plugin install lemo-opuscar@lemolab"
      ],
      "versions": [
        {
          "v": "2026-11-26",
          "d": "索引自最近一次提交",
          "t": "22 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 18565,
      "rank": 61
    },
    {
      "id": "aitoearn",
      "name": "AiToEarn",
      "domain": "code",
      "desc": "Monetize Publish Engage Create —— 一站式 AI 内容变现平台。",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "yikart",
      "repo": "yikart/AiToEarn",
      "repoUrl": "https://github.com/yikart/AiToEarn",
      "stars": 30404,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n请给我的 Codex 安装 AiToEarn 中国版。按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 运行安装脚本，参数用 --client codex --edition cn，从返回的 marketplace_root 安装插件。确认 Codex 已启用 aitoearn-cn 并连接到 https://aitoearn.cn/api/ai/agent/mcp，需要 OAuth 授权时引导我完成，然后列出可用的发布渠道。\n\n请给我的 Codex 安装 AiToEarn 国际版。按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 运行安装脚本，参数用 --client codex --edition ai，从返回的 marketplace_root 安装插件。确认 Codex 已启用 aitoearn 并连接到 https://aitoearn.ai/api/ai/agent/mcp，需要 OAuth 授权时引导我完成，然后列出可用的发布渠道。\n\n请按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 用参数 --client doubao --edition cn 为 豆包 安装 AiToEarn（aitoearn.cn），并按包内连接指南引导我授权和验证发布渠道。\n\n请按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 用参数 --client doubao --edition ai 为 豆包 安装 AiToEarn（aitoearn.ai），并按包内连接指南引导我授权和验证发布渠道。\n\n请通过 DeepSeek Harness 插件市场安装 AiToEarn 中国版，并按包内连接指南用 aitoearn login 完成授权。核对连接地址并调用 list_channel_platforms 验证。目标地址为 https://aitoearn.cn/api/ai/agent/mcp\n\n请通过 DeepSeek Harness 插件市场安装 AiToEarn，并按包内连接指南将此插件配置为国际站（site: ai）。用 aitoearn login --site ai 完成授权，核对连接地址并调用 list_channel_platforms 验证。目标地址为 https://aitoearn.ai/api/ai/agent/mcp\n\n请按 https://docs.aitoearn.ai/zh/use/installe",
      "readme": [
        "请给我的 Codex 安装 AiToEarn 中国版。按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 运行安装脚本，参数用 --client codex --edition cn，从返回的 marketplace_root 安装插件。确认 Codex 已启用 aitoearn-cn 并连接到 https://a",
        "请给我的 Codex 安装 AiToEarn 国际版。按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 运行安装脚本，参数用 --client codex --edition ai，从返回的 marketplace_root 安装插件。确认 Codex 已启用 aitoearn 并连接到 https://aito",
        "请按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 用参数 --client doubao --edition cn 为 豆包 安装 AiToEarn（aitoearn.cn），并按包内连接指南引导我授权和验证发布渠道。"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 18242,
      "rank": 62
    },
    {
      "id": "pm",
      "name": "pm",
      "domain": "test",
      "desc": "Designed for Claude Code and Cowork. Skills compatible with other AI assistants.",
      "license": "MIT",
      "version": "2026-11-08",
      "author": "phuryn",
      "repo": "phuryn/pm-skills",
      "repoUrl": "https://github.com/phuryn/pm-skills",
      "stars": 28845,
      "updatedDays": 40,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Available Plugins\n\n<details>\n<summary><strong>1. pm-product-discovery</strong> — Ideation, experiments, assumption testing, OSTs, interviews (13 skills, 5 commands)</summary>\n\n**Skills (13):**\n\n- `brainstorm-ideas-existing` — Multi-perspective ideation for existing products (PM, Designer, Engineer)\n- `brainstorm-ideas-new` — Ideation for new products in initial discovery\n- `brainstorm-experiments-existing` — Design experiments to test assumptions for existing products\n- `brainstorm-experiments-new` — Design lean startup pretotypes for new products (Alberto Savoia)\n- `identify-assumptions-existing` — Identify risky assumptions across Value, Usability, Viability, and Feasibility\n- `identify-assumptions-new` — Identify risky assumptions across 8 risk categories including Go-to-Market, Strategy, and Team\n- `prioritize-assumptions` — Prioritize assumptions using an Impact × Risk matrix with experiment suggestions\n- `prioritize-features` — Prioritize a feature backlog based on impact, effort, risk, and strategic alignment\n- `analyze-feature-requests` — Analyze and categorize customer feature requests by theme and strategic fit\n- `opportunity-solution-tree` — Build an Opportunity Solut",
      "readme": [
        "- brainstorm-ideas-existing — Multi-perspective ideation for existing products (PM, Designer, Engineer)",
        "- brainstorm-ideas-new — Ideation for new products in initial discovery",
        "- brainstorm-experiments-existing — Design experiments to test assumptions for existing products"
      ],
      "versions": [
        {
          "v": "2026-11-08",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 17307,
      "rank": 63
    },
    {
      "id": "planning-with-files",
      "name": "planning-with-files",
      "domain": "doc",
      "desc": "Planning with Files for coding agents",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "OthmanAdi",
      "repo": "OthmanAdi/planning-with-files",
      "repoUrl": "https://github.com/OthmanAdi/planning-with-files",
      "stars": 28671,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<a name=\"how-does-planning-with-files-stop-an-ai-agent-from-losing-the-plan\"></a>\n\n## How do you keep AI coding agents from forgetting requirements?\n\nSave each requirement with a check that would fail if the agent missed it. Keep that record in your project so you can inspect it, switch agents or resume after `/clear`. On supported hosts, active hooks bring the selected plan back into the conversation.\n\n| What can go wrong | What to keep on disk | What to ask the agent |\n|---|---|---|\n| **Context drift**. The conversation gets long and the agent forgets a constraint. | `task_plan.md` holds the goal, constraints and next step. | “What must still be true after this change?” |\n| **Plan drift**. A new request silently replaces an earlier one. | `findings.md` records decisions and the reasons behind them. | “Which earlier requirements still apply?” |\n| **Hallucinated completion**. The agent reports success with missing or stale tests. | `progress.md` records what ran, what failed and which version was checked. | “Show me the result for each requirement on the current files.” |\n\nUse the [optional verification guard](skills/planning-with-files/verification.md) to check whether recorded ev",
      "readme": [
        "Save each requirement with a check that would fail if the agent missed it. Keep that record in your project so you can inspect it, switch agents or resume after /clear. On supported hosts, active hook",
        "Use the to check whether recorded evidence is current. You still need to choose tests that cover the actual risks. Automatic recovery reads project planning files only. Reading earlier session records",
        "The skill works across 60+ agents through the Agent Skills standard. Native integrations include Claude Code, Codex CLI, Qoder CLI, Pi, Hermes Agent, OpenCode, and DeepSeek Harness."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 17202,
      "rank": 64
    },
    {
      "id": "ego-lite",
      "name": "ego-lite",
      "domain": "code",
      "desc": "The fastest browser for AI agents to run web automation",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "citrolabs",
      "repo": "citrolabs/ego-lite",
      "repoUrl": "https://github.com/citrolabs/ego-lite",
      "stars": 28632,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nSet up ego lite for me: https://github.com/citrolabs/ego-lite\n\nRead `skills/ego-browser/references/install.md` and follow the steps to install ego lite.\n\nego-browser follow @ego_agent on x.com for me\n",
      "readme": [
        "Set up ego lite for me: https://github.com/citrolabs/ego-lite",
        "Read skills/ego-browser/references/install.md and follow the steps to install ego lite.",
        "ego-browser follow @ego_agent on x.com for me"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 17179,
      "rank": 65
    },
    {
      "id": "baoyu",
      "name": "baoyu",
      "domain": "design",
      "desc": "Skills shared by Baoyu for improving daily work efficiency with AI Agents (Claude Code, Codex, etc.).",
      "license": "MIT",
      "version": "2026-11-20",
      "author": "JimLiu",
      "repo": "JimLiu/baoyu-skills",
      "repoUrl": "https://github.com/JimLiu/baoyu-skills",
      "stars": 28516,
      "updatedDays": 29,
      "updated": "29 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "# Optional: only set when WeChat's IP allowlist excludes your local machine\nremote_publish_host: server.example.com\nremote_publish_user: deploy\nremote_publish_identity_file: ~/.ssh/id_ed25519\n\n<project>/.agents/skills/baoyu-cover-image/SKILL.md\n<project>/.agents/skills/baoyu-article-illustrator/SKILL.md\n<project>/.agents/skills/baoyu-post-to-wechat/SKILL.md\n\n# Preview what would be published\n./scripts/sync-clawhub.sh --dry-run\n\n# Publish all changed skills from ./skills\n./scripts/sync-clawhub.sh --all\n\nclawhub install baoyu-image-gen\nclawhub install baoyu-markdown-to-html\n\n/plugin marketplace add JimLiu/baoyu-skills\n\n# Install the marketplace's single plugin\n/plugin install baoyu-skills@baoyu-skills\n\n# Auto-select style and layout\n/baoyu-xhs-images posts/ai-future/article.md\n\n# Specify style\n/baoyu-xhs-images posts/ai-future/article.md --style notion\n\n# Specify layout\n/baoyu-xhs-images posts/ai-future/article.md --layout dense\n\n# Combine style and layout\n/baoyu-xhs-images posts/ai-future/article.md --style notion --layout list\n\n# Override palette\n/baoyu-xhs-images posts/ai-future/article.md --style notion --palette macaron\n\n# Direct content input\n/baoyu-xhs-images 今日星座运势\n\n# Non-int",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-11-20",
          "d": "索引自最近一次提交",
          "t": "29 天前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 17109,
      "rank": 66
    },
    {
      "id": "agentskills",
      "name": "agentskills",
      "domain": "doc",
      "desc": "A standardized way to give AI agents new capabilities and expertise.",
      "license": "Apache-2.0",
      "version": "2026-11-04",
      "author": "agentskills",
      "repo": "agentskills/agentskills",
      "repoUrl": "https://github.com/agentskills/agentskills",
      "stars": 28260,
      "updatedDays": 44,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nmy-skill/\n├── SKILL.md          # Required: metadata + instructions\n├── scripts/          # Optional: executable code\n├── references/       # Optional: documentation\n├── assets/           # Optional: templates, resources\n└── ...               # Any additional files or directories\n",
      "readme": [
        "├── SKILL.md Required: metadata + instructions",
        "├── scripts/ Optional: executable code",
        "├── references/ Optional: documentation"
      ],
      "versions": [
        {
          "v": "2026-11-04",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 16956,
      "rank": 67
    },
    {
      "id": "video-shotcraft",
      "name": "video-shotcraft",
      "domain": "test",
      "desc": "Tell Claude Code or Codex \"make a promo for my product\". The agent captures your real pages, picks shots",
      "license": "Apache-2.0",
      "version": "2026-12-17",
      "author": "Vincentwei1021",
      "repo": "Vincentwei1021/video-shotcraft",
      "repoUrl": "https://github.com/Vincentwei1021/video-shotcraft",
      "stars": 27893,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nInstall this skill for me: https://github.com/Vincentwei1021/video-shotcraft\n\nnpx skills add Vincentwei1021/video-shotcraft\n\ngit clone https://github.com/Vincentwei1021/video-shotcraft.git\ncd video-shotcraft\nln -s \"$(pwd)\" ~/.claude/skills/video-shotcraft   # Claude Code\nln -s \"$(pwd)\" ~/.codex/skills/video-shotcraft    # Codex\n\nvideo-shotcraft/\n├── SKILL.md                 # Agent entry point and core production rules\n├── references/\n│   ├── pipeline.md          # End-to-end production workflow\n│   ├── shots/               # 124 shot recipe cards in 10 functional categories\n│   ├── sequences/           # Reusable full-video structures and sequence patterns\n│   ├── aesthetic-rules.md   # Visual QA criteria\n│   ├── music-beat-sync.md   # BGM analysis and beat-sync methodology\n│   ├── sound-design.md      # Sound-design guidance and examples\n│   ├── sfx-sourcing.md      # Freesound search, download, analysis and credits\n│   ├── jianying-export.md   # JianYing (CapCut CN) project-export guide\n│   ├── publish-upload-post.md # Optional social publishing (Upload-Post API)\n│   └── workbench.md         # Motion workbench: manifest contract + editability rules\n├── demos/                   ",
      "readme": [
        "Install this skill for me: https://github.com/Vincentwei1021/video-shotcraft",
        "npx skills add Vincentwei1021/video-shotcraft",
        "git clone https://github.com/Vincentwei1021/video-shotcraft.git"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 16735,
      "rank": 68
    },
    {
      "id": "elephant-goldfish-model",
      "name": "elephant-goldfish-model",
      "domain": "code",
      "desc": "Design with an elephant. Review with a goldfish.",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "google",
      "repo": "google/elephant-goldfish-model",
      "repoUrl": "https://github.com/google/elephant-goldfish-model",
      "stars": 27598,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nagy plugin install https://github.com/google/elephant-goldfish-model\n\nclaude plugin marketplace add google/elephant-goldfish-model\nclaude plugin install egm@egm\n\ncodex plugin marketplace add google/elephant-goldfish-model\ncodex plugin add egm@egm\n\n/egm:egm-review docs/designs/webhooks.md\n\n/egm-brainstorm Add webhook delivery to this project.\n",
      "readme": [
        "agy plugin install https://github.com/google/elephant-goldfish-model",
        "claude plugin marketplace add google/elephant-goldfish-model",
        "claude plugin install egm@egm"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 16558,
      "rank": 69
    },
    {
      "id": "distilly",
      "name": "distilly",
      "domain": "doc",
      "desc": "Formerly: Colleague Skill / colleague-skill.",
      "license": "MIT",
      "version": "2026-10-13",
      "author": "titanwings",
      "repo": "titanwings/distilly",
      "repoUrl": "https://github.com/titanwings/distilly",
      "stars": 27240,
      "updatedDays": 67,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<div align=\"center\">\n\n### 🎉 2026.08.13 Milestone — **the project has passed 20K ⭐!**\n\nMassive thanks to everyone who starred — we'll keep shipping, keep distilling.\n\n</div>\n\n> 🧬 **2026.08.24 Update** — The creator is now named **Distilly** end to end and documents native local Skill discovery for Claude Code, Hermes, OpenClaw, Codex, DeepSeek Harness, Pi, Grok Build, and OpenCode. Grok Bot is listed separately as a saved-Skill workflow preview.\n\n> 📝 **2026.06.01 Update** — **[The COLLEAGUE.SKILL technical report](https://arxiv.org/pdf/2605.31264) is now available**. The most rewarding part was not simply publishing a paper, but seeing the community grow the gallery to 215 skills contributed by 165 people, with more than 100,000 stars across the skill cards. The paper's Acknowledgements explicitly recognize every community contributor.\n\n> 🗺️ **2026.04.13** — **The Distilly Roadmap is live!** What began as Colleague Skill is growing beyond colleagues: distill people into Skills that Agents can reuse. 👉 **[Full Roadmap](ROADMAP.md)** · **[💬 Discord](https://discord.gg/NVX66RxWZv)**\n\n> 🌐 **2026.04.07** — Community gallery is live! Any skill / meta-skill can drive traffic directly to yo",
      "readme": [
        "Massive thanks to everyone who starred — we'll keep shipping, keep distilling.",
        "git clone https://github.com/titanwings/distilly",
        "User ❯ Everyone's talking about Agents now — what do you think the 2026 AI Agent looks like?"
      ],
      "versions": [
        {
          "v": "2026-10-13",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 16344,
      "rank": 70
    },
    {
      "id": "editor",
      "name": "editor",
      "domain": "ops",
      "desc": "Create and edit 3D building models in your browser, run Pascal locally with its CLI, or connect",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "pascalorg",
      "repo": "pascalorg/editor",
      "repoUrl": "https://github.com/pascalorg/editor",
      "stars": 26369,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/plugin marketplace add pascalorg/editor\n/plugin install pascal-agent-skills@pascal\n\n{\n  \"mcpServers\": {\n    \"pascal\": {\n      \"type\": \"stdio\",\n      \"command\": \"npx\",\n      \"args\": [\"--yes\", \"--package=@pascal-app/cli\", \"pascal\", \"mcp\", \"connect\"]\n    },\n    \"pascal-hosted\": {\n      \"type\": \"http\",\n      \"url\": \"https://editor.pascal.app/api/mcp\",\n      \"auth\": {\n        \"CLIENT_ID\": \"pascal-cursor\",\n        \"scopes\": [\"openid\", \"profile\", \"offline_access\", \"scene:read\", \"scene:write\", \"architect:run\"]\n      }\n    }\n  }\n}\n\ncodex plugin marketplace add pascalorg/editor\ncodex plugin add pascal-agent-skills@pascal\n\ncodex mcp add pascal-hosted \\\n  --url https://editor.pascal.app/api/mcp \\\n  --bearer-token-env-var PASCAL_API_KEY\n\n{\n  \"mcpServers\": {\n    \"pascal\": {\n      \"command\": \"pascal\",\n      \"args\": [\"mcp\", \"connect\"]\n    }\n  }\n}\n\nnpx skills add pascalorg/editor \\\n  --skill pascal-3d \\\n  --skill architect\n\ndocker run -d -p 3000:3000 -v pascal-data:/data \\\n  -e PASCAL_ADMIN_PASSWORD=change-me \\\n  -e PASCAL_PUBLIC_URL=https://pascal.example.com \\\n  ghcr.io/pascalorg/pascal-editor:latest\n\nnpm install @pascal-app/core @pascal-app/viewer @pascal-app/editor @pascal-app/nodes\n",
      "readme": [
        "/plugin marketplace add pascalorg/editor",
        "/plugin install pascal-agent-skills@pascal",
        "\"type\": \"stdio\","
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 15821,
      "rank": 71
    },
    {
      "id": "humanizer-zh",
      "name": "Humanizer-zh",
      "domain": "doc",
      "desc": "编辑已有文章、评论和文档中的空话、重复及模板化表达，保留事实、确定程度和作者声音。输入是一段文字或一个文件，默认输出最终改写稿；没有问题的句子可以不改。",
      "license": "MIT",
      "version": "2026-09-23",
      "author": "op7418",
      "repo": "op7418/Humanizer-zh",
      "repoUrl": "https://github.com/op7418/Humanizer-zh",
      "stars": 25206,
      "updatedDays": 87,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add https://github.com/op7418/Humanizer-zh.git\n\n# 克隆到 Claude Code 的 skills 目录\ngit clone https://github.com/op7418/Humanizer-zh.git ~/.claude/skills/humanizer-zh\n\n   ~/.claude/skills/humanizer-zh/\n   ├── SKILL.md       # 技能定义文件（中文版）\n   └── README.md      # 说明文档\n   ",
      "readme": [
        "npx skills add https://github.com/op7418/Humanizer-zh.git",
        "git clone https://github.com/op7418/Humanizer-zh.git ~/.claude/skills/humanizer-zh",
        "├── SKILL.md 技能定义文件（中文版）"
      ],
      "versions": [
        {
          "v": "2026-09-23",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 15123,
      "rank": 72
    },
    {
      "id": "brag",
      "name": "brag",
      "domain": "code",
      "desc": "You built it. Now brag.",
      "license": "MIT",
      "version": "2026-12-16",
      "author": "latent-spaces",
      "repo": "latent-spaces/brag",
      "repoUrl": "https://github.com/latent-spaces/brag",
      "stars": 24498,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add https://github.com/latent-spaces/brag --skill brag-slim\n\ncodex plugin marketplace add latent-spaces/brag\ncodex plugin add brag@brag\n\ncodex plugin marketplace upgrade brag\ncodex plugin add brag@brag\n\n/plugin marketplace add latent-spaces/brag\n/plugin install brag@brag\n\nnpx skills add https://github.com/latent-spaces/brag --skill brag\n\nrsync -a --exclude '.DS_Store' skills/brag/ ~/.claude/skills/brag/\nrsync -a --exclude '.DS_Store' skills/brag-slim/ ~/.claude/skills/brag-slim/  # optional: the /brag-slim command\n\n/brag --tone \"fake Series A launch from 2016\"\n",
      "readme": [
        "npx skills add https://github.com/latent-spaces/brag --skill brag-slim",
        "codex plugin marketplace add latent-spaces/brag",
        "codex plugin add brag@brag"
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 14698,
      "rank": 73
    },
    {
      "id": "khazix",
      "name": "khazix",
      "domain": "doc",
      "desc": "都是在自己项目里跑通了一段时间，确实省事，才搬出来开源的。没什么花活，就是几个挺实用的东西。",
      "license": "MIT",
      "version": "2026-12-09",
      "author": "KKKKhazix",
      "repo": "KKKKhazix/khazix-skills",
      "repoUrl": "https://github.com/KKKKhazix/khazix-skills",
      "stars": 24237,
      "updatedDays": 9,
      "updated": "9 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 📋 目录\n\n| 名字 | 一句话 | 讲解 |\n|---|---|---|\n| 🎭 [**agent-cast（多模型协作）**](#-agent-cast多模型协作) | 让你正在用的 AI 助手，随时叫电脑上装的其他 AI 过来一起出方案、看方案、干活、审改动 | [详细说明](./agent-cast/README.md) |\n| 🧭 [**leader（领导）**](#-leader领导) | 帮你把一句模糊的想法定义成一个清晰的**目标**，让 AI 拿着自己跑几个小时到完成 | — |\n| 💽 [**storage-analyzer（清理垃圾）**](#-storage-analyzer清理垃圾) | 一句话扫描 Mac / Windows / Linux 整机磁盘，三色分级给清理决策，网页上一键移废纸篓 | [公众号文章](https://mp.weixin.qq.com/s/NyOMIlOD986OC4SI9vmxlA) |\n| 🔥 [**aihot（AI HOT 资讯查询）**](#-aihotai-hot-资讯查询) | 让 Agent 用一句话拿到 aihot.news 每天的 AI HOT 日报和全部 AI 动态，无需 API Key | [aihot.news](https://aihot.news) |\n| 🧹 [**neat-freak（洁癖）**](#-neat-freak洁癖) | 干完活跑一下 `/neat`，自动对齐项目文档、CLAUDE.md、Agent 记忆，并审计规则有没有被执行 | [公众号文章](https://mp.weixin.qq.com/s/tg1wd-iN2gWHWhXdY0faeg) |\n| 🔭 [**hv-analysis（横纵分析法）**](#-hv-analysis横纵分析法) | 想搞懂一个产品/公司/概念是怎么回事，丢给它，给你一份万字 PDF 研究报告 | [公众号文章](https://mp.weixin.qq.com/s/Y_uRMYBmdLWUPnz_ac7jWA) |\n| ✍️ [**khazix-writer（卡兹克写作）**](#-khazix-writer卡兹克写作) | 装上之后，Agent 用我的口吻和节奏写公众号长文 | [公众号文章](https://mp.weixin.qq.com/s/AtxGrii_K-nzkwUM9SNhEg) |\n\n帮我安装这个 skill：https://github.com/KKKKhazix/khazix-skills/tree/main/<skill-name>\n\n/plugin marketplace add KKKKhazix/khazix-skills\n/plugin install khazix-skills@khaz",
      "readme": [
        "帮我安装这个 skill：https://github.com/KKKKhazix/khazix-skills/tree/main/",
        "/plugin marketplace add KKKKhazix/khazix-skills",
        "/plugin install khazix-skills@khazix-skills"
      ],
      "versions": [
        {
          "v": "2026-12-09",
          "d": "索引自最近一次提交",
          "t": "9 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 14542,
      "rank": 74
    },
    {
      "id": "ai-guide",
      "name": "ai-guide",
      "domain": "code",
      "desc": "🐟 鱼皮的 AI 知识库",
      "license": "UNKNOWN",
      "version": "2026-12-18",
      "author": "liyupi",
      "repo": "liyupi/ai-guide",
      "repoUrl": "https://github.com/liyupi/ai-guide",
      "stars": 23054,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nai-guide/\n├── 🔥 Vibe Coding 零基础教程/     # 重磅教程，强烈推荐\n│   ├── 00 Vibe Coding 简介\n│   ├── 01 快速上手 Vibe Coding\n│   ├── 02 AI 编程学习路线\n│   ├── 10 编程工具/               # Cursor(Grok Build)、Codex、Claude Code、Antigravity、WorkBuddy 等专题教程\n│   ├── 15 模型动态/               # AI 模型发布测评\n│   ├── 20 项目实战/               # 从 0 到 1 做出产品\n│   ├── 30 经验技巧/               # 效率提升、节省费用、驾驭 AI、牛人和大厂经验等\n│   ├── 40 编程学习/               # 进阶编程知识\n│   ├── 50 产品变现/               # 盈利模式、SEO/GEO、出海工作流、AI 内容创作和出海案例\n│   ├── 60 Vibe Coding 资源大全\n│   ├── 65 鱼皮的 AI 编程实战视频课\n│   ├── 70 AI 编程概念大全/         # 概念词条 + 大模型原理、AI Agent 进化史、Super-agent 等\n│   └── 90 Vibe Coding 常见问题和解决\n├── OpenClaw 保姆级教程/           # 从安装部署到多 Agent 协作的系列教程\n├── AI/\n│   ├── 鱼皮的 AI 指南/            # AI 核心概念、工具、技巧\n│   ├── 关于 DeepSeek/             # DeepSeek 基础知识\n│   ├── DeepSeek 使用指南/         # 安装、使用、技巧大全\n│   ├── DeepSeek 技术解析/         # 深度技术解读\n│   ├── DeepSeek 资源汇总/         # 资源、教程、开源项目\n│   ├── AI 应用场景/               # 创意设计、效率提升、编程开发\n│   ├── AI 项目教程/               # 实战项目教程\n│   └── AI 行业资讯/               # 最新行业动态\n└── 产品服务/                      # 鱼皮的产品和服务\n",
      "readme": [
        "├── 🔥 Vibe Coding 零基础教程/ 重磅教程，强烈推荐",
        "│ ├── 00 Vibe Coding 简介",
        "│ ├── 01 快速上手 Vibe Coding"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 13832,
      "rank": 75
    },
    {
      "id": "theia",
      "name": "theia",
      "domain": "code",
      "desc": "Cloud & Desktop IDE Framework",
      "license": "EPL-2.0",
      "version": "2026-12-18",
      "author": "eclipse-theia",
      "repo": "eclipse-theia/theia",
      "repoUrl": "https://github.com/eclipse-theia/theia",
      "stars": 21843,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 13105,
      "rank": 76
    },
    {
      "id": "auto-claude-code-research-in-sleep",
      "name": "Auto-claude-code-research-in-sleep",
      "domain": "doc",
      "desc": "🌱 ARIS is a methodology, not a platform. What matters is the research workflow — take it wherever you go.",
      "license": "MIT",
      "version": "2026-12-15",
      "author": "wanshuiyin",
      "repo": "wanshuiyin/Auto-claude-code-research-in-sleep",
      "repoUrl": "https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep",
      "stars": 21058,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<a id=\"more-than-just-a-prompt\"></a>\n\n## 1. 🎯 More Than Just a Prompt\n\n> These are full pipelines — you can also use each workflow independently. Already have an idea? Skip to Workflow 1.5. Have results? Jump to Workflow 3. Got reviews? Jump to Workflow 4. Want persistent memory? Enable [Research Wiki](#-research-wiki--persistent-research-memory). See [Quick Start](#quick-start) for all commands and [Workflows](#workflows) for the full breakdown.\n\n<a id=\"how-to-run\"></a>\n\n**Basic mode** — give ARIS a research direction, it handles everything:\n\n```\n/research-pipeline \"factorized gap in discrete diffusion LMs\"\n```\n\n**🔥 Targeted mode** — got a paper you want to improve? Give ARIS the paper + the code:\n\n```\n/research-pipeline \"improve method X\" — ref paper: https://arxiv.org/abs/2406.04329, base repo: https://github.com/org/project\n```\n\nARIS reads the paper → finds its weaknesses → clones the codebase → generates ideas that specifically fix *those* weaknesses with *that* code → runs experiments → writes your paper. Like telling a research assistant: *\"read this paper, use this repo, find what's missing, and fix it.\"*\n\n> Mix and match: `ref paper` only = \"what can be improved?\", `base r",
      "readme": [
        "Basic mode — give ARIS a research direction, it handles everything:",
        "🔥 Targeted mode — got a paper you want to improve? Give ARIS the paper + the code:",
        "ARIS reads the paper → finds its weaknesses → clones the codebase → generates ideas that specifically fix those weaknesses with that code → runs experiments → writes your paper. Like telling a researc"
      ],
      "versions": [
        {
          "v": "2026-12-15",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 12634,
      "rank": 77
    },
    {
      "id": "notebooklm-py",
      "name": "notebooklm-py",
      "domain": "code",
      "desc": "A Comprehensive Google Gemini Notebook Skill & Unofficial Python API. Full programmatic access to NotebookLM's features—including capabiliti",
      "license": "MIT",
      "version": "2026-12-13",
      "author": "teng-lin",
      "repo": "teng-lin/notebooklm-py",
      "repoUrl": "https://github.com/teng-lin/notebooklm-py",
      "stars": 20617,
      "updatedDays": 5,
      "updated": "5 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\npip install \"notebooklm-py[android,browser]\"\nnotebooklm login --master-token --account you@example.com\nnotebooklm --backend android list --json\n\nuv tool install \"notebooklm-py[browser]\"   # or: pipx install \"notebooklm-py[browser]\"\nnotebooklm login                           # first run auto-downloads Chromium (~170 MB), then Google sign-in\nnotebooklm auth check --test --json        # verify: expect \"status\": \"ok\"\n\npython3 -m venv .venv && source .venv/bin/activate   # Windows: .venv\\Scripts\\activate\npip install \"notebooklm-py[browser]\"\n\nuv add notebooklm-py                    # or, inside a virtualenv: pip install notebooklm-py\n\n# 1. Authenticate (opens browser)\nnotebooklm login\n# Or use Microsoft Edge (for orgs that require Edge for SSO)\n# notebooklm login --browser msedge\n# Or reuse cookies from an already-logged-in browser session\n# notebooklm login --browser-cookies chrome\n# notebooklm login --browser-cookies 'chrome::Profile 1'  # one Chromium profile\n# (combine with --profile to populate a specific profile;\n#  use --account / --all-accounts after auth inspect when several\n#  Google accounts are signed in)\n\n# 2. Create a notebook and add sources\nnotebooklm create \"My Research",
      "readme": [
        "pip install \"notebooklm-py[android,browser]\"",
        "notebooklm login --master-token --account you@example.com",
        "notebooklm --backend android list --json"
      ],
      "versions": [
        {
          "v": "2026-12-13",
          "d": "索引自最近一次提交",
          "t": "5 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 12370,
      "rank": 78
    },
    {
      "id": "agent_skills",
      "name": "agent_skills",
      "domain": "code",
      "desc": "A collection of skills for AI agents and chatbots.",
      "license": "MIT",
      "version": "2026-11-30",
      "author": "janestreet",
      "repo": "janestreet/agent_skills",
      "repoUrl": "https://github.com/janestreet/agent_skills",
      "stars": 20594,
      "updatedDays": 18,
      "updated": "18 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-11-30",
          "d": "索引自最近一次提交",
          "t": "18 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 12356,
      "rank": 79
    },
    {
      "id": "openmotion",
      "name": "openmotion",
      "domain": "design",
      "desc": "The open-source Claude Motion CapCut alternative",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "nexu-io",
      "repo": "nexu-io/openmotion",
      "repoUrl": "https://github.com/nexu-io/openmotion",
      "stars": 20320,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add nexu-io/openmotion --skill openmotion\n\nRead https://github.com/nexu-io/openmotion/blob/main/docs/install.md and follow the instructions to connect OpenMotion in the current agent.\n\nRead https://releases.open-design.ai/motion and follow the instructions to install and connect the published npm application in the current agent.\n\ngit -c filter.lfs.process= -c filter.lfs.smudge= -c filter.lfs.required=false clone --depth 1 --single-branch --branch main https://github.com/nexu-io/openmotion.git\ncd openmotion\nnpm ci\nnpm run build:studio\nnpm start\n\ngit -c filter.lfs.process= -c filter.lfs.smudge= -c filter.lfs.required=false clone --depth 1 --single-branch --branch main https://github.com/nexu-io/openmotion.git\ncd openmotion\nnpm ci\nnpm run build:studio\nnpm start\n\nnpx skills add nexu-io/openmotion --list\nnpx skills add nexu-io/openmotion --skill openmotion-director openmotion-production openmotion-template-to-video openmotion-recreate openmotion-video-to-template\n\n{\n  \"mcpServers\": {\n    \"openmotion\": {\n      \"command\": \"/absolute/path/to/node\",\n      \"args\": [\"--experimental-strip-types\", \"/absolute/openmotion/mcp.ts\"],\n      \"env\": { \"MOTION_DATA_DIR\": \"/absolute/openmoti",
      "readme": [
        "npx skills add nexu-io/openmotion --skill openmotion",
        "Read https://github.com/nexu-io/openmotion/blob/main/docs/install.md and follow the instructions to connect OpenMotion in the current agent.",
        "Read https://releases.open-design.ai/motion and follow the instructions to install and connect the published npm application in the current agent."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 12192,
      "rank": 80
    },
    {
      "id": "rea-video",
      "name": "rea-video",
      "domain": "code",
      "desc": "Reverse-engineer any video.",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "JuneYaooo",
      "repo": "JuneYaooo/rea-video",
      "repoUrl": "https://github.com/JuneYaooo/rea-video",
      "stars": 20258,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nInstall https://github.com/JuneYaooo/rea-video, then break down this video: /path/to/video.mp4\n\n# Codex\ncodex plugin marketplace add JuneYaooo/rea-video\ncodex plugin add rea-video@rea-video\n\n# Claude Code\nclaude plugin marketplace add JuneYaooo/rea-video\nclaude plugin install rea-video@rea-video\n\n# Antigravity\nnpx skills add JuneYaooo/rea-video -g -a antigravity -y\n",
      "readme": [
        "Install https://github.com/JuneYaooo/rea-video, then break down this video: /path/to/video.mp4",
        "codex plugin marketplace add JuneYaooo/rea-video",
        "codex plugin add rea-video@rea-video"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 12154,
      "rank": 81
    },
    {
      "id": "gsap",
      "name": "gsap",
      "domain": "design",
      "desc": "GSAP Timeline → Tweens → ScrollTrigger → MotionPath → Flip → more...",
      "license": "MIT",
      "version": "2026-07-29",
      "author": "greensock",
      "repo": "greensock/gsap-skills",
      "repoUrl": "https://github.com/greensock/gsap-skills",
      "stars": 20148,
      "updatedDays": 142,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n   ██████╗ ███████╗ █████╗ ██████╗\n  ██╔════╝ ██╔════╝██╔══██╗██╔══██╗\n  ██║  ███╗███████╗███████║██████╔╝\n  ██║   ██║╚════██║██╔══██║██╔═══╝\n  ╚██████╔╝███████║██║  ██║██║\n   ╚═════╝ ╚══════╝╚═╝  ╚═╝╚═╝\n\n        ███████╗██╗  ██╗██╗██╗     ██╗     ███████╗\n        ██╔════╝██║ ██╔╝██║██║     ██║     ██╔════╝\n        ███████╗█████╔╝ ██║██║     ██║     ███████╗\n        ╚════██║██╔═██╗ ██║██║     ██║     ╚════██║\n        ███████║██║  ██╗██║███████╗███████╗███████║\n        ╚══════╝╚═╝  ╚═╝╚═╝╚══════╝╚══════╝╚══════╝\n\n  ──●────●────●────●────●────●──\n   AI Skills for Claude • Cursor • Copilot\n\nnpx skills add https://github.com/greensock/gsap-skills\n\nnpx skills add https://github.com/greensock/gsap-skills --agent antigravity\n\n// 1. Imports and plugin registration (once per app)\nimport { gsap } from \"gsap\";\nimport { ScrollTrigger } from \"gsap/ScrollTrigger\";\ngsap.registerPlugin(ScrollTrigger);\n\n// 2. Single tween — prefer transform aliases and autoAlpha\ngsap.to(\".box\", { x: 100, autoAlpha: 1, duration: 0.6, ease: \"power2.inOut\" });\n\n// 3. Timeline for sequencing (prefer over chained delay)\nconst tl = gsap.timeline({ defaults: { duration: 0.5, ease: \"power2\" } });\ntl.to(\".a\", { x: 100 })\n ",
      "readme": [
        "AI Skills for Claude • Cursor • Copilot",
        "npx skills add https://github.com/greensock/gsap-skills",
        "npx skills add https://github.com/greensock/gsap-skills --agent antigravity"
      ],
      "versions": [
        {
          "v": "2026-07-29",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 12088,
      "rank": 82
    },
    {
      "id": "skillopt",
      "name": "SkillOpt",
      "domain": "test",
      "desc": "Train agent skills like you train neural networks — with epochs, (mini-)batchsize, learning rates, and validation gates — but without touchi",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "microsoft",
      "repo": "microsoft/SkillOpt",
      "repoUrl": "https://github.com/microsoft/SkillOpt",
      "stars": 20071,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## News 🔥🔥🔥\n- **[2026-12]** ⭐ **Thank you, stargazers!** See everyone who starred SkillOpt on the new [stargazers page](https://microsoft.github.io/SkillOpt/stargazers/).\n- **[2026-11]** 🎤 **SkillOpt is accepted to NeurIPS 2026 as a Spotlight!** See you in Sydney!\n- **[2026-11]** 🏆 **SkillOpt won 1st Place in the Executive Challenge at the Microsoft Global Hackathon 2026** ([badge](https://www.credly.com/badges/d9fd6cd8-e310-4e9b-9f63-ed7a3383fc85/public_url), issued by The Microsoft Garage).\n- **[2026-07-24]** 📰 **SkillOpt in the news.** Read the official [Microsoft Research feature](https://www.microsoft.com/en-us/research/blog/skillopt-agent-skills-as-trainable-parameters/), along with recent coverage from [VentureBeat](https://venturebeat.com/orchestration/microsofts-open-source-skillopt-automatically-upgrades-ai-agent-skills-without-touching-model-weights), [Synced (机器之心)](https://mp.weixin.qq.com/s/pMlyj3a3KOh8L7cIHClRXA), [Flowtivity](https://flowtivity.ai/blog/microsoft-skillopt-train-ai-agent-skills/), and [The Decoder](https://the-decoder.com/microsofts-skillopt-boosts-gpt-5-5-by-using-nothing-but-a-trained-markdown-file/).\n- **[2026-07-02]** 🚀 **SkillOpt [v0.2.0](https:/",
      "readme": [
        "- [2026-12] ⭐ Thank you, stargazers! See everyone who starred SkillOpt on the new .",
        "- [2026-11] 🎤 SkillOpt is accepted to NeurIPS 2026 as a Spotlight! See you in Sydney!",
        "- [2026-11] 🏆 SkillOpt won 1st Place in the Executive Challenge at the Microsoft Global Hackathon 2026 (, issued by The Microsoft Garage)."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 12042,
      "rank": 83
    },
    {
      "id": "pua",
      "name": "pua",
      "domain": "doc",
      "desc": "Scan to join WeChat group Add assistant on WeChat",
      "license": "UNKNOWN",
      "version": "2026-09-09",
      "author": "tanweai",
      "repo": "tanweai/pua",
      "repoUrl": "https://github.com/tanweai/pua",
      "stars": 20016,
      "updatedDays": 100,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "# Agent Team PUA Config\nAll teammates must load the pua skill before starting work.\nTeammates report to Leader in [PUA-REPORT] format after 2+ failures.\nLeader manages global pressure levels and cross-teammate failure transfer.\n\nnpx skills add tanweai/pua --skill pua-en\n\nclaude plugin marketplace add tanweai/pua\nclaude plugin install pua@pua-skills\n\n# Refresh marketplace cache first, then update (skipping the first step may install an old cached version)\nclaude plugin marketplace update\nclaude plugin update pua@pua-skills\n\ngit clone https://github.com/tanweai/pua ~/.claude/plugins/pua\n\n{\n  \"version\": 2,\n  \"plugins\": {\n    \"pua@pua-skills\": [\n      {\n        \"scope\": \"user\",\n        \"installPath\": \"/Users/<you>/.claude/plugins/pua\",\n        \"version\": \"<installed-version>\"\n      }\n    ]\n  }\n}\n\ncurl -o ~/.claude/commands/pua.md \\\n  https://raw.githubusercontent.com/tanweai/pua/main/commands/pua.md\n\nFetch and follow instructions from https://raw.githubusercontent.com/tanweai/pua/main/.codex/INSTALL.md\n\nmkdir -p ~/.codex/skills/pua\ncurl -o ~/.codex/skills/pua/SKILL.md \\\n  https://raw.githubusercontent.com/tanweai/pua/main/codex/pua/SKILL.md\n\nmkdir -p ~/.codex/prompts\ncurl -o ~/.codex/p",
      "readme": [
        "All teammates must load the pua skill before starting work.",
        "Teammates report to Leader in [PUA-REPORT] format after 2+ failures.",
        "Leader manages global pressure levels and cross-teammate failure transfer."
      ],
      "versions": [
        {
          "v": "2026-09-09",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 12009,
      "rank": 84
    },
    {
      "id": "agent-skills-for-context-engineering",
      "name": "Agent-Skills-for-Context-Engineering",
      "domain": "doc",
      "desc": "A comprehensive, open collection of Agent Skills focused on context engineering and harness engineering principles for building production-g",
      "license": "MIT",
      "version": "2026-11-27",
      "author": "muratcankoylan",
      "repo": "muratcankoylan/Agent-Skills-for-Context-Engineering",
      "repoUrl": "https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering",
      "stars": 18547,
      "updatedDays": 22,
      "updated": "22 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/plugin marketplace add muratcankoylan/Agent-Skills-for-Context-Engineering\n\n/plugin install context-engineering@context-engineering-marketplace\n\n# Example: add just the context-fundamentals skill to a Cursor project\nmkdir -p .cursor/skills\ncp -R skills/context-fundamentals .cursor/skills/\n\n# Claude Code project-scoped install (same directory layout)\nmkdir -p .claude/skills\ncp -R skills/context-fundamentals .claude/skills/\n\n# Codex project-scoped install\nmkdir -p .codex/skills\ncp -R skills/context-fundamentals .codex/skills/\n\n# Generic Agent Skills repo-scoped install (Codex/OpenAI, Copilot CLI, Open Plugins hosts)\nmkdir -p .agents/skills\ncp -R skills/context-fundamentals .agents/skills/\n\npython3 -m pip install -r requirements-dev.txt\n\n# Deterministic gates (also run in CI on every PR)\npython3 -m unittest researcher.scripts.tests.test_skill_frontmatter\npython3 researcher/scripts/validate_platform_compat.py --require-reference-validator\npython3 researcher/scripts/validate_repo.py --strict\npython3 researcher/scripts/skill_health.py --strict --no-history\npython3 researcher/scripts/run_benchmarks.py\npython3 researcher/scripts/check_activation_cases.py\n\n# Per-run readiness (active runs",
      "readme": [
        "/plugin marketplace add muratcankoylan/Agent-Skills-for-Context-Engineering",
        "/plugin install context-engineering@context-engineering-marketplace",
        "mkdir -p .cursor/skills"
      ],
      "versions": [
        {
          "v": "2026-11-27",
          "d": "索引自最近一次提交",
          "t": "22 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 11128,
      "rank": 85
    },
    {
      "id": "stitch",
      "name": "stitch",
      "domain": "code",
      "desc": "A collection of agent skills and plugins for , following the open standard. Compatible with coding agents including Antigravity, Claude Code",
      "license": "Apache-2.0",
      "version": "2026-12-16",
      "author": "google-labs-code",
      "repo": "google-labs-code/stitch-skills",
      "repoUrl": "https://github.com/google-labs-code/stitch-skills",
      "stars": 18456,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "### Build (`stitch-build`)\n\nCode generation, framework integration, and asset compilation from Stitch designs.\n\n| Skill | Description | Prompt Example |\n|---|---|---|\n| [stitch::react-components](plugins/stitch-build/skills/react-components/) | Convert Stitch screens to React component systems with automated validation and design token consistency | · *\"Convert all screens in Stitch project `projects/123` to React components.\"*<br>· *\"Sync the app to the last updates of the Stitch project `13039335308618232534`.\"* |\n| [stitch::react-native](plugins/stitch-build/skills/react-native/) | Convert Stitch HTML designs to production-ready React Native components with StyleSheet and platform-specific code | · *\"Convert the Stitch design to React Native components with proper theme and navigation.\"*<br>· *\"Sync the app to the last updates of the Stitch project `13039335308618232534`.\"* |\n| [remotion](plugins/stitch-build/skills/remotion/) | Generate walkthrough videos from Stitch projects using Remotion with smooth transitions and zooming | *\"Generate a walkthrough video of the Stitch project `projects/456`.\"* |\n| [shadcn-ui](plugins/stitch-build/skills/shadcn-ui/) | Expert guidance for int",
      "readme": [
        "Code generation, framework integration, and asset compilation from Stitch designs.",
        "\"serverUrl\": \"https://stitch.googleapis.com/mcp\",",
        "\"X-Goog-Api-Key\": \"YOUR_STITCH_API_KEY\""
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 11073,
      "rank": 86
    },
    {
      "id": "ffmpeg",
      "name": "ffmpeg",
      "domain": "doc",
      "desc": "Give your coding agent a video editor.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "kajisho5",
      "repo": "kajisho5/ffmpeg-skill",
      "repoUrl": "https://github.com/kajisho5/ffmpeg-skill",
      "stars": 17778,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Standalone, and in an ecosystem\n\n**Standalone**, this is a local FFmpeg engine: probe → edit → verify, `npx ffmpeg-skill` and nothing else. No API key, no account, no other repo required. Everything above and below this section describes that standalone tool, and none of it changes if you never read the rest of this one.\n\n**In [kajisho5](https://github.com/kajisho5)'s wider video-production ecosystem**, this repo is the *hands*: it cuts, measures and exports files, and reports back in structured JSON. It does not decide what to cut, whether a deliverable is approvable, what makes a highlight interesting, or what a caption should say (the user's cue text is burned as written, never rewritten to fit) — those are a *brain*'s job, sitting in front of this engine, not inside it.\n\n| You want to... | Use |\n|---|---|\n| Cut / join / measure / export a file right now | **this repo** (`ffmpeg-skill`), standalone |\n| Decide cut points, approve a deliverable, plan a whole edit | [`video-production-agent`](https://github.com/kajisho5/video-production-agent) / [`AI-video-production-OS`](https://github.com/kajisho5/AI-video-production-OS) |\n| Build a typed editing graph across a workspace, with",
      "readme": [
        "Standalone, this is a local FFmpeg engine: probe → edit → verify, npx ffmpeg-skill and nothing else. No API key, no account, no other repo required. Everything above and below this section describes t",
        "In 's wider video-production ecosystem, this repo is the hands: it cuts, measures and exports files, and reports back in structured JSON. It does not decide what to cut, whether a deliverable is appro",
        "Other repos in the ecosystem — , , , , , , — read this repo's contract --json, its tools' --json output and doctor, the same way any agent framework would; this repo does not call into any of them. Th"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 10666,
      "rank": 87
    },
    {
      "id": "social-auto-upload",
      "name": "social-auto-upload",
      "domain": "data",
      "desc": "social-auto-upload 是一个面向内容创作者和运营者的多平台发布工具，提供统一 CLI 和供 Codex、OpenClaw、Claude Code 等 Agent 使用的 Skill。",
      "license": "MIT",
      "version": "2026-11-27",
      "author": "dreammis",
      "repo": "dreammis/social-auto-upload",
      "repoUrl": "https://github.com/dreammis/social-auto-upload",
      "stars": 17622,
      "updatedDays": 22,
      "updated": "22 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add dreammis/social-auto-upload --skill douyin-upload\n\nsau douyin login --account creator\nsau douyin check --account creator\n# 换成 dayu、xueqiu、zhihu、wechat 等平台名称即可；具体登录要求见对应文档。\n\nsau douyin upload-video --account <account_name> --file videos/demo.mp4 --title \"示例标题\" --desc \"示例简介\"\nsau kuaishou upload-video --account <account_name> --file videos/demo.mp4 --title \"示例标题\" --desc \"示例简介\"\nsau xiaohongshu upload-video --account <account_name> --file videos/demo.mp4 --title \"示例标题\" --desc \"示例简介\"\nsau bilibili upload-video --account <account_name> --file videos/demo.mp4 --title \"示例标题\" --desc \"示例简介\" --tid 249\nsau tencent upload-video --account <account_name> --file videos/demo.mp4 --title \"示例标题\" --desc \"示例简介\" --tags tag1,tag2\nsau baijiahao upload-video --account <account_name> --file videos/demo.mp4 --title \"示例标题\" --desc \"示例简介\" --tags tag1,tag2\nsau alipay upload-video --account <account_name> --file videos/demo.mp4 --title \"示例标题\" --desc \"示例简介\" --tags tag1,tag2\nsau weibo upload-video --account <account_name> --file videos/demo.mp4 --title \"示例标题\" --desc \"示例简介\" --tags tag1,tag2\nsau hupu upload-video --account <account_name> --file videos/demo.mp4 --title \"示例标题\" --desc \"示例简介\" --tags tag1,ta",
      "readme": [
        "npx skills add dreammis/social-auto-upload --skill douyin-upload",
        "sau douyin login --account creator",
        "sau douyin check --account creator"
      ],
      "versions": [
        {
          "v": "2026-11-27",
          "d": "索引自最近一次提交",
          "t": "22 天前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 10573,
      "rank": 88
    },
    {
      "id": "rust-anything",
      "name": "rust-anything",
      "domain": "code",
      "desc": "Check a Rust port against the program it replaces.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "erkamyaman",
      "repo": "erkamyaman/rust-anything",
      "repoUrl": "https://github.com/erkamyaman/rust-anything",
      "stars": 17504,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ncargo install rust-anything\nrust-anything doctor\nrust-anything analyze .\n\nrust-anything worth-it . -- python3 bench.py\n\n# Is Rust worth it? Worth a closer look\n\nPorting levenshtein (text.py:1) alone could make the whole run up to 9.34x faster,\nat or above the 1.30x target. That is a ceiling: a real port lands below it.\n\n- Best single function: levenshtein (text.py:1), 89% of the run including the calls\n  it makes, ceiling 9.34x\n- Rough agent cost per function: 0.3M to 3.9M tokens (middle 1.1M); 21 of 32\n  recorded ports passed\n\nrust-anything selftest --lang ts --only hard-coded-table --only good-port\n\ncomparison: exact\n1/2 cases match\n- hasAt(\"a@b\"): expected {\"ok\":true}, got {\"ok\":false}\n  at return $ (value): expected true, got false\n  from inputs (inputs.jsonl:1)\n\n-    Ok(text.starts_with('@'))\n+    Ok(text.contains('@'))\n\n2/2 cases match\npass  held-out    50 fresh and 50 perturbed inputs match the original\nGate passed.\n\nrust-anything app capture --upstream 127.0.0.1:3000 --listen 8080 --out trace-01\n# After stopping capture, inspect the trace offline.\nrust-anything app inspect trace-01 --status 404\n",
      "readme": [
        "cargo install rust-anything",
        "rust-anything analyze .",
        "rust-anything worth-it . -- python3 bench.py"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 10502,
      "rank": 89
    },
    {
      "id": "claude-obsidian",
      "name": "claude-obsidian",
      "domain": "doc",
      "desc": "claude-obsidian: a free, open-source AI second brain for Obsidian and Claude Code, by Agrici Daniel.",
      "license": "MIT",
      "version": "2026-12-17",
      "author": "AgriciDaniel",
      "repo": "AgriciDaniel/claude-obsidian",
      "repoUrl": "https://github.com/AgriciDaniel/claude-obsidian",
      "stars": 17217,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nclaude plugin marketplace add AgriciDaniel/claude-obsidian\nclaude plugin install claude-obsidian@agricidaniel-claude-obsidian\n\nclaude                                   # start Claude Code in your vault folder\n\n/claude-obsidian:wiki                    # set up the vault (shows you a preview first)\n/claude-obsidian:wiki-ingest             # turn what is in inbox/ into linked notes\n/claude-obsidian:wiki-query              # ask a question, answered from your notes\n/claude-obsidian:save                    # keep a good answer as a note\n/claude-obsidian:wiki-lint               # health check: dead links, orphans, gaps\n\ngit clone https://github.com/AgriciDaniel/claude-obsidian.git\ncd claude-obsidian\nbash scripts/setup-multi-agent.sh --host codex            # preview, writes nothing\nbash scripts/setup-multi-agent.sh --host codex --apply    # link the skills\n\nclaude plugin marketplace update agricidaniel-claude-obsidian\nclaude plugin update claude-obsidian@agricidaniel-claude-obsidian\n\ngit pull\nbash scripts/setup-multi-agent.sh --check\nbash scripts/setup-multi-agent.sh --apply\n",
      "readme": [
        "claude plugin marketplace add AgriciDaniel/claude-obsidian",
        "claude plugin install claude-obsidian@agricidaniel-claude-obsidian",
        "claude start Claude Code in your vault folder"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 10330,
      "rank": 90
    },
    {
      "id": "prompt-master",
      "name": "prompt-master",
      "domain": "code",
      "desc": "A Claude skill that writes the accurate prompts for any AI tool. Zero tokens or credits wasted. Full context and memory retention. No re-pro",
      "license": "MIT",
      "version": "2026-12-11",
      "author": "nidhinjs",
      "repo": "nidhinjs/prompt-master",
      "repoUrl": "https://github.com/nidhinjs/prompt-master",
      "stars": 17142,
      "updatedDays": 8,
      "updated": "8 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 🚀 Installation\n\n### RECOMMENDED - Claude.ai (browser)\n\n1. Download this repo as a ZIP\n2. Go to **claude.ai → Sidebar → Plugins → Skills → Add a skill → Upload the ZIP file **\n\n\n### OR Clone directly into Claude Code skills directory (Not Suggested)\n\n```bash\nmkdir -p ~/.claude/skills\ngit clone https://github.com/nidhinjs/prompt-master.git ~/.claude/skills/prompt-master\n```\n\n## 🔥 The Problem This Solves\n\nEvery AI user wastes credits the same way:\n\n> Write vague prompt → get wrong output → re-prompt → get closer → re-prompt again → finally get what you wanted on attempt 4\n\nThat's 3 wasted API calls. Multiply by 50 prompts a day. That's real money and real time gone.\n\n### The key insight\n\n> \"The best prompt is not the longest. It's the one where every word is load-bearing.\"\n\nMost \"prompt generators\" make prompts longer. This skill makes them sharper.\n\nmkdir -p ~/.claude/skills\ngit clone https://github.com/nidhinjs/prompt-master.git ~/.claude/skills/prompt-master\n\nWrite me a prompt for Cursor to refactor my auth module\n\nI need a prompt for Claude Code to build a REST API — ask me what you need to know\n\nHere's a bad prompt I wrote for GPT-4o, fix it: [paste prompt]\n\nGenerate a Midjour",
      "readme": [
        "1. Download this repo as a ZIP",
        "2. Go to claude.ai → Sidebar → Plugins → Skills → Add a skill → Upload the ZIP file",
        "Every AI user wastes credits the same way:"
      ],
      "versions": [
        {
          "v": "2026-12-11",
          "d": "索引自最近一次提交",
          "t": "8 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 10285,
      "rank": 91
    },
    {
      "id": "kubesphere",
      "name": "kubesphere",
      "domain": "ops",
      "desc": "The container platform tailored for Kubernetes multi-cloud, datacenter, and edge management",
      "license": "UNKNOWN",
      "version": "2026-07-15",
      "author": "kubesphere",
      "repo": "kubesphere/kubesphere",
      "repoUrl": "https://github.com/kubesphere/kubesphere",
      "stars": 17108,
      "updatedDays": 157,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nhelm upgrade --install -n kubesphere-system --create-namespace ks-core https://charts.kubesphere.io/main/ks-core-1.1.3.tgz --debug --wait\n",
      "readme": [
        "helm upgrade --install -n kubesphere-system --create-namespace ks-core https://charts.kubesphere.io/main/ks-core-1.1.3.tgz --debug --wait"
      ],
      "versions": [
        {
          "v": "2026-07-15",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 10264,
      "rank": 92
    },
    {
      "id": "open-saas",
      "name": "open-saas",
      "domain": "code",
      "desc": "https://github.com/user-attachments/assets/3856276b-23e9-455e-a564-b5f26f4f0e98",
      "license": "MIT",
      "version": "2026-12-17",
      "author": "wasp-lang",
      "repo": "wasp-lang/open-saas",
      "repoUrl": "https://github.com/wasp-lang/open-saas",
      "stars": 16618,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n# Check if files are formatted correctly\nnpm run prettier:check\n\n# Automatically format all files\nnpm run prettier:format\n\n# Run ESLint to check for issues\nnpm run lint\n\n# Automatically fix fixable issues\nnpm run lint:fix\n",
      "readme": [
        "npm run prettier:check",
        "npm run prettier:format",
        "npm run lint"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 9970,
      "rank": 93
    },
    {
      "id": "awesome-gamedev",
      "name": "awesome-gamedev",
      "domain": "design",
      "desc": "Make games with your AI coding agent. Describe a whole game or just how a jump should",
      "license": "Apache-2.0",
      "version": "2026-12-18",
      "author": "gamedev-skills",
      "repo": "gamedev-skills/awesome-gamedev-agent-skills",
      "repoUrl": "https://github.com/gamedev-skills/awesome-gamedev-agent-skills",
      "stars": 16474,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add gamedev-skills/awesome-gamedev-agent-skills -y\n\nFor any game-development task, load the `router` skill first and follow the skill it points to.\n\nRun `npx skills add gamedev-skills/awesome-gamedev-agent-skills -y` in this project. Then\nadd the line below to the instruction file you read: CLAUDE.md if you are Claude Code and\nthe project has one, GEMINI.md if you are Gemini CLI, otherwise AGENTS.md. Skip it if the\nline is already there:\nFor any game-development task, load the `router` skill first and follow the skill it points to.\n\nnpx skills add gamedev-skills/awesome-gamedev-agent-skills -y\n\nFor any game-development task, load the `router` skill first and follow the skill it points to.\n\n> add a double jump to my player\n\nDetected Godot (project.godot). Loading godot-2d-movement for the controller\nand platformer for jump feel.\n\nextends CharacterBody2D\n\n@export var speed := 220.0\n@export var jump_velocity := -380.0\n@export var max_jumps := 2\n\nvar _jumps_left := max_jumps\n\nfunc _physics_process(delta: float) -> void:\n    if not is_on_floor():\n        velocity += get_gravity() * delta   # Godot 4.8 baseline\n    else:\n        _jumps_left = max_jumps\n\n    if Input.is_action",
      "readme": [
        "npx skills add gamedev-skills/awesome-gamedev-agent-skills -y",
        "For any game-development task, load the router skill first and follow the skill it points to.",
        "Run npx skills add gamedev-skills/awesome-gamedev-agent-skills -y in this project. Then"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 9884,
      "rank": 94
    },
    {
      "id": "zvec",
      "name": "zvec",
      "domain": "data",
      "desc": "Zvec is an open-source, in-process vector database — lightweight, lightning-fast, and designed to embed directly into applications. Battle-t",
      "license": "Apache-2.0",
      "version": "2026-12-18",
      "author": "alibaba",
      "repo": "alibaba/zvec",
      "repoUrl": "https://github.com/alibaba/zvec",
      "stars": 16358,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nimport zvec\n\n# Define collection schema\nschema = zvec.CollectionSchema(\n    name=\"example\",\n    vectors=zvec.VectorSchema(\"embedding\", zvec.DataType.VECTOR_FP32, 4),\n)\n\n# Create collection\ncollection = zvec.create_and_open(path=\"./zvec_example\", schema=schema)\n\n# Insert documents\ncollection.insert([\n    zvec.Doc(id=\"doc_1\", vectors={\"embedding\": [0.1, 0.2, 0.3, 0.4]}),\n    zvec.Doc(id=\"doc_2\", vectors={\"embedding\": [0.2, 0.3, 0.4, 0.1]}),\n])\n\n# Search by vector similarity\nresults = collection.query(\n    zvec.Query(field_name=\"embedding\", vector=[0.4, 0.3, 0.3, 0.1]),\n    topk=10\n)\n\n# Results: list of {'id': str, 'score': float, ...}, sorted by relevance\nprint(results)\n",
      "readme": [
        "schema = zvec.CollectionSchema(",
        "name=\"example\",",
        "vectors=zvec.VectorSchema(\"embedding\", zvec.DataType.VECTOR_FP32, 4),"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 9814,
      "rank": 95
    },
    {
      "id": "awesome-claude",
      "name": "awesome-claude",
      "domain": "code",
      "desc": "Claude Skills teach Claude how to perform tasks in a repeatable way",
      "license": "UNKNOWN",
      "version": "2026-04-28",
      "author": "travisvn",
      "repo": "travisvn/awesome-claude-skills",
      "repoUrl": "https://github.com/travisvn/awesome-claude-skills",
      "stars": 16137,
      "updatedDays": 234,
      "updated": "7 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "   ---\n   name: my-skill\n   description: Brief description for skill discovery (keep concise)\n   ---\n\n   # Detailed Instructions\n\n   Claude will read these instructions when the skill is activated.\n\n   ## Usage\n   Explain how to use this skill...\n\n   ## Examples\n   Provide clear examples...\n   \n# Install skills from marketplace\n/plugin marketplace add anthropics/skills\n\n# Or install from local directory\n/plugin add /path/to/skill-directory\n\nimport anthropic\n\nclient = anthropic.Client(api_key=\"your-api-key\")\n# See API docs for full implementation details\n\n   my-skill/\n   ├── SKILL.md          # Main skill file with frontmatter\n   ├── scripts/          # Optional executable scripts\n   │   └── helper.py\n   └── resources/        # Optional supporting files\n       └── template.json\n   \n   ---\n   name: my-skill\n   description: Brief description for skill discovery (keep concise)\n   ---\n\n   # Detailed Instructions\n\n   Claude will read these instructions when the skill is activated.\n\n   ## Usage\n   Explain how to use this skill...\n\n   ## Examples\n   Provide clear examples...\n   ",
      "readme": [
        "name: my-skill",
        "description: Brief description for skill discovery (keep concise)",
        "Claude will read these instructions when the skill is activated."
      ],
      "versions": [
        {
          "v": "2026-04-28",
          "d": "索引自最近一次提交",
          "t": "7 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 9682,
      "rank": 96
    },
    {
      "id": "cc-haha",
      "name": "cc-haha",
      "domain": "design",
      "desc": "cc-haha 是一个桌面端 Claude Code 工作台：多会话与全局搜索、分支 / Worktree 启动、Diff 审阅、内置浏览器预览、图形化权限审批、模型自选（Claude / ChatGPT / Grok / 预设 / 本地端点）、图片生成、MCP 与 SubAge",
      "license": "UNKNOWN",
      "version": "2026-12-19",
      "author": "NanmiCoder",
      "repo": "NanmiCoder/cc-haha",
      "repoUrl": "https://github.com/NanmiCoder/cc-haha",
      "stars": 15880,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 功能预览\n\n<p align=\"center\">\n  <a href=\"https://github.com/NanmiCoder/cc-haha/releases\"><img src=\"https://img.shields.io/badge/⬇_下载桌面端-macOS_%7C_Windows_%7C_Linux-FF7A00?style=for-the-badge\" alt=\"下载桌面端\"></a>\n  <a href=\"https://github.com/NanmiCoder/cc-haha/releases/latest\"><img src=\"https://img.shields.io/badge/Android-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white\" alt=\"下载 Android APK\"></a>\n  <a href=\"https://testflight.apple.com/join/Nd49JrWZ\"><img src=\"https://img.shields.io/badge/iOS-TestFlight-1F1A17?style=for-the-badge&logo=apple&logoColor=white\" alt=\"通过 TestFlight 安装 iOS App\"></a>\n</p>\n\n<table>\n  <tr>\n    <td width=\"33%\" align=\"center\" valign=\"top\">\n      <img src=\"docs/images/readme/mobile-zh.webp\" width=\"100%\" alt=\"手机 App：离开电脑，也能审批、回答提问和派新任务\">\n      <br><sub><a href=\"docs/desktop/remote.md\">手机 App</a></sub>\n    </td>\n    <td width=\"33%\" align=\"center\" valign=\"top\">\n      <img src=\"docs/images/readme/agent-teams-zh.webp\" width=\"100%\" alt=\"Agent Teams：队长拆分任务、指派成员，成员并行推进\">\n      <br><sub><a href=\"docs/internals/agent.md\">Agent Teams</a></sub>\n    </td>\n    <td width=\"33%\" align=\"center\" valign=\"top\">\n      <img src=\"docs/images/readme/computer-use-zh.webp\" width=\"",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 9528,
      "rank": 97
    },
    {
      "id": "skill_seekers",
      "name": "Skill_Seekers",
      "domain": "doc",
      "desc": "Turn documentation, repositories, and files into reusable skills for AI agents. Each skill starts with a SKILL.md guide that points to the r",
      "license": "MIT",
      "version": "2026-12-16",
      "author": "yusufkaraaslan",
      "repo": "yusufkaraaslan/Skill_Seekers",
      "repoUrl": "https://github.com/yusufkaraaslan/Skill_Seekers",
      "stars": 15527,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\npython -m pip install \"skill-seekers[ui]\"\nskill-seekers ui\n\nskill-seekers create https://docs.djangoproject.com/ --name django --max-pages 10 --enhance-level 0\nskill-seekers package output/django --target claude\n\ngit clone https://github.com/yusufkaraaslan/Skill_Seekers.git\ncd Skill_Seekers\npython -m pip install -e \".[ui]\"\nnpm --prefix ui ci\nnpm --prefix ui run build\nskill-seekers ui\n\nskill-seekers context ./docs/guides \"How do I preview a skill build?\" --limit 1 --max-chars 460\n\nskill-seekers create ./docs/guides --name workspace-guides --enhance-level 0 --index\npython output/workspace-guides/scripts/search.py \"preview a skill build\" --context --limit 1\n\noutput/workspace-guides/\n├── SKILL.md          Entry point for the agent\n├── references/       Source material organized by topic\n└── scripts/          Added by --index\n    ├── index.db      SQLite snapshot of the references\n    └── search.py     Standalone search using Python's standard library\n\nskill-seekers install-agent output/workspace-guides --agent codex --dry-run\nskill-seekers install-agent output/workspace-guides --agent codex\n\nskill-seekers detect facebook/react --json\nskill-seekers create facebook/react --enhance-level",
      "readme": [
        "python -m pip install \"skill-seekers[ui]\"",
        "skill-seekers create https://docs.djangoproject.com/ --name django --max-pages 10 --enhance-level 0",
        "skill-seekers package output/django --target claude"
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 9316,
      "rank": 98
    },
    {
      "id": "genoffice",
      "name": "genoffice",
      "domain": "doc",
      "desc": "The world's first full-featured open-source AI Office suite.",
      "license": "Apache-2.0",
      "version": "2026-12-18",
      "author": "genspark-ai",
      "repo": "genspark-ai/genoffice",
      "repoUrl": "https://github.com/genspark-ai/genoffice",
      "stars": 15390,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngenoffice --version\ngenoffice info report.docx --json                  # headings and blocks; or sheets, slides, pages\ngenoffice convert report.md --to pdf               # md/html/docx/xlsx/pptx → pdf, pdf → docx/xlsx/pptx/md/html, odt/ods/odp → docx/xlsx/pptx, doc/dot → docx, ppt → pptx, …\ngenoffice create --type docx --from notes.md --out notes.docx\ngenoffice create --type xlsx --from table.json --out sales.xlsx   # \"=SUM(B2:B9)\" cells stay live formulas\ngenoffice docs read report.docx --range 0-9 --json # then `docs apply --ops edits.json` edits in place\ngenoffice docs compare original.docx revised.docx --out redline.docx   # the differences as tracked Word revisions\ngenoffice render report.docx --out shots/          # one PNG per page, to look at what you made\ngenoffice open sales.xlsx                          # hand the result to the editor\n\ngenoffice capabilities --json                        # which cloud tools GenOffice has configured\ngenoffice guide slides design                        # the deck workflow and layout library\ngenoffice image \"the eight planets in a row …\" --aspect 16:9 --out deck/assets/cover.jpg\ngenoffice slides check deck/outline.json --json      # 8 page",
      "readme": [
        "genoffice --version",
        "genoffice info report.docx --json headings and blocks; or sheets, slides, pages",
        "genoffice convert report.md --to pdf md/html/docx/xlsx/pptx → pdf, pdf → docx/xlsx/pptx/md/html, odt/ods/odp → docx/xlsx/pptx, doc/dot → docx, ppt → pptx, …"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 9234,
      "rank": 99
    },
    {
      "id": "ai-research",
      "name": "AI-Research",
      "domain": "doc",
      "desc": "View All 23 Categories",
      "license": "MIT",
      "version": "2026-10-11",
      "author": "Orchestra-Research",
      "repo": "Orchestra-Research/AI-Research-SKILLs",
      "repoUrl": "https://github.com/Orchestra-Research/AI-Research-SKILLs",
      "stars": 15317,
      "updatedDays": 69,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx @orchestra-research/ai-research-skills\n\nRead https://www.orchestra-research.com/ai-research-skills/welcome.md and follow the instructions to install and use AI Research Skills.\n\n# Interactive installer (recommended)\nnpx @orchestra-research/ai-research-skills\n\n# Direct commands\nnpx @orchestra-research/ai-research-skills list      # View installed skills\nnpx @orchestra-research/ai-research-skills update    # Update installed skills\n\n# Add the marketplace\n/plugin marketplace add orchestra-research/AI-research-SKILLs\n\n# Install by category (23 categories available)\n/plugin install fine-tuning@ai-research-skills        # Axolotl, LLaMA-Factory, PEFT, Unsloth\n/plugin install post-training@ai-research-skills      # TRL, GRPO, OpenRLHF, SimPO, verl, slime, miles, torchforge\n/plugin install inference-serving@ai-research-skills  # vLLM, TensorRT-LLM, llama.cpp, SGLang\n/plugin install distributed-training@ai-research-skills\n/plugin install optimization@ai-research-skills\n\nskill-name/\n├── SKILL.md                    # Quick reference (50-150 lines)\n│   ├── Metadata (name, description, version)\n│   ├── When to use this skill\n│   ├── Quick patterns & examples\n│   └── Links to references\n│\n├",
      "readme": [
        "npx @orchestra-research/ai-research-skills",
        "Read https://www.orchestra-research.com/ai-research-skills/welcome.md and follow the instructions to install and use AI Research Skills.",
        "npx @orchestra-research/ai-research-skills list View installed skills"
      ],
      "versions": [
        {
          "v": "2026-10-11",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 9190,
      "rank": 100
    },
    {
      "id": "memu",
      "name": "memU",
      "domain": "code",
      "desc": "Across Sessions. Across Agents. Across Devices.",
      "license": "UNKNOWN",
      "version": "2026-12-18",
      "author": "NevaMind-AI",
      "repo": "NevaMind-AI/memU",
      "repoUrl": "https://github.com/NevaMind-AI/memU",
      "stars": 14683,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\npnpm --dir docs install --frozen-lockfile\npnpm --dir docs dev\n\nmemu-cola docs uninstall\nmemu-agent docs uninstall\n\nmemu-codex retrieve \"What should I remember about this project?\"\n# or: memu-claude-code / memu-cursor / memu-openclaw / memu-hermes / memu-workbuddy / memu-pi\n\nuv tool install memu-cli     # isolated CLI install; uv manages Python\nnpx memu-cli --help          # CLI via npm launcher (engine: PyPI package memu-cli)\nuvx --from memu-cli memu     # CLI via uv, no install\n",
      "readme": [
        "pnpm --dir docs install --frozen-lockfile",
        "pnpm --dir docs dev",
        "memu-cola docs uninstall"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 8809,
      "rank": 101
    },
    {
      "id": "cangjie",
      "name": "cangjie",
      "domain": "doc",
      "desc": "Finish reading, watching, or listening—and leave with a methodology you can invoke.",
      "license": "MIT",
      "version": "2026-10-02",
      "author": "kangarooking",
      "repo": "kangarooking/cangjie-skill",
      "repoUrl": "https://github.com/kangarooking/cangjie-skill",
      "stars": 13848,
      "updatedDays": 78,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nmkdir -p ~/.dsh/packages\ncurl -fL \"https://github.com/kangarooking/cangjie-skill/releases/download/v2.5.0/dsh-cangjie-skill-2.5.0.tgz\" \\\n  -o ~/.dsh/packages/dsh-cangjie-skill-2.5.0.tgz\ncurl -fL \"https://github.com/kangarooking/cangjie-skill/releases/download/v2.5.0/dsh-cangjie-skill-2.5.0.tgz.sha256\" \\\n  -o ~/.dsh/packages/dsh-cangjie-skill-2.5.0.tgz.sha256\n(cd ~/.dsh/packages && shasum -a 256 -c dsh-cangjie-skill-2.5.0.tgz.sha256)\ndsh plugin --profile web add ~/.dsh/packages/dsh-cangjie-skill-2.5.0.tgz\ndsh web\n\nUse cangjie-skill to distill this book into a set of executable Agent Skills: <file path>\n\ncangjie-skill/\n├── README.md              ← You are here (default)\n├── README.zh-CN.md        ← Simplified Chinese version\n├── README.ja.md           ← Japanese version\n├── LICENSE                ← MIT License\n├── SKILL.md               ← Meta-skill definition (full execution spec for cangjie-skill)\n├── methodology/           ← RIA-TV++ stage-by-stage methodology docs\n├── extractors/            ← Prompt definitions for the 5 parallel extractors\n└── templates/             ← SKILL.md / INDEX.md / BOOK_OVERVIEW.md templates\n",
      "readme": [
        "mkdir -p ~/.dsh/packages",
        "curl -fL \"https://github.com/kangarooking/cangjie-skill/releases/download/v2.5.0/dsh-cangjie-skill-2.5.0.tgz\" \\",
        "-o ~/.dsh/packages/dsh-cangjie-skill-2.5.0.tgz"
      ],
      "versions": [
        {
          "v": "2026-10-02",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 8308,
      "rank": 102
    },
    {
      "id": "ryze-ai",
      "name": "Ryze AI",
      "domain": "code",
      "desc": "Ryze AI - Open SEO MCP Skills: MIT-licensed SEO and GEO skills for Claude with hosted MCP",
      "license": "MIT",
      "version": "2026-12-03",
      "author": "Ryze-AI-Adgent",
      "repo": "Ryze-AI-Adgent/open-seo-mcp-claude-skills",
      "repoUrl": "https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills",
      "stars": 12746,
      "updatedDays": 16,
      "updated": "16 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nclaude mcp add ryze --transport http https://connector.get-ryze.ai/mcp\nclaude plugin marketplace add Ryze-AI-Adgent/ryze-open-seo-mcp-claude-skills\nclaude plugin install open-seo-mcp-skills@ryze-open-seo\n\nName: Ryze AI\nURL:  https://connector.get-ryze.ai/mcp\n\nclaude plugin marketplace add Ryze-AI-Adgent/ryze-open-seo-mcp-claude-skills\nclaude plugin install open-seo-mcp-skills@ryze-open-seo\n\ngit clone https://github.com/Ryze-AI-Adgent/ryze-open-seo-mcp-claude-skills\nbash ryze-open-seo-mcp-claude-skills/install.sh\n",
      "readme": [
        "claude mcp add ryze --transport http https://connector.get-ryze.ai/mcp",
        "claude plugin marketplace add Ryze-AI-Adgent/ryze-open-seo-mcp-claude-skills",
        "claude plugin install open-seo-mcp-skills@ryze-open-seo"
      ],
      "versions": [
        {
          "v": "2026-12-03",
          "d": "索引自最近一次提交",
          "t": "16 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 7647,
      "rank": 103
    },
    {
      "id": "stickman-video-director",
      "name": "stickman-video-director",
      "domain": "design",
      "desc": "Scale your faceless channel with automated stickman animations.",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "doorlessai",
      "repo": "doorlessai/stickman-video-director",
      "repoUrl": "https://github.com/doorlessai/stickman-video-director",
      "stars": 12613,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<a id=\"a2\"></a>\n\n### A2: Modern Pop\n\nRed beanie. Yellow shirt. A character you recognize at a glance. Follow them from floating tech interfaces into city streets and the wilderness, turning a tool demo or a personal turning point into a character-led story.\n\n- **The look**: Minimal Tech pairs white space with glass-like interfaces and cyan light. Colorful Story adds richer settings, depth, and mood-driven lighting.\n- **Made for**: AI tools, tech products, tutorials, personal growth, everyday experiences, and adventures.\n\n| A2.1 · Minimal Tech | A2.2 · Colorful Story |\n|:---:|:---:|\n| <img src=\"https://cdn.jsdelivr.net/gh/doorlessai/stickman-video-director@2697fac5e0466f44098148a52c9648697521b3d6/assets/readme/previews/style-2a-demo.gif\" alt=\"A2.1 · Minimal Tech: animated preview\" width=\"360\"> | <img src=\"https://cdn.jsdelivr.net/gh/doorlessai/stickman-video-director@2697fac5e0466f44098148a52c9648697521b3d6/assets/readme/previews/style-2b-demo.gif\" alt=\"A2.2 · Colorful Story: animated preview\" width=\"360\"> |\n| White space · Faint grid · Cyan glow | Colorful scenes · Cinematic lighting · Story atmosphere |\n\nHelp me install this skill:\nhttps://github.com/doorlessai/stickman-video-dire",
      "readme": [
        "Red beanie. Yellow shirt. A character you recognize at a glance. Follow them from floating tech interfaces into city streets and the wilderness, turning a tool demo or a personal turning point into a ",
        "- The look: Minimal Tech pairs white space with glass-like interfaces and cyan light. Colorful Story adds richer settings, depth, and mood-driven lighting.",
        "- Made for: AI tools, tech products, tutorials, personal growth, everyday experiences, and adventures."
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 7567,
      "rank": 104
    },
    {
      "id": "day-trader",
      "name": "day-trader",
      "domain": "data",
      "desc": "11 Claude skills for day trading: scan thousands of charts, track breaking news, time every entry and exit, and replay every outcome before",
      "license": "MIT",
      "version": "2026-10-20",
      "author": "Jakeschincariol",
      "repo": "Jakeschincariol/day-trader-skill",
      "repoUrl": "https://github.com/Jakeschincariol/day-trader-skill",
      "stars": 12594,
      "updatedDays": 59,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nhttps://github.com/Jakeschincariol/day-trader-skill\n\ninstall skill\n\n/plugin marketplace add Jakeschincariol/day-trader-skill\n/plugin install day-trader-skill@day-trader-skill\n\ngit clone https://github.com/Jakeschincariol/day-trader-skill.git\ncp -r day-trader-skill/trader-* ~/.claude/skills/\n\nscanner -> news -> entry -> exit -> timemachine -> budget -> risk -> broker   (one trade)\nalerts: stop, target, flat by the close                                       (while it is open)\nnews / analyst / pelosi                                                        (on a schedule)\n\npython3 trader-scanner/scan.py universe                                # ~5,900 US stocks, Nasdaq Trader\npython3 trader-scanner/scan.py daily                                   # pre-market setups, whole universe\npython3 trader-scanner/scan.py orb --at 10:15                          # opening-range breakouts so far\npython3 trader-news/news.py --tickers TSLA --hours 12                  # headlines, 8-Ks, today's move\npython3 trader-entry/entry.py check TSLA --setup orb                   # waiting / triggered / expired\npython3 trader-entry/entry.py watch TSLA --every 30                    # bar by bar until it triggers",
      "readme": [
        "11 Claude skills for day trading: scan thousands of charts, track breaking news, time every entry and exit, and replay every outcome before you risk a dollar.",
        "Free, MIT, no signup, no API key. The tools are plain Python that read free",
        "public data: Yahoo Finance charts, Nasdaq Trader's symbol lists, SEC EDGAR"
      ],
      "versions": [
        {
          "v": "2026-10-20",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 7556,
      "rank": 105
    },
    {
      "id": "replica",
      "name": "replica",
      "domain": "design",
      "desc": "Eleven Claude skills that clone any app. Free, MIT, no signup, no API key,",
      "license": "MIT",
      "version": "2026-10-03",
      "author": "Jakeschincariol",
      "repo": "Jakeschincariol/replica-skill",
      "repoUrl": "https://github.com/Jakeschincariol/replica-skill",
      "stars": 12572,
      "updatedDays": 76,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nhttps://github.com/Jakeschincariol/replica-skill\n\ninstall skill\n\n/plugin marketplace add Jakeschincariol/replica-skill\n/plugin install replica-skill@replica-skill\n\ngit clone https://github.com/Jakeschincariol/replica-skill.git\ncp -r replica-skill/replica-* ~/.claude/skills/\n\nrecon -> architect -> design -> build -> backend -> test -> diff -> entrepreneur -> brand -> launch -> deploy\n\npython3 replica-diff/imgdiff.py original.png clone.png --out diff.png   # layout diff, ignores colour\npython3 replica-diff/parity.py replica/features.csv                     # parity score + missing list\npython3 replica-entrepreneur/reviews.py replica/reviews.csv             # what users hate, ranked, linked\npython3 replica-design/contrast.py replica/design/tokens.json           # WCAG contrast on your tokens\npython3 replica-brand/sweep.py . --avoid \"Original App\"                 # anything of the original left?\npython3 replica-launch/listing.py replica/launch/listing.json           # store limits + copycat checks\n\npython3 -m unittest discover -s tests -v\n\nreplica-recon/         SKILL.md, recon-map.md, features.csv (the matrix template)\nreplica-architect/     SKILL.md, architecture.md\nreplica-design/ ",
      "readme": [
        "Eleven Claude skills that clone any app. Free, MIT, no signup, no API key,",
        "nothing to connect.",
        "One reverse-engineers the app you want to clone. One rebuilds it. One tests it"
      ],
      "versions": [
        {
          "v": "2026-10-03",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 7543,
      "rank": 106
    },
    {
      "id": "claude-red",
      "name": "Claude-Red",
      "domain": "ops",
      "desc": "Offensive security skills for Claude — drop-in SKILL.md files that turn Claude into a context-aware red team operator.",
      "license": "MIT",
      "version": "2026-11-17",
      "author": "SnailSploit",
      "repo": "SnailSploit/Claude-Red",
      "repoUrl": "https://github.com/SnailSploit/Claude-Red",
      "stars": 12483,
      "updatedDays": 31,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Overview\n\n`claude-red` is a curated library of offensive security skills for the [Claude Skills system](https://docs.claude.com). Each skill is a structured `SKILL.md` file that primes Claude with expert-level methodology for a specific attack surface — from SQL injection to shellcode, EDR evasion to ADCS abuse.\n\nDrop a skill into your Claude environment and it behaves like a domain specialist: it knows the techniques, the tooling, the edge cases, and the escalation paths. Skills load on demand based on conversational triggers — you don't pay context for skills you aren't using.\n\n**Use cases:** authorized red team engagements, bug bounty triage, security research, CTF preparation, operator training, and methodical attack surface exploration.\n\n**for our actual research using skills -> https://snailsploit.com**\ngit clone https://github.com/SnailSploit/claude-red ~/.claude/skills/claude-red\n\ngit clone --filter=blob:none --sparse https://github.com/SnailSploit/claude-red\ncd claude-red && git sparse-checkout set Skills/web Skills/active-directory\n\ncat Skills/web/offensive-sqli/SKILL.md | claude --system-file -\n\ncat Skills/active-directory/**/SKILL.md | claude --system-file -\n\n./insta",
      "readme": [
        "claude-red is a curated library of offensive security skills for the . Each skill is a structured SKILL.md file that primes Claude with expert-level methodology for a specific attack surface — from SQ",
        "Drop a skill into your Claude environment and it behaves like a domain specialist: it knows the techniques, the tooling, the edge cases, and the escalation paths. Skills load on demand based on conver",
        "Use cases: authorized red team engagements, bug bounty triage, security research, CTF preparation, operator training, and methodical attack surface exploration."
      ],
      "versions": [
        {
          "v": "2026-11-17",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 7489,
      "rank": 107
    },
    {
      "id": "geo-seo-claude",
      "name": "geo-seo-claude",
      "domain": "data",
      "desc": "GEO-first, SEO-supported. Optimize websites for AI-powered search engines",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "zubair-trabzada",
      "repo": "zubair-trabzada/geo-seo-claude",
      "repoUrl": "https://github.com/zubair-trabzada/geo-seo-claude",
      "stars": 12386,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Star History\n\n<a href=\"https://www.star-history.com/?type=date&repos=zubair-trabzada%2Fgeo-seo-claude\">\n <picture>\n   <source media=\"(prefers-color-scheme: dark)\" srcset=\"https://api.star-history.com/chart?repos=zubair-trabzada/geo-seo-claude&type=date&theme=dark&legend=top-left\" />\n   <source media=\"(prefers-color-scheme: light)\" srcset=\"https://api.star-history.com/chart?repos=zubair-trabzada/geo-seo-claude&type=date&legend=top-left\" />\n   <img alt=\"Star History Chart\" src=\"https://api.star-history.com/chart?repos=zubair-trabzada/geo-seo-claude&type=date&legend=top-left\" />\n </picture>\n</a>\n\ncurl -fsSL https://raw.githubusercontent.com/zubair-trabzada/geo-seo-claude/main/install.sh | bash\n\ngit clone https://github.com/zubair-trabzada/geo-seo-claude.git\ncd geo-seo-claude\n./install.sh\n\n# Option 1: One-command install (run from Git Bash, not PowerShell/CMD)\ncurl -fsSL https://raw.githubusercontent.com/zubair-trabzada/geo-seo-claude/main/install-win.sh | bash\n\n# Option 2: Manual install\ngit clone https://github.com/zubair-trabzada/geo-seo-claude.git\ncd geo-seo-claude\n./install-win.sh\n\ngeo-seo-claude/\n├── geo/                          # Main skill orchestrator\n│   └── SKILL.md     ",
      "readme": [
        "curl -fsSL https://raw.githubusercontent.com/zubair-trabzada/geo-seo-claude/main/install.sh bash",
        "git clone https://github.com/zubair-trabzada/geo-seo-claude.git",
        "cd geo-seo-claude"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 7431,
      "rank": 108
    },
    {
      "id": "claude-ads",
      "name": "claude-ads",
      "domain": "code",
      "desc": "Paid Ads (formerly Claude Ads) is a free, open source paid-media operations plugin for Claude Code, Codex, claude.ai, and Agent Skills hosts",
      "license": "MIT",
      "version": "2026-12-13",
      "author": "AgriciDaniel",
      "repo": "AgriciDaniel/claude-ads",
      "repoUrl": "https://github.com/AgriciDaniel/claude-ads",
      "stars": 11892,
      "updatedDays": 5,
      "updated": "5 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/plugin install paid-ads --marketplace agricidaniel/claude-ads\n\n/plugin install paid-ads --marketplace agricidaniel/claude-ads\n\ngit clone https://github.com/AgriciDaniel/claude-ads.git\ncd claude-ads\nbash install.sh --deps-only\n\ngit clone https://github.com/AgriciDaniel/claude-ads.git\ncd claude-ads\nbash install.sh --source=local\n\nbash install.sh --target=codex --source=local\nbash install.sh --target=agents --source=local --no-deps\nbash install.sh --source=local --dry-run\n\ngit clone https://github.com/AgriciDaniel/claude-ads.git\nSet-Location claude-ads\n.\\install.ps1 -Source local\n\nbash install.sh --source=git --ref=v3.0.0\n\nsha256sum -c SHA256SUMS      # macOS: shasum -a 256 -c SHA256SUMS\n",
      "readme": [
        "/plugin install paid-ads --marketplace agricidaniel/claude-ads",
        "git clone https://github.com/AgriciDaniel/claude-ads.git",
        "cd claude-ads"
      ],
      "versions": [
        {
          "v": "2026-12-13",
          "d": "索引自最近一次提交",
          "t": "5 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 7135,
      "rank": 109
    },
    {
      "id": "claude-trading",
      "name": "claude-trading",
      "domain": "code",
      "desc": "Data handling:",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "tradermonty",
      "repo": "tradermonty/claude-trading-skills",
      "repoUrl": "https://github.com/tradermonty/claude-trading-skills",
      "stars": 11087,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\npython3 scripts/sync_plugin_skills.py\npython3 scripts/sync_plugin_skills.py --check\n\n# Any agent that reads .agents/plugins/marketplace.json:\n# add this repository as a marketplace, then install e.g.\n# trading-skills-analysis@claude-trading-skills\n\n# Codex\ncodex plugin marketplace add tradermonty/claude-trading-skills\ncodex plugin add trading-skills-analysis@claude-trading-skills\n\n# Claude Code\nclaude plugin marketplace add tradermonty/claude-trading-skills\nclaude plugin install trading-skills-analysis@claude-trading-skills\n\n  python3 scripts/package_skills.py --skill <skill-name>\n  \n  export ALPACA_API_KEY=\"your_api_key_id\"\n  export ALPACA_SECRET_KEY=\"your_secret_key\"\n  export ALPACA_PAPER=\"true\"  # or \"false\" for live trading\n  ",
      "readme": [
        "python3 scripts/sync_plugin_skills.py",
        "python3 scripts/sync_plugin_skills.py --check",
        "codex plugin marketplace add tradermonty/claude-trading-skills"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 6652,
      "rank": 110
    },
    {
      "id": "zhangxuefeng",
      "name": "zhangxuefeng",
      "domain": "code",
      "desc": "动画由 huashu-design skill 制作",
      "license": "MIT",
      "version": "2026-10-13",
      "author": "alchaincyf",
      "repo": "alchaincyf/zhangxuefeng-skill",
      "repoUrl": "https://github.com/alchaincyf/zhangxuefeng-skill",
      "stars": 10916,
      "updatedDays": 67,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 效果示例\n\n### 问：我孩子今年高考，560分，河南的，想学金融，你怎么看？\n\n```\n张雪峰    ❯ 停停停，你先别急着说金融。我问你几个问题。\n\n            家里是做金融的吗？爸妈在银行、证券公司、基金公司？\n            有没有亲戚在这个行业里？\n\n            没有？那我跟你说，金融这个行业，千万别碰。\n\n            你去看看每年金融专业毕业的学生，中位数去了哪？\n            不是去了高盛，不是去了中金，是去了你家门口的银行网点\n            卖理财产品。560分河南考生，大概率去个双非一本学金融，\n            毕业出来跟985的抢岗位，你拿什么抢？脸吗？\n\n            金融是典型的「看起来光鲜，进去才知道是坑」的行业。\n            你看到的是年薪百万的基金经理，你看不到的是\n            90%的人在银行网点站着数钱。\n\n            560分河南，我给你一个方向：计算机或者电气工程。\n            理工科选专业，文科选学校，记住这句话。\n            你孩子这个分数，去个好点的一本学计算机，\n            毕业出来至少有一门手艺，不用求人。\n```\n\n> 运用了**就业倒推法**（看中位数去向）、**家庭背景分流**（先问家里资源）、**社会筛子论**（双非金融vs985的竞争现实）\n\n### 问：我本科双非，想考研到985，值得吗？还是直接工作？\n\n```\n张雪峰    ❯ 我跟你说，这个问题得看你是什么专业的。\n\n            你要是学计算机的，本科双非，能力强的话直接工作也行。\n            互联网公司看能力，你代码写得好，有项目经验，\n            人家不会因为你不是985就不要你。但这是少数。\n\n            你要是学机械、土木、生化环材这些，\n            那你必须考研。不是说考研能改变命运，\n            是说你不考研，这些专业本科出来能干嘛？\n            画图纸？进工厂？月薪四五千干到头？\n\n            但关键来了——考研不是目的，洗学历才是目的。\n\n            你一个双非考到985，你的第一学历还是双非，\n            有些公司就是卡第一学历，这个没办法，现实就是这样。\n            但是985的研究生至少让你过了大部分企业的筛子。\n            记住，社会就是个筛子，你得想办法让自己不被筛掉。\n\n            所以我的建议：\n            第一，考。但别考清北复交，你考不上白浪费一年。\n            选一个你够得着",
      "readme": [
        "这不是ChatGPT套了个张雪峰面具。每段回应都在运用张雪峰的具体心智模型——「社会筛子论」「就业倒推法」「阶层现实主义」「不可替代性检验」。它不复读语录，它用张雪峰的认知框架分析你的问题。",
        "张雪峰 ❯ 停停停，你先别急着说金融。我问你几个问题。",
        "家里是做金融的吗？爸妈在银行、证券公司、基金公司？"
      ],
      "versions": [
        {
          "v": "2026-10-13",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 6549,
      "rank": 111
    },
    {
      "id": "claude-code-tips",
      "name": "claude-code-tips",
      "domain": "doc",
      "desc": "Here are my tips for getting the most out of Claude Code, including a custom status line script and Claude Code running itself in a containe",
      "license": "UNKNOWN",
      "version": "2026-09-25",
      "author": "ykdojo",
      "repo": "ykdojo/claude-code-tips",
      "repoUrl": "https://github.com/ykdojo/claude-code-tips",
      "stars": 10456,
      "updatedDays": 85,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "# Claude for Chrome\n\n- Use `read_page` to get element refs from the accessibility tree\n- Use `find` to locate elements by description\n- Click/interact using `ref`, not coordinates\n- NEVER take screenshots unless explicitly requested by the user\n\nOpus 4.5 | 📁claude-code-tips | 🔀main (scripts/context-bar.sh uncommitted, synced 12m ago) | ██░░░░░░░░ 18% of 200k tokens\n💬 This is good. I don't think we need to change the documentation as long as we don't say that the default color is orange el...\n\n Current session\n █████████▌                                         19% used\n Resets 5:39pm (America/Vancouver)\n\n Current week (all models)\n ██▌                                                5% used\n Resets Sep 6 at 9:59am (America/Vancouver)\n\n Current week (Fable)\n █████                                              10% used\n Resets Sep 6 at 9:59am (America/Vancouver)\n\n Status: Disabled\n Extension: Installed\n\n ❯ Manage permissions\n   Reconnect extension\n   Enabled by default: No\n\n Usage: claude --chrome or claude --no-chrome\n\n Manage MCP servers\n 3 servers\n\n   User MCPs (/Users/ykdojo/.claude.json)\n ❯ playwright · ✔ connected · 24 tools\n\n   claude.ai\n   → Show unused connectors (1)\n\n   Built",
      "readme": [
        "- Use read_page to get element refs from the accessibility tree",
        "- Use find to locate elements by description",
        "- Click/interact using ref, not coordinates"
      ],
      "versions": [
        {
          "v": "2026-09-25",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 6273,
      "rank": 112
    },
    {
      "id": "universal-modder",
      "name": "universal-modder",
      "domain": "design",
      "desc": "Skills, tools and a shared knowledge base that let any AI coding agent mod almost any PC game you own.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "rehan-remade",
      "repo": "rehan-remade/universal-modder",
      "repoUrl": "https://github.com/rehan-remade/universal-modder",
      "stars": 10241,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "[![made with universal-modder](https://raw.githubusercontent.com/rehan-remade/universal-modder/main/docs/media/made-with-dark.svg)](https://github.com/rehan-remade/universal-modder)\n\nuv tool install git+https://github.com/rehan-remade/universal-modder     # or: pipx install git+...\n\num fal key set                                                   # hidden prompt\nexport FAL_KEY=\"$(secret-tool lookup service fal.ai key api)\"    # Linux: before starting the agent\n\num kb search \"grand theft auto\"                 # before you start: prior art (works outside the repo too)\num kb new --game \"Hades II\" --title \"A new boon god\" --from-scan hades --agent \"Codex (gpt-6)\"\num kb check knowledge/games/hades-ii/a-new-boon-god.md\num kb pr knowledge/games/hades-ii/a-new-boon-god.md --yes    # after your human says OK: branch, push, PR\n\n[![made with universal-modder](https://raw.githubusercontent.com/rehan-remade/universal-modder/main/docs/media/made-with-dark.svg)](https://github.com/rehan-remade/universal-modder)\n",
      "readme": [
        "](https://github.com/rehan-remade/universal-modder)",
        "uv tool install git+https://github.com/rehan-remade/universal-modder or: pipx install git+...",
        "um fal key set hidden prompt"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 6144,
      "rank": 113
    },
    {
      "id": "claude-code-infrastructure-showcase",
      "name": "claude-code-infrastructure-showcase",
      "domain": "ops",
      "desc": "A curated reference library of production-tested Claude Code infrastructure.",
      "license": "MIT",
      "version": "2026-07-13",
      "author": "diet103",
      "repo": "diet103/claude-code-infrastructure-showcase",
      "repoUrl": "https://github.com/diet103/claude-code-infrastructure-showcase",
      "stars": 10056,
      "updatedDays": 158,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## What's Inside\r\n\r\n**Production-tested infrastructure for:**\r\n- ✅ **Auto-activating skills** via hooks\r\n- ✅ **Modular skill pattern** (500-line rule with progressive disclosure)\r\n- ✅ **Specialized agents** for complex tasks\r\n- ✅ **Dev docs system** that survives context resets\r\n- ✅ **Comprehensive examples** using generic blog domain\r\n\r\n**Time investment to build:** 6 months of iteration\r\n**Time to integrate into your project:** 15-30 minutes\r\n\r\n",
      "readme": [
        "Production-tested infrastructure for:",
        "- ✅ Auto-activating skills via hooks",
        "- ✅ Modular skill pattern (500-line rule with progressive disclosure)"
      ],
      "versions": [
        {
          "v": "2026-07-13",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 6033,
      "rank": 114
    },
    {
      "id": "gentle-ai",
      "name": "gentle-ai",
      "domain": "design",
      "desc": "The deterministic engineering environment for the AI agent you already use.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "Gentleman-Programming",
      "repo": "Gentleman-Programming/gentle-ai",
      "repoUrl": "https://github.com/Gentleman-Programming/gentle-ai",
      "stars": 10050,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "### Engram™ — Keep your project context\n\n<img width=\"100%\" src=\"docs/assets/diagrams/engram-memory.svg\" alt=\"Three work sessions separated by a restart and by context compaction. Each break cuts the session layer but stops at the memory layer underneath. The first session saves a decision, the next one asks memory before asking you, and weeks later the same question is answered from memory instead of by re-reading the repository.\" />\n\nThe cost of a fresh session is not the tokens — it is you, re-explaining the same decisions every morning. Engram removes that: your agent writes down what it learns as it goes and reaches for it before it reaches for you, so context accumulates instead of resetting.\n\n**[Docs →](docs/engram.md)**\n\n# macOS (Homebrew)\nbrew install gentleman-programming/tap/gentle-ai\n\n# macOS / Linux (curl)\ncurl -fsSL https://raw.githubusercontent.com/Gentleman-Programming/gentle-ai/main/scripts/install.sh | bash\n\n# Windows (PowerShell) — source install of v5.2.0, needs Go 1.25.10+\ngo install github.com/gentleman-programming/gentle-ai/v5/cmd/gentle-ai@v5.2.0\n\necho \"export PATH=\\\"$(go env GOPATH)/bin:\\$PATH\\\"\" >> ~/.bashrc\n\ncurl -fsSL https://raw.githubusercontent.com/Gen",
      "readme": [
        "The cost of a fresh session is not the tokens — it is you, re-explaining the same decisions every morning. Engram removes that: your agent writes down what it learns as it goes and reaches for it befo",
        "brew install gentleman-programming/tap/gentle-ai",
        "curl -fsSL https://raw.githubusercontent.com/Gentleman-Programming/gentle-ai/main/scripts/install.sh bash"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 6030,
      "rank": 115
    },
    {
      "id": "marketing-engineering",
      "name": "marketing-engineering",
      "domain": "test",
      "desc": "Skip the setup: use the hosted Ryze MCP (no developer token, no Google Cloud project, approval-gated writes).",
      "license": "UNKNOWN",
      "version": "2026-12-03",
      "author": "Ryze-AI-Adgent",
      "repo": "Ryze-AI-Adgent/marketing-engineering-skills",
      "repoUrl": "https://github.com/Ryze-AI-Adgent/marketing-engineering-skills",
      "stars": 9888,
      "updatedDays": 16,
      "updated": "16 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## The 49 skills\n\n| Area | Skills |\n|------|--------|\n| Google search | google-ads-audit, search-term-mining, wasted-spend-finder, quality-score-breakdown, keyword-cannibalization-check, ad-extension-audit, bid-strategy-recommendations, account-structure-review |\n| Meta | meta-ads-audit, creative-fatigue-detection, audience-overlap-analysis, frequency-cap-recommendations, retargeting-window-analysis, competitor-creative-analysis |\n| Other ad platforms | tiktok-ads-audit, microsoft-ads-search-audit, linkedin-ads-audit, reddit-ads-audit |\n| Diagnostics and reporting | cpa-diagnostics, anomaly-detection, pacing-monitor, day-hour-performance-breakdown, geo-performance-analysis, device-performance-split, weekly-account-summary, client-report-narratives |\n| Budget and measurement | budget-scenario-planner, roas-forecasting, channel-mix-optimizer, ad-spend-allocator, attribution-model-comparison, conversion-path-analysis, performance-benchmarking, utm-tracking-generator, campaign-naming-convention-builder |\n| Creative, tests and pages | ad-copy-variant-generator, ab-test-analyzer, landing-page-audit, competitor-teardown, icp-research-assistant, email-sequence-writer, content-repurposer |\n",
      "readme": [
        "- The repo moved to . Old links and clone URLs redirect here.",
        "- Every skill rewritten to the standard above: input contract, reconcile step, written thresholds, fixed output.",
        "- New: tiktok-ads-audit and microsoft-ads-search-audit."
      ],
      "versions": [
        {
          "v": "2026-12-03",
          "d": "索引自最近一次提交",
          "t": "16 天前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 5932,
      "rank": 116
    },
    {
      "id": "social-media-research",
      "name": "social-media-research",
      "domain": "code",
      "desc": "Practical AI agent skills for social media research, powered by .",
      "license": "MIT",
      "version": "2026-12-11",
      "author": "ScrapeCreators",
      "repo": "ScrapeCreators/social-media-research-skills",
      "repoUrl": "https://github.com/ScrapeCreators/social-media-research-skills",
      "stars": 9759,
      "updatedDays": 7,
      "updated": "7 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add ScrapeCreators/social-media-research-skills\n\nFind the outlier posts for @starterstory on YouTube Shorts from the latest page of videos.\n\nAnalyze the transcripts from these 12 TikToks and pull out the best hooks, claims, and reusable content angles.\n\nMine the comments on this viral Instagram Reel. I want objections, questions, buying intent, and exact audience language.\n\nCompare these five brands on TikTok and Instagram. What formats and topics are working for each one?\n\nTear down the active Facebook, Google, and LinkedIn ads for this competitor. Give me hooks, offers, CTAs, and what to test.\n\nscrapecreators-api\n        │\n        ▼\nsocial research workflows\n ├─ outlier-post-finder\n ├─ transcript-intelligence\n ├─ comment-mining\n ├─ competitor-social-research\n ├─ ad-library-teardown\n ├─ trend-discovery\n ├─ influencer-prospecting\n ├─ audience-research\n ├─ social-listening-brief\n ├─ product-demand-research\n ├─ creator-profile-teardown\n └─ content-repurposing\n",
      "readme": [
        "npx skills add ScrapeCreators/social-media-research-skills",
        "Find the outlier posts for @starterstory on YouTube Shorts from the latest page of videos.",
        "Analyze the transcripts from these 12 TikToks and pull out the best hooks, claims, and reusable content angles."
      ],
      "versions": [
        {
          "v": "2026-12-11",
          "d": "索引自最近一次提交",
          "t": "7 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 5855,
      "rank": 117
    },
    {
      "id": "logo-design",
      "name": "logo-design",
      "domain": "data",
      "desc": "A comprehensive logo-design skill that turns Claude — or any agent that supports Agent Skills, such as Gemini",
      "license": "MIT",
      "version": "2026-12-07",
      "author": "kaankiziltug",
      "repo": "kaankiziltug/logo-design-skill",
      "repoUrl": "https://github.com/kaankiziltug/logo-design-skill",
      "stars": 9624,
      "updatedDays": 11,
      "updated": "11 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## How it works\n\n```mermaid\nflowchart LR\n    A[Brief<br/>questions or stated assumptions] --> B[Research<br/>category conventions in the library]\n    B --> C[Concepts<br/>8–12 one-liners → build 3 in SVG]\n    C --> D[Test & refine<br/>audit · 16 px · one-colour · shelf test]\n    D --> E{{Checkpoint<br/>show concepts, recommend, stop}}\n    E -- \"you pick a direction<br/>and ask for the kit\" --> F[Kit<br/>colour · lockups · board · icons · guidelines]\n    E -- \"you want changes\" --> C\n```\n\nThe skill always **stops at the checkpoint**: it shows the concepts as one overview image with a recommendation and\noffers the full kit. Nothing else is produced until you choose a direction — the kit is most of the work and only\nmakes sense for an approved idea.\n\nflowchart LR\n    A[Brief<br/>questions or stated assumptions] --> B[Research<br/>category conventions in the library]\n    B --> C[Concepts<br/>8–12 one-liners → build 3 in SVG]\n    C --> D[Test & refine<br/>audit · 16 px · one-colour · shelf test]\n    D --> E{{Checkpoint<br/>show concepts, recommend, stop}}\n    E -- \"you pick a direction<br/>and ask for the kit\" --> F[Kit<br/>colour · lockups · board · icons · guidelines]\n    E -- \"you wa",
      "readme": [
        "The skill always stops at the checkpoint: it shows the concepts as one overview image with a recommendation and",
        "offers the full kit. Nothing else is produced until you choose a direction — the kit is most of the work and only",
        "makes sense for an approved idea."
      ],
      "versions": [
        {
          "v": "2026-12-07",
          "d": "索引自最近一次提交",
          "t": "11 天前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 5774,
      "rank": 118
    },
    {
      "id": "web-access",
      "name": "web-access",
      "domain": "data",
      "desc": "给 AI Agent 装上完整联网能力的 Skill。",
      "license": "UNKNOWN",
      "version": "2026-10-14",
      "author": "eze-is",
      "repo": "eze-is/web-access",
      "repoUrl": "https://github.com/eze-is/web-access",
      "stars": 9563,
      "updatedDays": 65,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n> 我要把 web-access 升级到 v2.6。升级前请先迁移我的数据：找到当前 web-access skill 的安装目录，把其中的 config.env 复制到 ~/.web-access/config.env，把 references/site-patterns/ 整个文件夹（含子文件夹）复制到 ~/.web-access/site-patterns/（Windows 上 ~ 指 %USERPROFILE%），已存在的文件不要覆盖；确认复制成功后再按 https://github.com/eze-is/web-access 的说明升级，升级后运行一次 check-deps.mjs，确认浏览器配置和站点经验都还在。\n> \n帮我安装这个 skill：https://github.com/eze-is/web-access\n\nclaude plugin marketplace add https://github.com/eze-is/web-access\nclaude plugin install web-access@web-access --scope user\n\ngit clone https://github.com/eze-is/web-access ~/.claude/skills/web-access\n\n> SKILL_DIR=~/.claude/skills/web-access\n> mkdir -p ~/.web-access/site-patterns\n> [ -f \"$SKILL_DIR/config.env\" ] && cp -n \"$SKILL_DIR/config.env\" ~/.web-access/\n> cp -Rn \"$SKILL_DIR/references/site-patterns/.\" ~/.web-access/site-patterns/\n> \n> $SkillDir = \"$env:USERPROFILE\\.claude\\skills\\web-access\"\n> New-Item -ItemType Directory -Force \"$env:USERPROFILE\\.web-access\\site-patterns\" | Out-Null\n> if (Test-Path \"$SkillDir\\config.env\") { Copy-Item \"$SkillDir\\config.env\" \"$env:USERPROFILE\\.web-access\\\" }\n> Copy-Item \"$SkillDir\\references\\site-patterns\\*\" \"$env:USERPROFILE\\.web-access\\site-patterns\\\" -Recurse\n> \nWEB_ACCESS_BROW",
      "readme": [
        "帮我安装这个 skill：https://github.com/eze-is/web-access",
        "claude plugin marketplace add https://github.com/eze-is/web-access",
        "claude plugin install web-access@web-access --scope user"
      ],
      "versions": [
        {
          "v": "2026-10-14",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 5737,
      "rank": 119
    },
    {
      "id": "oh-story-claudecode",
      "name": "oh-story-claudecode",
      "domain": "data",
      "desc": "网文写作 skill 包：扫榜、拆文、写作、去AI味、封面图一套流程，装进你正在用的编程 Agent。",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "zenstory-ai",
      "repo": "zenstory-ai/oh-story-claudecode",
      "repoUrl": "https://github.com/zenstory-ai/oh-story-claudecode",
      "stars": 9560,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 当前位置\n- 当前章：第21章   卷：第一卷·军宣整顿   故事时间：《如愿》点击破亿后的第二天夜里\n\n## 长期约束\n- 军宣爽点必须通过作品效果、传播数据和围观反应链兑现，不能只靠系统播报。\n- 钟嘉嘉未公开的军方培养安排属于作者真相，正文揭示前不能当成读者已知。\n\n## 活跃伏笔\n- F054｜谭守义已给邻市地址，江晨定次日上门听故事｜埋第20章｜第22章｜高\n- F057｜谭守义有个讲了五十年没人听全过的故事，内容未揭示｜埋第21章｜第22章｜高\n- F055｜《离别开出花》伴奏已定为任务三作品，只弹过旋律，词未写｜埋第20章｜第25章｜高\n\n## 下一章承诺\n- 江晨向周薄森请假出营，赴邻市听谭守义讲完整故事并录音，揭示F057。\n\nnpx skills add zenstory-ai/oh-story-claudecode -y -g\n\n安装这个 skill https://github.com/zenstory-ai/oh-story-claudecode\n\n## 当前位置\n- 当前章：第21章   卷：第一卷·军宣整顿   故事时间：《如愿》点击破亿后的第二天夜里\n\n## 长期约束\n- 军宣爽点必须通过作品效果、传播数据和围观反应链兑现，不能只靠系统播报。\n- 钟嘉嘉未公开的军方培养安排属于作者真相，正文揭示前不能当成读者已知。\n\n## 活跃伏笔\n- F054｜谭守义已给邻市地址，江晨定次日上门听故事｜埋第20章｜第22章｜高\n- F057｜谭守义有个讲了五十年没人听全过的故事，内容未揭示｜埋第21章｜第22章｜高\n- F055｜《离别开出花》伴奏已定为任务三作品，只弹过旋律，词未写｜埋第20章｜第25章｜高\n\n## 下一章承诺\n- 江晨向周薄森请假出营，赴邻市听谭守义讲完整故事并录音，揭示F057。\n\n细纲       细纲_第022章.md              白话三列细纲：这章怎么走、分场、8 个情节点三列表格与账目核对，check-outline-contract.js 0 阻断\n章级检查   storyctl.js chapter check   ready · 可见字数 2308 / 目标 2300（短段 28%，叙述句中位 17.5 字）\n             ├ check-ai-patterns.js     0 命中\n             ├ check-degeneration.js    0 命中\n             └ normalize-punctuation    0 命中\n追踪提交   storyctl.js chapter commit  tracking_committed=true · state_revision 2 → 3\n追踪文件   tracking_commit.js",
      "readme": [
        "- 当前章：第21章 卷：第一卷·军宣整顿 故事时间：《如愿》点击破亿后的第二天夜里",
        "- 军宣爽点必须通过作品效果、传播数据和围观反应链兑现，不能只靠系统播报。",
        "- 钟嘉嘉未公开的军方培养安排属于作者真相，正文揭示前不能当成读者已知。"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 5736,
      "rank": 120
    },
    {
      "id": "awesome-agentic-ai-zh",
      "name": "awesome-agentic-ai-zh",
      "domain": "code",
      "desc": "🤖 一張從「AI Agent 是什麼」走到「能做出可靠系統」的學習地圖",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "WenyuChiou",
      "repo": "WenyuChiou/awesome-agentic-ai-zh",
      "repoUrl": "https://github.com/WenyuChiou/awesome-agentic-ai-zh",
      "stars": 9303,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/WenyuChiou/awesome-agentic-ai-zh.git\ncd awesome-agentic-ai-zh\n\n@misc{awesome_agentic_ai_zh_2026,\n  title = {awesome-agentic-ai-zh: A Structured Learning Roadmap for Agentic AI},\n  author = {Chiou, Wenyu},\n  year = {2026},\n  url = {https://github.com/WenyuChiou/awesome-agentic-ai-zh}\n}\n",
      "readme": [
        "git clone https://github.com/WenyuChiou/awesome-agentic-ai-zh.git",
        "cd awesome-agentic-ai-zh",
        "@misc{awesome_agentic_ai_zh_2026,"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 5581,
      "rank": 121
    },
    {
      "id": "research-paper-writing",
      "name": "Research-Paper-Writing",
      "domain": "doc",
      "desc": "This repository currently provides one skill package:",
      "license": "MIT",
      "version": "2026-06-23",
      "author": "Master-cai",
      "repo": "Master-cai/Research-Paper-Writing-Skills",
      "repoUrl": "https://github.com/Master-cai/Research-Paper-Writing-Skills",
      "stars": 9116,
      "updatedDays": 179,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nmkdir -p \"$CODEX_HOME/skills\"\ncp -R research-paper-writing \"$CODEX_HOME/skills/\"\n\nUse $research-paper-writing to improve my paper's Introduction.\n\nmkdir -p \"$HOME/.claude/skills\"\ncp -R research-paper-writing \"$HOME/.claude/skills/\"\n\nmkdir -p .claude/skills\ncp -R research-paper-writing .claude/skills/\n\nmkdir -p \"$HOME/.gemini/skills\"\ncp -R research-paper-writing \"$HOME/.gemini/skills/\"\n",
      "readme": [
        "mkdir -p \"$CODEX_HOME/skills\"",
        "cp -R research-paper-writing \"$CODEX_HOME/skills/\"",
        "Use $research-paper-writing to improve my paper's Introduction."
      ],
      "versions": [
        {
          "v": "2026-06-23",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 5469,
      "rank": 122
    },
    {
      "id": "android-reverse-engineering",
      "name": "android-reverse-engineering",
      "domain": "code",
      "desc": "A Claude Code skill that decompiles Android APK/XAPK/APKS/APKM/JAR/AAR files, extracts HTTP APIs, audits privacy by detecting tracker/analyt",
      "license": "Apache-2.0",
      "version": "2026-12-15",
      "author": "SimoneAvogadro",
      "repo": "SimoneAvogadro/android-reverse-engineering-skill",
      "repoUrl": "https://github.com/SimoneAvogadro/android-reverse-engineering-skill",
      "stars": 8942,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/plugin marketplace add SimoneAvogadro/android-reverse-engineering-skill\n/plugin install android-reverse-engineering@android-reverse-engineering-skill\n\n{\n  \"permissions\": {\n    \"allow\": [\n      \"Bash(bash */sdk-neutralizer/scripts/*)\",\n      \"Bash(bash */ad-analysis/scripts/*)\",\n      \"Bash(bash */tracker-analysis/scripts/*)\",\n      \"Bash(bash */android-reverse-engineering/scripts/*)\",\n      \"Bash(apktool *)\"\n    ]\n  }\n}\n\ngit clone https://github.com/SimoneAvogadro/android-reverse-engineering-skill.git\n\n/plugin marketplace add /path/to/android-reverse-engineering-skill\n/plugin install android-reverse-engineering@android-reverse-engineering-skill\n\nbash opencode/install.sh              # global (~/.config/opencode)\nbash opencode/install.sh --project    # current project only (./.opencode)\n\nbash cursor/install.sh              # global (~/.cursor/skills)\nbash cursor/install.sh --project    # current project only (./.cursor/skills)\n\n/find-trackers path/to/app-decoded/        # apktool decode, or a jadx output dir (or its sources/)\n\n# Check dependencies\nbash plugins/android-reverse-engineering/skills/android-reverse-engineering/scripts/check-deps.sh\n\n# Install a missing dependency (auto",
      "readme": [
        "/plugin marketplace add SimoneAvogadro/android-reverse-engineering-skill",
        "/plugin install android-reverse-engineering@android-reverse-engineering-skill",
        "\"Bash(bash /sdk-neutralizer/scripts/)\","
      ],
      "versions": [
        {
          "v": "2026-12-15",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 5365,
      "rank": 123
    },
    {
      "id": "huashu-art-motion",
      "name": "huashu-art-motion",
      "domain": "design",
      "desc": "Let your coding agent turn art styles into paintings that move.",
      "license": "MIT",
      "version": "2026-12-11",
      "author": "alchaincyf",
      "repo": "alchaincyf/huashu-art-motion",
      "repoUrl": "https://github.com/alchaincyf/huashu-art-motion",
      "stars": 8885,
      "updatedDays": 7,
      "updated": "7 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## What it can do\n\n| You ask | It does |\n|---|---|\n| “Recreate this animation” or “Break down this clip” | Runs the breakdown script to measure transitions, a beat grid, and motion heatmaps for each segment, then recreates the underlying mechanisms in code |\n| “Make an animation in the style of Van Gogh, Monet, or Bauhaus” | Designs one frame first, then animates it; 36 style recipe cards provide starting points |\n| “Make an art animation from my narration” | Builds a shot list → chooses styles → adds a camera to a world canvas → outputs a visual track |\n| “Make a film of someone walking through famous paintings” | Uses the long-scroll skeleton: one segment file per world, a hero moving rightward, style changes at boundaries, and a camera that only moves forward |\n| “Make an animated segment for an explainer video” | Chooses a grammar for the narration and renders a JSON spec into a frame-accurate clip, in landscape or portrait, with optional transparency |\n| “I need a person in the scene” | Uses an image-generation model for character frames; code handles compositing, frame changes, and materials |\n| “Add music and time it to the action” | Synthesizes music in code using a BPM gri",
      "readme": [
        "Before delivery, qa.py measures stability, efficiency, motion, smoothness, and cues for text-box framing. An agent that did not make the film then reviews the finished output. Finally, deliver.py hand",
        "npx skills add alchaincyf/huashu-art-motion",
        "├── SKILL.md Classify the task, then read the relevant documents"
      ],
      "versions": [
        {
          "v": "2026-12-11",
          "d": "索引自最近一次提交",
          "t": "7 天前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 5331,
      "rank": 124
    },
    {
      "id": "apple-design",
      "name": "apple-design",
      "domain": "doc",
      "desc": "An AI design reviewer grounded in Apple's Human Interface Guidelines, packaged as an agent skill.",
      "license": "MIT",
      "version": "2026-12-15",
      "author": "dickwu",
      "repo": "dickwu/apple-design-skill",
      "repoUrl": "https://github.com/dickwu/apple-design-skill",
      "stars": 8858,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Design reviews\n\nFollow `.design-rules/SKILL.md`, which names every guideline file, and load the relevant\n`.design-rules/references/hig/*.md` files before giving design feedback.\n\nnpx skills add dickwu/apple-design-skill\n\nnpx skills add dickwu/apple-design-skill -a claude-code   # install for one agent only\nnpx skills add dickwu/apple-design-skill -g               # user-wide instead of this project\nnpx skills add dickwu/apple-design-skill --list           # show what would be installed\nnpx skills update apple-design                            # pull the latest version later\n\n# Codex\ncodex plugin marketplace add dickwu/apple-design-skill\ncodex plugin add apple-design@apple-design-skill\n\n# Claude Code\nclaude plugin marketplace add dickwu/apple-design-skill\nclaude plugin install apple-design@apple-design-skill\n\ngit clone https://github.com/dickwu/apple-design-skill.git ~/.claude/skills/apple-design\n\ngit submodule add https://github.com/dickwu/apple-design-skill.git .design-rules\n\n## Design reviews\n\nFollow `.design-rules/SKILL.md`, which names every guideline file, and load the relevant\n`.design-rules/references/hig/*.md` files before giving design feedback.\n\ngit clone https://githu",
      "readme": [
        "Follow .design-rules/SKILL.md, which names every guideline file, and load the relevant",
        ".design-rules/references/hig/.md files before giving design feedback.",
        "npx skills add dickwu/apple-design-skill"
      ],
      "versions": [
        {
          "v": "2026-12-15",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 5314,
      "rank": 125
    },
    {
      "id": "google-maps-scraper",
      "name": "google-maps-scraper",
      "domain": "data",
      "desc": "Modes & data",
      "license": "MIT",
      "version": "2026-12-04",
      "author": "gosom",
      "repo": "gosom/google-maps-scraper",
      "repoUrl": "https://github.com/gosom/google-maps-scraper",
      "stars": 8841,
      "updatedDays": 14,
      "updated": "14 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Community\n\n[![Discord](https://img.shields.io/badge/Discord-Join%20Our%20Server-7289DA?logo=discord&logoColor=white&style=for-the-badge)](https://discord.gg/fpaAVhNCCu)\n\nGet setup help, share your results, and discuss ideas with other users.\n\nFind up to 10 cafés within 2 km of central Athens, Greece. Show me three with their addresses and ratings, and give me the full CSV.\n\nmkdir -p gmaps-output\nprintf '%s\\n' 'cafes in Athens, Greece' > gmaps-queries.txt\n\ndocker run --rm \\\n  -v gmaps-playwright-cache:/opt \\\n  -v \"$PWD/gmaps-queries.txt:/queries.txt:ro\" \\\n  -v \"$PWD/gmaps-output:/out\" \\\n  gosom/google-maps-scraper \\\n  -input /queries.txt \\\n  -results /out/results.csv \\\n  -depth 1 \\\n  -exit-on-inactivity 3m\n\nmkdir -p gmapsdata\n\ndocker run --rm \\\n  -v gmaps-playwright-cache:/opt \\\n  -v \"$PWD/gmapsdata:/gmapsdata\" \\\n  -p 8080:8080 \\\n  gosom/google-maps-scraper \\\n  -data-folder /gmapsdata\n\nSet up Google Maps Scraper for this client. Use the current checkout if available,\nor clone https://github.com/gosom/google-maps-scraper.\nFollow the manual setup steps in the README and install the skill from the same checkout.\nVerify the connection. If I need a new session, tell me how to open it.",
      "readme": [
        "Get setup help, share your results, and discuss ideas with other users.",
        "Find up to 10 cafés within 2 km of central Athens, Greece. Show me three with their addresses and ratings, and give me the full CSV.",
        "mkdir -p gmaps-output"
      ],
      "versions": [
        {
          "v": "2026-12-04",
          "d": "索引自最近一次提交",
          "t": "14 天前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 5304,
      "rank": 126
    },
    {
      "id": "superpowers-zh",
      "name": "superpowers-zh",
      "domain": "doc",
      "desc": "Chinese community edition of — 21 skills across 26 AI coding tools, including full translations and China-specific development skills.",
      "license": "MIT",
      "version": "2026-12-08",
      "author": "jnMetaCode",
      "repo": "jnMetaCode/superpowers-zh",
      "repoUrl": "https://github.com/jnMetaCode/superpowers-zh",
      "stars": 8751,
      "updatedDays": 10,
      "updated": "10 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## ❤️ 赞助商 &nbsp;<sub>🙏 想出现在这里？联系 **jnMetaCode@qq.com** 赞助</sub>\n\n<p align=\"center\">\n  <a href=\"https://apinebula.ai/1Axi9F\">\n    <img src=\"assets/sponsors/apinebula.png\" alt=\"APINEBULA —— 企业级 AI 聚合平台，一个接口接入 Claude、GPT、Gemini 等全球顶尖模型，价格低至 1 折\" width=\"100%\">\n  </a>\n</p>\n\n感谢 [APINEBULA](https://apinebula.ai/1Axi9F) 大屏赞助本项目！APINEBULA 是银河录像局旗下的企业级 AI 聚合平台，背靠大平台资源，面向开发者、团队与企业用户提供稳定、高性价比的大模型 API 接入服务。平台聚合 Claude、GPT、Gemini 等主流满血模型，一个接口接入全球顶尖 AI 大模型，各大模型价格低至 1 折起，支持企业级高并发、正式合同、对公打款与开票服务，适合 AI 编程、Agent 开发、业务系统集成等多种场景！\n\n🎁 **通过[此链接](https://apinebula.ai/1Axi9F)注册并在充值时填写 `agent` 优惠码可享 9 折优惠！**\n\n<hr>\n\n<table>\n<tr>\n<td width=\"25%\">\n  <a href=\"https://modelgo.ai/?utm_source=superpowers-zh&amp;utm_medium=sponsorship&amp;utm_content=readme&amp;campaign_id=superpowers-zh&amp;ad_group_id=readme\">\n    <picture>\n      <source media=\"(prefers-color-scheme: dark)\" srcset=\"assets/sponsors/modelgo-white.svg\">\n      <img src=\"assets/sponsors/modelgo-black.svg\" alt=\"ModelGo\" width=\"100%\">\n    </picture>\n  </a>\n</td>\n<td width=\"75%\" valign=\"middle\">\n\n[ModelGo](https://modelgo.ai/?utm_source=superpowers-zh&utm_medium=sponsorship&utm_content=readme&campaign_id=superpowers-zh&ad_group_id=readme) 是稳定的企业级 AI 大模型 A",
      "readme": [
        "感谢 大屏赞助本项目！APINEBULA 是银河录像局旗下的企业级 AI 聚合平台，背靠大平台资源，面向开发者、团队与企业用户提供稳定、高性价比的大模型 API 接入服务。平台聚合 Claude、GPT、Gemini 等主流满血模型，一个接口接入全球顶尖 AI 大模型，各大模型价格低至 1 折起，支持企业级高并发、正式合同、对公打款与开票服务，适合 AI 编程、Agent 开发、业务系统集成等多种",
        "🎁 通过注册并在充值时填写 agent 优惠码可享 9 折优惠！",
        "是稳定的企业级 AI 大模型 API 平台，一个 API Key 即可调用 Claude、GPT、Gemini、DeepSeek 等最新主流模型，兼容 OpenAI 与 Anthropic 协议。调用费用逐笔可查，提供可视化看板，支持预算与消费上限管理。"
      ],
      "versions": [
        {
          "v": "2026-12-08",
          "d": "索引自最近一次提交",
          "t": "10 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 5250,
      "rank": 127
    },
    {
      "id": "geo-sleuth",
      "name": "geo-sleuth",
      "domain": "data",
      "desc": "An agent skill that finds where a photo was taken — and shows its work.",
      "license": "MIT",
      "version": "2026-12-02",
      "author": "Oldcircle",
      "repo": "Oldcircle/geo-sleuth",
      "repoUrl": "https://github.com/Oldcircle/geo-sleuth",
      "stars": 8733,
      "updatedDays": 16,
      "updated": "16 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add Oldcircle/geo-sleuth -g -a claude-code -a codex -a cursor -a gemini-cli -a opencode -a github-copilot -y\n\n/plugin marketplace add Oldcircle/geo-sleuth\n/plugin install geo-sleuth@geo-sleuth\n\nnpx skills add Oldcircle/geo-sleuth --skill geo-sleuth --agent universal --yes\n\ngit clone https://github.com/Oldcircle/geo-sleuth\nmkdir -p ~/.agents/skills ~/.claude/skills\ncp -r geo-sleuth/skills/geo-sleuth ~/.agents/skills/\nln -s ~/.agents/skills/geo-sleuth ~/.claude/skills/geo-sleuth     # Claude Code\n\nflowchart LR\n  A[\"photo\"] --> B[\"intake.py<br/>EXIF · OCR · reverse image search\"]\n  B --> C[\"board.py<br/>candidate board: clues, likelihood ratios, ranking, next step\"]\n  C --> D{\"which branch?\"}\n  D --> E[\"sun.py · terrain.py · osm.py · pose.py<br/>shadows, skylines, OSM corridors, camera pose\"]\n  D --> F[\"sat_scan.py · match.py · gsv.py · baidu_pano.py<br/>CLIP-ranked satellite tiles, DINOv2+SIFT street view\"]\n  E --> G[\"board.py check · report\"]\n  F --> G\n  G --> H[\"evidence.py<br/>coordinates ± radius · evidence image · graded confidence\"]\n\nuv run --find-links https://download.pytorch.org/whl/cu126/torch/ skills/geo-sleuth/scripts/match.py rank --query photo.jpg --images c",
      "readme": [
        "npx skills add Oldcircle/geo-sleuth -g -a claude-code -a codex -a cursor -a gemini-cli -a opencode -a github-copilot -y",
        "/plugin marketplace add Oldcircle/geo-sleuth",
        "/plugin install geo-sleuth@geo-sleuth"
      ],
      "versions": [
        {
          "v": "2026-12-02",
          "d": "索引自最近一次提交",
          "t": "16 天前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 5239,
      "rank": 128
    },
    {
      "id": "blender",
      "name": "blender",
      "domain": "doc",
      "desc": "95 Specialized Skills for Blender Artists.",
      "license": "MIT",
      "version": "2026-12-10",
      "author": "arjun988",
      "repo": "arjun988/blender-skills",
      "repoUrl": "https://github.com/arjun988/blender-skills",
      "stars": 8588,
      "updatedDays": 8,
      "updated": "8 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Quick Start\n\n> **Marketplace listing is currently under review by Anthropic.**\n> Install directly from GitHub in the meantime.\n\nWorks with **Cursor**, **Claude Code**, **Kiro**, and **Codex** — same skill pack, Blender MCP execution.\n\n**Claude Code**\n```bash\ngit clone https://github.com/arjun988/blender-skills.git\ncp -r blender-skills/.claude/skills /path/to/your/project/.claude/skills/\n```\n\n**Cursor (Windows)**\n```powershell\ngit clone https://github.com/arjun988/blender-skills.git\nCopy-Item -Recurse -Force \"blender-skills\\.claude\\skills\\*\" \".cursor\\skills\\\"\n```\n\n**Kiro**\n```bash\n# Copy skill folders into your Kiro skills directory, then restart Kiro\ncp -r blender-skills/.claude/skills/* /path/to/kiro/skills/\n```\n\n**Codex**\n```bash\n# Mount or copy skills into your Codex skills path\ncp -r blender-skills/.claude/skills/* /path/to/codex/skills/\n# or: ln -s /path/to/blender-skills/.claude/skills /path/to/codex/skills/blender-skills\n```\n\nFor all installation methods and first steps, see the **[Quick Start Guide](https://blender-skills.vercel.app/getting-started/)**.\n\n**Full documentation:** [blender-skills.vercel.app](https://blender-skills.vercel.app/)\n\ngit clone https://github.com/",
      "readme": [
        "Works with Cursor, Claude Code, Kiro, and Codex — same skill pack, Blender MCP execution.",
        "Cursor (Windows)",
        "For all installation methods and first steps, see the ."
      ],
      "versions": [
        {
          "v": "2026-12-10",
          "d": "索引自最近一次提交",
          "t": "8 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 5152,
      "rank": 129
    },
    {
      "id": "product-manager",
      "name": "Product-Manager",
      "domain": "code",
      "desc": "Ready-made PM skills for your AI assistant. A skill is a short instruction file that teaches an AI how to do one PM job the way a pro would,",
      "license": "UNKNOWN",
      "version": "2026-12-11",
      "author": "deanpeters",
      "repo": "deanpeters/Product-Manager-Skills",
      "repoUrl": "https://github.com/deanpeters/Product-Manager-Skills",
      "stars": 8417,
      "updatedDays": 8,
      "updated": "8 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "[![GitHub stars](https://img.shields.io/github/stars/deanpeters/Product-Manager-Skills?style=flat-square)](https://github.com/deanpeters/Product-Manager-Skills/stargazers) [![GitHub forks](https://img.shields.io/github/forks/deanpeters/Product-Manager-Skills?style=flat-square)](https://github.com/deanpeters/Product-Manager-Skills/forks) [![GitHub watchers](https://img.shields.io/github/watchers/deanpeters/Product-Manager-Skills?style=flat-square)](https://github.com/deanpeters/Product-Manager-Skills/watchers) [![Contributors](https://img.shields.io/github/contributors/deanpeters/Product-Manager-Skills?style=flat-square)](https://github.com/deanpeters/Product-Manager-Skills/graphs/contributors) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)\n\n[![Version](https://img.shields.io/badge/version-v0.87-blue?style=flat-square)](https://github.com/deanpeters/Product-Manager-Skills/releases/latest) ![Skills](https://img.shields.io/badge/skills-97-informational?style=flat-square) [![Last commit](https://img.shields.io/github/last-commit/deanpeters/Product-Manager-Skills?style=flat-square)](https://github.com/deanpeters/Product-Manager-",
      "readme": [
        "](https://github.com/deanpeters/Product-Manager-Skills/stargazers) ](https://github.com/deanpeters/Product-Manager-Skills/forks) ](https://github.com/deanpeters/Product-Manager-Skills/watchers) ](http",
        "](https://github.com/deanpeters/Product-Manager-Skills/releases/latest) ](https://github.com/deanpeters/Product-Manager-Skills/commits/main) ](https://code.claude.com/docs/en/plugin-marketplaces)",
        "97 battle-tested PM frameworks, ready for Claude, Codex, ChatGPT, and any agent that can read structured knowledge."
      ],
      "versions": [
        {
          "v": "2026-12-11",
          "d": "索引自最近一次提交",
          "t": "8 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 5050,
      "rank": 130
    },
    {
      "id": "pstack",
      "name": "pstack",
      "domain": "code",
      "desc": "pstack — standalone mirror",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "backnotprop",
      "repo": "backnotprop/pstack",
      "repoUrl": "https://github.com/backnotprop/pstack",
      "stars": 8350,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 1
      },
      "skillmd": "\nagy plugin install https://github.com/backnotprop/pstack\n\n/plugin marketplace add cursor/plugins\n/plugin install pstack@cursor-plugins\n\n/poteto-mode this pr has a subtle bug where the scroll drifts every 750ms even when idle. repro\nfirst, then fix and verify.\n\n/poteto-mode i'm going to bed. land the stack even if ci flakes. i want everything merged by\nmorning.\n\n/how do we cancel runs? do we have an n+1 when we look up every run to cancel?\n\nbug fix:           /poteto-mode this pr has a subtle bug where the scroll drifts every 750ms even\n                   when idle. repro first, then fix and verify.\nperf:              /poteto-mode a big list takes a second or two to load even though we virtualize.\n                   run a cpu trace and tell me why.\nfeature:           /poteto-mode build a small feature behind a feature flag. verify it really works.\nprototype:         /poteto-mode build two prototypes of the markdown renderer so we can compare.\n                   spawn an agent for each.\nmulti-phase:       /poteto-mode open source these skills as a plugin. nothing internal leaks, work\n                   in a temp dir, show me the dependency graph first.\novernight run:     /poteto-mod",
      "readme": [
        "agy plugin install https://github.com/backnotprop/pstack",
        "/plugin marketplace add cursor/plugins",
        "/plugin install pstack@cursor-plugins"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 5010,
      "rank": 131
    },
    {
      "id": "100x-engineer",
      "name": "100x-engineer",
      "domain": "design",
      "desc": "100x helps your coding agent finish the job",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "DeadInternetStudios",
      "repo": "DeadInternetStudios/100x-engineer-skill",
      "repoUrl": "https://github.com/DeadInternetStudios/100x-engineer-skill",
      "stars": 7937,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/100x Let me compare any stock with the S&P 500 in my stock market research app\n\nCompare with the S&P 500: ready to ship.\nThe split math matches a hand count and both lines start on the same day. Dividends are not counted yet.\n\nThe moment: Type a ticker and both lines start at 0% on the same day, so the gap is the whole story\nRun: npm run dev\nOpen: http://localhost:5173/compare\nTry first:\n1) Type a ticker you hold and read the gap to the index\n2) Pick a stock that split two for one and check the split day shows no drop\n3) Pick a stock listed this year and see where both lines start\n\nMust not break: numbers passed (Percent change across a two-for-one split matches a hand count on 40 split cases, 0 failing)\nReview (claude-opus-5-5): 9 flagged, 7 fixed, 1 rejected, 1 deferred\nJudge rounds: 5 of 5 done, and the last word was ready to ship\nLooked at: the code and how it behaves, the UI and UX and whether it is ready to ship\nScreen sizes: 0 broken, 2 weak, 15 sizes and 148 elements checked\nAsks: 9 of 9 closed\n\nReport: file:///Users/you/projects/research-app/.100x/REPORT.html\nNext likely asks: Count dividends in the comparison; Show the gap for several stocks in one table\n\nnode skills/10",
      "readme": [
        "/100x Let me compare any stock with the S&P 500 in my stock market research app",
        "Compare with the S&P 500: ready to ship.",
        "The split math matches a hand count and both lines start on the same day. Dividends are not counted yet."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 4762,
      "rank": 132
    },
    {
      "id": "darwin",
      "name": "darwin",
      "domain": "code",
      "desc": "像训练模型一样进化你的 Agent Skills。",
      "license": "MIT",
      "version": "2026-12-11",
      "author": "alchaincyf",
      "repo": "alchaincyf/darwin-skill",
      "repoUrl": "https://github.com/alchaincyf/darwin-skill",
      "stars": 7382,
      "updatedDays": 7,
      "updated": "7 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "> [!NOTE]\n> **🤝 微软研究院把达尔文列进了 SkillOpt 的集成名单。**\n> 2026-06-03，微软在 [SkillOpt 仓库](https://github.com/microsoft/SkillOpt) 的更新里写道：\n> *「gbrain, gbrain-evals, and **darwin-skill** have all integrated SkillOpt.」*\n\npython3 scripts/darwin.py check ~/.claude/skills   # 换成你的 skills 目录\n",
      "readme": [
        "python3 scripts/darwin.py check ~/.claude/skills 换成你的 skills 目录"
      ],
      "versions": [
        {
          "v": "2026-12-11",
          "d": "索引自最近一次提交",
          "t": "7 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 4429,
      "rank": 133
    },
    {
      "id": "answer-me-with-html",
      "name": "answer-me-with-html",
      "domain": "test",
      "desc": "An agent skill. Ask a hard question, get a page you can actually read instead of a wall of text.The model writes about 1/8 of the tokens it",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "QingYunA",
      "repo": "QingYunA/answer-me-with-html",
      "repoUrl": "https://github.com/QingYunA/answer-me-with-html",
      "stars": 7032,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "title: TCP three-way handshake\n> Explain the TCP three-way handshake\n> Map out how the modules in this repo fit together\n> Redis or Memcached for our cache?\n\n/plugin marketplace add QingYunA/answer-me-with-html\n/plugin install answer-me-with-html@answer-me-with-html\n\ndsh plugin --profile web add github:QingYunA/answer-me-with-html\n\nnpx skills add QingYunA/answer-me-with-html\n\ngit clone --depth 1 https://github.com/QingYunA/answer-me-with-html.git /tmp/answer-me-with-html\ncp -R /tmp/answer-me-with-html/skills/answer-me-with-html ~/.claude/skills/answer-me-with-html\n\n> The client sends a SYN to ask for a connection.\n> The [Server] answers with a SYN-ACK.\n\n---\ntitle: TCP three-way handshake\n---\n## A Three-way handshake {span=2}\n\ngit clone https://github.com/QingYunA/answer-me-with-html.git && cd answer-me-with-html\nnpm install\nnpm test          # run the tests\nAM_E2E=1 npm test # also run end-to-end video tests (system TTS, Chrome, ffmpeg)\nnpm run smoke:install # install for real with npx skills and validate the plugin manifests (needs network)\nnpm run build     # after changing src/, rebuild skills/answer-me-with-html/scripts/am.mjs\nnpm run snapshot  # compare rendered HTML with orig",
      "readme": [
        "Once installed, ask questions the way you always do:",
        "The agent writes a short Markdown draft and hands it to the CLI that ships with the skill. About 50 ms later you have a page:",
        "https://github.com/user-attachments/assets/d3063a28-5dfd-4c44-a562-be901c49b249"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 4219,
      "rank": 134
    },
    {
      "id": "founder",
      "name": "founder",
      "domain": "code",
      "desc": "Eleven Claude skills that test a business before you launch it. Free, MIT, no",
      "license": "MIT",
      "version": "2026-10-07",
      "author": "Jakeschincariol",
      "repo": "Jakeschincariol/founder-skill",
      "repoUrl": "https://github.com/Jakeschincariol/founder-skill",
      "stars": 6822,
      "updatedDays": 73,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nhttps://github.com/Jakeschincariol/founder-skill\n\ninstall skill\n\n/plugin marketplace add Jakeschincariol/founder-skill\n/plugin install founder-skill@founder-skill\n\ngit clone https://github.com/Jakeschincariol/founder-skill.git\ncp -r founder-skill/skills/founder-* ~/.claude/skills/\n\nboard -> competitors -> consumer -> pricing -> offer -> cfo -> marketing -> brand -> ops -> launch -> plan\n\npython3 skills/founder-cfo/unit_economics.py founder/numbers.json --out founder/cfo.md   # margins, break-even, year 1\npython3 skills/founder-consumer/panel.py init --customer founder/customer.json --pitch founder/pitch.md\npython3 skills/founder-pricing/van_westendorp.py founder/panel/answers --price 6.50       # the acceptable price range\npython3 skills/founder-plan/compile.py --dir founder                                     # the plan and its verdict\n\npython3 -m unittest discover -s tests -v\n\nskills/founder-board/        SKILL.md, lenses.md\nskills/founder-competitors/  SKILL.md\nskills/founder-consumer/     SKILL.md, panel.py, customer.example.json, pitch.example.md\nskills/founder-pricing/      SKILL.md, van_westendorp.py\nskills/founder-offer/        SKILL.md\nskills/founder-cfo/          SKILL.m",
      "readme": [
        "Eleven Claude skills that test a business before you launch it. Free, MIT, no",
        "signup, no API key, nothing to connect.",
        "skills/founder-board skills/founder-marketing skills/founder-cfo"
      ],
      "versions": [
        {
          "v": "2026-10-07",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 4093,
      "rank": 135
    },
    {
      "id": "linkedin",
      "name": "linkedin",
      "domain": "code",
      "desc": "Claude skills for LinkedIn. 12 Claude Code and Codex skills that write LinkedIn posts, comments, and replies in your voice. They draft conte",
      "license": "MIT",
      "version": "2026-12-15",
      "author": "sergebulaev",
      "repo": "sergebulaev/linkedin-skills",
      "repoUrl": "https://github.com/sergebulaev/linkedin-skills",
      "stars": 6681,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ncodex plugin marketplace add sergebulaev/linkedin-skills\ncodex plugin add linkedin-skills@linkedin-skills\n\ngit clone https://github.com/sergebulaev/linkedin-skills.git\ncd linkedin-skills\ncodex plugin marketplace add .\ncodex plugin add linkedin-skills@linkedin-skills\n\n   git clone https://github.com/sergebulaev/linkedin-skills.git\n   \n   You have LinkedIn marketing skills in ./linkedin-skills/.\n   For any LinkedIn task, read the relevant skills/*/SKILL.md first.\n   Use lib/url_parser.py for URL parsing,\n       lib/apify_client.py for reading posts / comments / engagers,\n       lib/publora_client.py for publishing actions.\n   \n/plugin marketplace add sergebulaev/linkedin-skills\n/plugin install linkedin-skills@linkedin-skills\n\ngit clone https://github.com/sergebulaev/linkedin-skills.git\ncd linkedin-skills\n\nfor /d %s in (skills\\*) do mklink /J .claude\\skills\\%~nxs ..\\..\\%s\n\ngit clone https://github.com/sergebulaev/linkedin-skills.git ~/.hermes/skills/linkedin-skills\n",
      "readme": [
        "codex plugin marketplace add sergebulaev/linkedin-skills",
        "codex plugin add linkedin-skills@linkedin-skills",
        "git clone https://github.com/sergebulaev/linkedin-skills.git"
      ],
      "versions": [
        {
          "v": "2026-12-15",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 4008,
      "rank": 136
    },
    {
      "id": "awesome-aitools",
      "name": "Awesome-AITools",
      "domain": "code",
      "desc": "Weekly new entries: click Watch → Custom → Releases, or subscribe via RSS",
      "license": "CC-BY-4.0",
      "version": "2026-12-19",
      "author": "ikaijua",
      "repo": "ikaijua/Awesome-AITools",
      "repoUrl": "https://github.com/ikaijua/Awesome-AITools",
      "stars": 6451,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 3870,
      "rank": 137
    },
    {
      "id": "appllama",
      "name": "appllama",
      "domain": "code",
      "desc": "A builder, not just a researcher.",
      "license": "MIT",
      "version": "2026-11-21",
      "author": "Appllama",
      "repo": "Appllama/appllama-skills",
      "repoUrl": "https://github.com/Appllama/appllama-skills",
      "stars": 6233,
      "updatedDays": 28,
      "updated": "28 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "[Appllama](https://appllama.io) is the design library of top-grossing mobile\napps — their real screens, flows, and UI patterns, with revenue and download\ncontext. These skills turn that library into an agent's working method:\nstudy every screen of the apps that already win, extract the category's\ndesign language, then build screens that hold up next to them.\n\n## The skills\n\n| Skill | What it does |\n|---|---|\n| [`appllama-usage`](skills/appllama-usage/SKILL.md) | The research engine: how to use the [Appllama MCP](https://appllama.io/mcp) like a design director — the full tool map, and the playbooks for building an app from scratch, improving an existing screen, and flow & element research. |\n| [`appllama-app-design-skill`](skills/appllama-app-design-skill/SKILL.md) | The build bar: native-feeling Expo / React Native screens — Apple HIG fidelity, semantic colors, native controls, anti-slop discipline, navigation that behaves (push vs replace, sheets and overlays, the one-way doors where back must not exist), a strict motion bar (should it animate at all, springs that carry the finger's velocity, nothing on the JS thread), generated image assets, and a full-motion simulator loop (whol",
      "readme": [
        "is the design library of top-grossing mobile",
        "apps — their real screens, flows, and UI patterns, with revenue and download",
        "context. These skills turn that library into an agent's working method:"
      ],
      "versions": [
        {
          "v": "2026-11-21",
          "d": "索引自最近一次提交",
          "t": "28 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 3739,
      "rank": 138
    },
    {
      "id": "drama",
      "name": "drama",
      "domain": "design",
      "desc": "面向编剧、漫剧工作室和编导的 AI 短剧创作工作流：十二个技能，从一个点子或一部原著做到分集剧本、分镜、图片/视频提示词和成片。",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "zenstory-ai",
      "repo": "zenstory-ai/drama-skills",
      "repoUrl": "https://github.com/zenstory-ai/drama-skills",
      "stars": 5992,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "[OS] 其他军团的人：火箭军？四个号，加起来四个粉吧。\n\n笔记本的扬声器里一片哄笑。桌后，周薄森对着屏幕坐得笔直，脸绷着。桌前，江晨双手撑着桌沿，猛地回神。\n\nnpx skills add zenstory-ai/drama-skills -y -g\n\n安装这些技能 https://github.com/zenstory-ai/drama-skills\n\ngit clone https://github.com/zenstory-ai/drama-skills.git && cd drama-skills\n\n# Claude Code\nmkdir -p \"$HOME/.claude/skills\"\nfor skill in skills/*; do\n  ln -s \"$PWD/$skill\" \"$HOME/.claude/skills/$(basename \"$skill\")\"\ndone\n\n# Codex\nmkdir -p \"${CODEX_HOME:-$HOME/.codex}/skills\"\nfor skill in skills/*; do\n  ln -s \"$PWD/$skill\" \"${CODEX_HOME:-$HOME/.codex}/skills/$(basename \"$skill\")\"\ndone\n\n# Antigravity（CLI / IDE / App，全局安装）\nmkdir -p \"$HOME/.gemini/config/skills\"\nfor skill in skills/*; do\n  ln -s \"$PWD/$skill\" \"$HOME/.gemini/config/skills/$(basename \"$skill\")\"\ndone\n\n# 0. 有原著时（可选）：先抽样快评，再决定要不要整本拆\n用 $short-drama-novel-analyze 快评 输入/这本小说.txt，先告诉我值不值得拆\n\n# 有对标剧或参考视频时（可选）：拆解节奏差距，或把成片视频反推成剧本与制作文档\n用 $short-drama-breakdown 拆解 输入/对标/ 里的标杆剧并对照本项目节奏差距（也可直接把视频反推成标准《剧本.md》）\n\n# 已有多集完整剧本时（可选）：先识别分集边界，逐集读取并续做分集大纲\n用 $short-drama-develop 从 输入/剧本完整版.txt 生成分集大纲；先识别分集方式，不要整稿塞进上下文\n\n# 1. 新建项目\n用 $short-drama 初始化一个都市打脸题材的短剧项目，竖屏 9:16\n\n# 2. 写第一集\n用 $short-drama-write 写第 1 集：外卖员在高档餐厅被经理羞辱，亮出集团董事身份\n\n# 3. 整理视觉设定，写提示词与分镜（可在同一条请求内连续完成）\n用 $sho",
      "readme": [
        "笔记本的扬声器里一片哄笑。桌后，周薄森对着屏幕坐得笔直，脸绷着。桌前，江晨双手撑着桌沿，猛地回神。",
        "npx skills add zenstory-ai/drama-skills -y -g",
        "安装这些技能 https://github.com/zenstory-ai/drama-skills"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 3595,
      "rank": 139
    },
    {
      "id": "pstack-claude",
      "name": "pstack-claude",
      "domain": "code",
      "desc": "Lauren Tan's is an opinionated Cursor skill stack that improves agent outcomes. This is a port for Claude Code, Codex, Pi, GitHub Copilot, M",
      "license": "MIT",
      "version": "2026-12-17",
      "author": "michael-denyer",
      "repo": "michael-denyer/pstack-claude",
      "repoUrl": "https://github.com/michael-denyer/pstack-claude",
      "stars": 5731,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nbrew install michael-denyer/tap/open-pstack\n\n/plugin marketplace add michael-denyer/pstack-claude\n/plugin install pstack@pstack-claude\n\ncodex plugin marketplace add michael-denyer/pstack-claude\ncodex plugin add pstack@pstack-claude\n\npi install git:github.com/michael-denyer/pstack-claude\n\ncopilot plugin marketplace add michael-denyer/pstack-claude\ncopilot plugin install pstack@pstack-claude\n\ngit clone https://github.com/michael-denyer/pstack-claude\ncd pstack-claude\nmuse plugins install ./plugins/pstack\nmuse plugins approve pstack\n\nomp plugin marketplace add michael-denyer/pstack-claude\nomp plugin install --scope user pstack@pstack-claude\n\n/plugins install https://github.com/michael-denyer/pstack-claude\n/reload\n",
      "readme": [
        "brew install michael-denyer/tap/open-pstack",
        "/plugin marketplace add michael-denyer/pstack-claude",
        "/plugin install pstack@pstack-claude"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 3438,
      "rank": 140
    },
    {
      "id": "oil-ui",
      "name": "oil-ui",
      "domain": "design",
      "desc": "Full-lifecycle UI/UX design skill for AI coding agents—covering 0→1 interface design, on-demand 3-direction comparison, screenshot recreatio",
      "license": "MIT",
      "version": "2026-12-16",
      "author": "oil-oil",
      "repo": "oil-oil/oil-ui",
      "repoUrl": "https://github.com/oil-oil/oil-ui",
      "stars": 4729,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Core Workflows\n\nOil UI is not just a comparison generator—by default it recommends one clear visual direction and builds cleanly, switching workflows to match whatever UI task you hand it:\n\n| Workflow | What it does | Edition |\n| --- | --- | --- |\n| **0→1 interface design** | Recommends one clear visual direction by default and builds responsive websites, apps, dashboards, or components | **Open Source** *(multi-page rollout & workspace depth in Pro)* |\n| **On-demand 3-direction comparison** | Generates an offline side-by-side HTML comparison page from one brief so you pick before full build | **Open Source** |\n| **Screenshot & prototype recreation** | Rebuilds layouts faithfully from screenshots with mobile adaptation; supports interactive pacing & real-time 3D scenes | **Open Source** *(prototype-to-code mapping audit in Pro)* |\n| **Isolated real-browser visual review** | Read-only visual scoring on desktop/mobile screenshots without touching files *(gracefully skips browser steps when unavailable)* | **Open Source** *(multi-round 9/10 visual polish in Pro)* |\n| **Existing-project UI & flow makeover** | Diagnoses live screens and renovates UI, flows, or new features from share",
      "readme": [
        "Oil UI is not just a comparison generator—by default it recommends one clear visual direction and builds cleanly, switching workflows to match whatever UI task you hand it:",
        "npx skills add oil-oil/oil-ui --skill oil-ui",
        "Install oil-ui for me by running: npx skills add oil-oil/oil-ui --skill oil-ui"
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 2837,
      "rank": 141
    },
    {
      "id": "one-skill-to-rule-them-all",
      "name": "one-skill-to-rule-them-all",
      "domain": "code",
      "desc": "Why \"One Skill to Rule Them All\"? The slogan doesn't claim this is the best skill. It couldn't be: a meta-skill is useless without the skill",
      "license": "CC-BY-4.0",
      "version": "2026-12-18",
      "author": "rebelytics",
      "repo": "rebelytics/one-skill-to-rule-them-all",
      "repoUrl": "https://github.com/rebelytics/one-skill-to-rule-them-all",
      "stars": 4226,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 2535,
      "rank": 142
    },
    {
      "id": "awesome-design",
      "name": "awesome-design",
      "domain": "code",
      "desc": "Each skill now ships as a folder with:",
      "license": "MIT",
      "version": "2026-06-28",
      "author": "bergside",
      "repo": "bergside/awesome-design-skills",
      "repoUrl": "https://github.com/bergside/awesome-design-skills",
      "stars": 4107,
      "updatedDays": 173,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx typeui.sh pull glassmorphism -p cursor,claude\n\nnpx typeui.sh pull glassmorphism --dry-run\n\nskills/\n├── index.json          # Slug-keyed map for fast CLI lookups\n├── glassmorphism/\n│   ├── SKILL.md        # AI-agent instruction file\n│   └── DESIGN.md       # Human-readable design companion\n├── brutalism/\n│   ├── SKILL.md\n│   └── DESIGN.md\n├── minimal/\n│   ├── SKILL.md\n│   └── DESIGN.md\n└── ...\n\n{\n  \"glassmorphism\": {\n    \"slug\": \"glassmorphism\",\n    \"name\": \"Glassmorphism\",\n    \"skillPath\": \"skills/glassmorphism/SKILL.md\"\n  }\n}\n",
      "readme": [
        "npx typeui.sh pull glassmorphism -p cursor,claude",
        "npx typeui.sh pull glassmorphism --dry-run",
        "├── index.json Slug-keyed map for fast CLI lookups"
      ],
      "versions": [
        {
          "v": "2026-06-28",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 2464,
      "rank": 143
    },
    {
      "id": "continuous-claude-v3",
      "name": "Continuous-Claude-v3",
      "domain": "data",
      "desc": "Continuous Claude transforms Claude Code into a continuously learning system that maintains context across sessions, orchestrates specialize",
      "license": "MIT",
      "version": "2026-11-16",
      "author": "parcadei",
      "repo": "parcadei/Continuous-Claude-v3",
      "repoUrl": "https://github.com/parcadei/Continuous-Claude-v3",
      "stars": 3966,
      "updatedDays": 32,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Why Continuous Claude?\n\nClaude Code has a **compaction problem**: when context fills up, the system compacts your conversation, losing nuanced understanding and decisions made during the session.\n\n**Continuous Claude solves this with:**\n\n| Problem | Solution |\n|---------|----------|\n| Context loss on compaction | YAML handoffs - more token-efficient transfer |\n| Starting fresh each session | Memory system recalls + daemon auto-extracts learnings |\n| Reading entire files burns tokens | 5-layer code analysis + semantic index |\n| Complex tasks need coordination | Meta-skills orchestrate agent workflows |\n| Repeating workflows manually | 109 skills with natural language triggers |\n\n**The mantra: Compound, don't compact.** Extract learnings automatically, then start fresh with full context.\n\n### Why \"Continuous\"? Why \"Compounding\"?\n\nThe name is a pun. **Continuous** because Claude maintains state across sessions. **Compounding** because each session makes the system smarter—learnings accumulate like compound interest.\n\n> \"Fix the login bug in auth.py\"\n\n🎯 SKILL ACTIVATION CHECK\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n⚠️ CRITICAL SKILLS (REQUIRED):\n  → create_handoff\n\n📚 RECOMMENDED SK",
      "readme": [
        "Claude Code has a compaction problem: when context fills up, the system compacts your conversation, losing nuanced understanding and decisions made during the session.",
        "Continuous Claude solves this with:",
        "The mantra: Compound, don't compact. Extract learnings automatically, then start fresh with full context."
      ],
      "versions": [
        {
          "v": "2026-11-16",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 2379,
      "rank": 144
    },
    {
      "id": "ctf",
      "name": "ctf",
      "domain": "code",
      "desc": "for solving CTF challenges — web exploitation, binary pwn, crypto, reverse engineering, forensics, OSINT, and more. Works with any tool that",
      "license": "MIT",
      "version": "2026-12-17",
      "author": "ljagiello",
      "repo": "ljagiello/ctf-skills",
      "repoUrl": "https://github.com/ljagiello/ctf-skills",
      "stars": 3902,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nbash scripts/install_ctf_tools.sh python\nbash scripts/install_ctf_tools.sh pat\nbash scripts/install_ctf_tools.sh apt\nbash scripts/install_ctf_tools.sh brew\nbash scripts/install_ctf_tools.sh gems\nbash scripts/install_ctf_tools.sh go\nbash scripts/install_ctf_tools.sh manual\n\nbash scripts/install_ctf_tools.sh --dry-run all\n\nbash scripts/install_ctf_tools.sh --verify\n\n/solve-challenge <challenge description or URL>\n",
      "readme": [
        "bash scripts/install_ctf_tools.sh python",
        "bash scripts/install_ctf_tools.sh pat",
        "bash scripts/install_ctf_tools.sh apt"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 2341,
      "rank": 145
    },
    {
      "id": "vibe",
      "name": "Vibe",
      "domain": "data",
      "desc": "Latest stable release",
      "license": "Apache-2.0",
      "version": "2026-11-09",
      "author": "foryourhealth111-pixel",
      "repo": "foryourhealth111-pixel/Vibe-Skills",
      "repoUrl": "https://github.com/foryourhealth111-pixel/Vibe-Skills",
      "stars": 3883,
      "updatedDays": 40,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n%%{init: {\"flowchart\": {\"curve\": \"monotoneX\", \"nodeSpacing\": 18, \"rankSpacing\": 36}}}%%\nflowchart LR\n    subgraph DISC[\"Skill discovery\"]\n        direction TB\n        A[\"Configured Skill folders<br/>100+ Skills\"]\n        B[\"Shortlist candidates<br/>Read SKILL.md\"]\n        SEL[\"Skill selection<br/>7 Skills assigned\"]\n        A --> B\n        B --> SEL\n    end\n\n    subgraph EXEC[\"Execution · 5 work groups · 10 work units\"]\n        direction TB\n\n        subgraph G1[\"G1 · 01 Environment and data\"]\n            direction LR\n            u01[\"U01<br/>Environment setup\"]\n            u02[\"U02<br/>Data audit\"]\n            u01 --> u02\n        end\n\n        subgraph G2[\"G2 · 02 Modeling and reproduction\"]\n            direction LR\n            u03[\"U03<br/>Baseline experiment\"]\n        end\n\n        subgraph G3[\"G3 · 03 Statistics and scientific review\"]\n            direction LR\n            u04[\"U04<br/>Statistical analysis\"]\n            u05[\"U05<br/>Scientific review\"]\n            u04 --> u05\n        end\n\n        subgraph G4[\"G4 · 04 Figures and report\"]\n            direction LR\n            u06[\"U06<br/>Result figures\"]\n            u07[\"U07<br/>Report draft\"]\n            u08[\"U08<br/>Report review",
      "readme": [
        "%%{init: {\"flowchart\": {\"curve\": \"monotoneX\", \"nodeSpacing\": 18, \"rankSpacing\": 36}}}%%",
        "subgraph DISC[\"Skill discovery\"]",
        "A[\"Configured Skill folders100+ Skills\"]"
      ],
      "versions": [
        {
          "v": "2026-11-09",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 2329,
      "rank": 146
    },
    {
      "id": "md2wechat",
      "name": "md2wechat",
      "domain": "design",
      "desc": "面向 AI Agent 的微信公众号创作与发布 CLI",
      "license": "UNKNOWN",
      "version": "2026-12-04",
      "author": "geekjourneyx",
      "repo": "geekjourneyx/md2wechat-skill",
      "repoUrl": "https://github.com/geekjourneyx/md2wechat-skill",
      "stars": 3851,
      "updatedDays": 15,
      "updated": "15 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 这个项目解决什么问题\n\nmd2wechat 把公众号发布流程拆成一组可验证的 CLI 命令：\n\n| 场景 | md2wechat 提供 |\n|---|---|\n| Markdown 转微信 HTML | `convert`，支持预览、上传图片、创建草稿 |\n| 发布前检查 | `inspect --json` 输出标题、摘要、图片、cover、draft readiness |\n| 稳定排版 | API 模式成功时返回最终 HTML，覆盖 83 个主推高级排版场景条目和 59 个主推 `:::` 语法名 |\n| Agent 自动化 | `capabilities`、`doctor`、`themes`、`layout`、`providers` 等 discovery 命令 |\n| 内容生产 | `write`、`humanize`、`title suggest`、`generate_cover`、`generate_infographic` |\n| 定向产品写作（v3.7.0） | 组合目标搜索产品、文章平台、体裁与作者语气，也可准备分平台百科词条草稿；[使用说明](docs/WRITING.md) |\n| 多平台草稿 | 本地准备正文，宿主复用已登录浏览器，按内置步骤写入知乎、CSDN、头条、腾讯云开发者社区草稿 |\n| 多账号发布 | 命名公众号账号，本地只读发现，不输出 Secret |\n| 微信白名单 | 高级 API 服务可提供微信接口固定出口能力 |\n\nnpm install -g @geekjourneyx/md2wechat@3.9.0\nmd2wechat version --json\nmd2wechat config init --json\nmd2wechat config validate --json\n\nmd2wechat inspect article.md --json\nmd2wechat preview article.md --output preview.html\nmd2wechat convert article.md --output article.html\n\nmd2wechat inspect article.md --draft --cover cover.jpg --json\nmd2wechat convert article.md --draft --cover cover.jpg\n\nmd2wechat sync prepare article.md --output ./article-prepared --json\nmd2wechat skills read md2wechat references/sync/workflow.md --json\n\nmd2wechat capabilities --jso",
      "readme": [
        "md2wechat 把公众号发布流程拆成一组可验证的 CLI 命令：",
        "npm install -g @geekjourneyx/md2wechat@3.9.0",
        "md2wechat version --json"
      ],
      "versions": [
        {
          "v": "2026-12-04",
          "d": "索引自最近一次提交",
          "t": "15 天前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 2310,
      "rank": 147
    },
    {
      "id": "claude-code-quest",
      "name": "Claude-Code-Quest",
      "domain": "code",
      "desc": "Learn Claude Code by doing it, one small step at a time, with Pip cheering you on.",
      "license": "UNKNOWN",
      "version": "2026-12-16",
      "author": "wesammustafa",
      "repo": "wesammustafa/Claude-Code-Quest",
      "repoUrl": "https://github.com/wesammustafa/Claude-Code-Quest",
      "stars": 3787,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 2272,
      "rank": 148
    },
    {
      "id": "huashu-motion",
      "name": "huashu-motion",
      "domain": "design",
      "desc": "Your coding agent makes the motion graphics, writes the score, and you point at the frame to change it.",
      "license": "MIT",
      "version": "2026-12-10",
      "author": "alchaincyf",
      "repo": "alchaincyf/huashu-motion",
      "repoUrl": "https://github.com/alchaincyf/huashu-motion",
      "stars": 3781,
      "updatedDays": 8,
      "updated": "8 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## See it\n\nEvery animation in this README was made with huashu-motion. The clip above opens the 53-second film it made about itself. 👉 [Download the full film (MP4, with sound)](https://github.com/alchaincyf/huashu-motion/releases/tag/v0.2.0); the full Grok Bot, huashu-design, DeepSeek and Claude Duet films are on the same page (Grok Bot and Claude Duet are unofficial fan films).\n\n### Point at the frame\n\n<img src=\"docs/media/point-to-edit.gif\" alt=\"Press C in the editor, click the opening frame, write a note; the agent picks it up and the preview reloads at the same moment\" width=\"100%\" />\n\nPress **C**, click the frame, type the change. The comment carries the time, the scene, the object under your cursor and its line in the source. The agent looks at that frame and a close-up of the spot first, changes only that, and replies in one line; the preview reloads where you were. Every version is kept and ⌘Z undoes. Titles, numbers, colours and hold times show up as fields you can edit yourself.\n\n(The editor and terminal in this clip are rebuilt from the real interface; code details are illustrative. The comment is a real one.)\n\n### Score first, then the picture\n\n<img src=\"docs/media/sco",
      "readme": [
        "Every animation in this README was made with huashu-motion. The clip above opens the 53-second film it made about itself. 👉 ; the full Grok Bot, huashu-design, DeepSeek and Claude Duet films are on th",
        "Press C, click the frame, type the change. The comment carries the time, the scene, the object under your cursor and its line in the source. The agent looks at that frame and a close-up of the spot fi",
        "(The editor and terminal in this clip are rebuilt from the real interface; code details are illustrative. The comment is a real one.)"
      ],
      "versions": [
        {
          "v": "2026-12-10",
          "d": "索引自最近一次提交",
          "t": "8 天前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 2268,
      "rank": 149
    },
    {
      "id": "agent-rules-books",
      "name": "agent-rules-books",
      "domain": "code",
      "desc": "AI agents Rules / Skills fromProgramming Books v0.6",
      "license": "MIT",
      "version": "2026-09-10",
      "author": "ciembor",
      "repo": "ciembor/agent-rules-books",
      "repoUrl": "https://github.com/ciembor/agent-rules-books",
      "stars": 3526,
      "updatedDays": 99,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add ciembor/agent-rules-books --all\n\nnpx skills add ciembor/agent-rules-books --list\n\nnpx skills add ciembor/agent-rules-books --skill refactoring\n\n# OBEY A Philosophy of Software Design by John Ousterhout\n",
      "readme": [
        "npx skills add ciembor/agent-rules-books --all",
        "npx skills add ciembor/agent-rules-books --list",
        "npx skills add ciembor/agent-rules-books --skill refactoring"
      ],
      "versions": [
        {
          "v": "2026-09-10",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 2115,
      "rank": 150
    },
    {
      "id": "claude-osint",
      "name": "Claude-OSINT",
      "domain": "ops",
      "desc": "Built by — GenAI Security Research.",
      "license": "MIT",
      "version": "2026-10-20",
      "author": "elementalsouls",
      "repo": "elementalsouls/Claude-OSINT",
      "repoUrl": "https://github.com/elementalsouls/Claude-OSINT",
      "stars": 3309,
      "updatedDays": 59,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## What is this?\n\n`claude-osint` is a library of skills for the [Claude skills system](https://docs.claude.com/en/docs/claude-code/skills). Each skill is a structured `SKILL.md` file that primes Claude with expert-level methodology for one part of the offensive recon problem.\n\n**The core pair — the recon backbone:**\n\n- **`osint-methodology`** - *how to think.* Strategic + procedural. Asset-graph discipline, severity rubric, time budgeting, identity-fabric mapping, deliverable templates.\n- **`offensive-osint`** - *what to reach for.* Tactical arsenal. Probe paths, regexes, payloads, scoring rules, curl one-liners, tool URLs.\n\n**Six organization-grade depth skills — enterprise-scale attack-surface reasoning the core pair doesn't carry:**\n\n- **`org-attack-surface`** - legal entity → owned footprint (GLEIF org-tree, org-first RIR \"dark netblock\" recall, ASN hyperscaler-scope guard). Discover-only.\n- **`email-domain-security`** - composite spoofability verdict (envelope vs header-From; SPF `-all` alone ≠ spoof-proof) + SPF supply-chain analysis.\n- **`exposure-risk-quantification`** - FAIR 0–100 + A–F risk score, $-denominated loss model, board one-pager, ownership/proof honesty caps.\n- ",
      "readme": [
        "claude-osint is a library of skills for the . Each skill is a structured SKILL.md file that primes Claude with expert-level methodology for one part of the offensive recon problem.",
        "The core pair — the recon backbone:",
        "- osint-methodology - how to think. Strategic + procedural. Asset-graph discipline, severity rubric, time budgeting, identity-fabric mapping, deliverable templates."
      ],
      "versions": [
        {
          "v": "2026-10-20",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 1985,
      "rank": 151
    },
    {
      "id": "pro-workflow",
      "name": "pro-workflow",
      "domain": "test",
      "desc": "Pro Workflow gives Claude Code a searchable record of your coding decisions. Save a correction, find the reasoning behind it and hand the ne",
      "license": "UNKNOWN",
      "version": "2026-12-12",
      "author": "rohitg00",
      "repo": "rohitg00/pro-workflow",
      "repoUrl": "https://github.com/rohitg00/pro-workflow",
      "stars": 2994,
      "updatedDays": 6,
      "updated": "6 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nclaude plugin marketplace add rohitg00/pro-workflow\nclaude plugin install pro-workflow@pro-workflow\nclaude plugin list\n\nnpx skills add rohitg00/pro-workflow --skill session-handoff --agent codex\n\n[LEARN] Testing: Reuse the same idempotency key when retrying a payment after a timeout.\n\n# Retrying checkout\n\nReuse the same idempotency key when retrying a payment after a timeout.\nThe first request might have succeeded even if the response never arrived.\n\n/pro-workflow:wiki init checkout-notes --title \"Checkout decisions\" --flavor project\n/pro-workflow:wiki page checkout-notes wiki/decisions/retry.md --from-file retry.md\n/pro-workflow:wiki ask \"idempotency\" --wiki checkout-notes\n/pro-workflow:wiki view checkout-notes\n\ngit clone https://github.com/rohitg00/pro-workflow.git\ncd pro-workflow\nnpm ci\nnpm run build\nnpm run db:init\n\nnode skills/wiki-builder/scripts/wiki-cli.js init demo --title \"Checkout decisions\" --flavor project\nnode skills/wiki-builder/scripts/wiki-cli.js page demo wiki/decisions/retry.md --from-file retry.md\nnode skills/wiki-query/scripts/query.js search \"idempotency\" --wiki demo\n\nnode --test scripts/integration/*.test.js\nnpm exec --yes --package=skills@1.10.1 -- node scr",
      "readme": [
        "claude plugin marketplace add rohitg00/pro-workflow",
        "claude plugin install pro-workflow@pro-workflow",
        "claude plugin list"
      ],
      "versions": [
        {
          "v": "2026-12-12",
          "d": "索引自最近一次提交",
          "t": "6 天前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 1796,
      "rank": 152
    },
    {
      "id": "delegate",
      "name": "delegate",
      "domain": "data",
      "desc": "Create your fleet of lanes. One orchestrator, the right implementer for every job.",
      "license": "MIT",
      "version": "2026-12-09",
      "author": "amElnagdy",
      "repo": "amElnagdy/delegate-skills",
      "repoUrl": "https://github.com/amElnagdy/delegate-skills",
      "stars": 2896,
      "updatedDays": 9,
      "updated": "9 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add amElnagdy/delegate-skills\n\nUse $delegate-setup to discover my installed implementer CLIs and create a fleet for feature, tests, and UI work.\n\nUse $codex-delegate to have Codex implement the refactor in services/billing/, then review and commit it.\n\nflowchart LR\n  S[\"$delegate-setup<br/>discover → propose → approve\"] --> F[\"Example fleet\"]\n  O[\"Your orchestrator\"] --> F\n  F -->|\"feature\"| A[\"OpenCode\"]\n  F -->|\"tests\"| B[\"Codex\"]\n  F -->|\"ui\"| C[\"Cursor\"]\n  A --> R[\"Review the diff<br/>Run the gates\"]\n  B --> R\n  C --> R\n  R --> L[\"You land the commit\"]\n\nnpx skills add amElnagdy/delegate-skills --list\n\nnpx skills add amElnagdy/delegate-skills\nnpx skills add amElnagdy/delegate-skills --skill delegate-setup\nnpx skills add amElnagdy/delegate-skills --skill codex-delegate\n\nnpx skills add amElnagdy/delegate-skills --skill codex-delegate --agent claude-code\nnpx skills add amElnagdy/delegate-skills --global\n\nUse $claude-delegate to have a separate Claude Code session implement the parser fix, then review and commit it.\nUse $opencode-delegate with --lane feature to implement the billing workflow, then review and commit it.\nUse $codex-delegate to run this queue of migration t",
      "readme": [
        "npx skills add amElnagdy/delegate-skills",
        "Use $delegate-setup to discover my installed implementer CLIs and create a fleet for feature, tests, and UI work.",
        "Use $codex-delegate to have Codex implement the refactor in services/billing/, then review and commit it."
      ],
      "versions": [
        {
          "v": "2026-12-09",
          "d": "索引自最近一次提交",
          "t": "9 天前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 1737,
      "rank": 153
    },
    {
      "id": "deep-research",
      "name": "Deep-Research",
      "domain": "code",
      "desc": "A structured research workflow skill for Claude Code, OpenCode, and Codex, supporting two-phase research: outline generation (extensible) an",
      "license": "MIT",
      "version": "2026-08-23",
      "author": "Weizhena",
      "repo": "Weizhena/Deep-Research-skills",
      "repoUrl": "https://github.com/Weizhena/Deep-Research-skills",
      "stars": 2734,
      "updatedDays": 118,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/Weizhena/deep-research-skills.git\ncd deep-research-skills\n\n# English version\ncp -r skills/research-en/* ~/.claude/skills/\n\n# Chinese version\ncp -r skills/research-zh/* ~/.claude/skills/\n\n# Required: Install agent and modules\ncp agents/web-search-agent.md ~/.claude/agents/\ncp -r agents/web-search-modules ~/.claude/agents/\n\n# Required: Install Python dependency\npip install pyyaml\n\n# Skills (same as Claude Code)\ncp -r skills/research-en/* ~/.claude/skills/   # or research-zh for Chinese\n\n# Required: Enable web search for current shell\nexport OPENCODE_ENABLE_EXA=1\n\n# Optional: make it permanent\necho 'export OPENCODE_ENABLE_EXA=1' >> ~/.bashrc\nsource ~/.bashrc\n\n# Required: Install agent and modules\ncp agents/web-search-opencode.md ~/.config/opencode/agents/web-search.md\ncp -r agents/web-search-modules ~/.config/opencode/agents/\n\n# Required: Install Python dependency\npip install pyyaml\n\n# English version\nmkdir -p ~/.codex/skills ~/.codex/agents\ncp -r skills/research-codex-en/* ~/.codex/skills/\n\n# Chinese version\nmkdir -p ~/.codex/skills ~/.codex/agents\ncp -r skills/research-codex-zh/* ~/.codex/skills/\n\n# Required: Install web researcher agent and modules\ncp ",
      "readme": [
        "git clone https://github.com/Weizhena/deep-research-skills.git",
        "cd deep-research-skills",
        "cp -r skills/research-en/ ~/.claude/skills/"
      ],
      "versions": [
        {
          "v": "2026-08-23",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 1640,
      "rank": 154
    },
    {
      "id": "docmd",
      "name": "docmd",
      "domain": "doc",
      "desc": "Documentation for humans and AI agents.",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "docmd-io",
      "repo": "docmd-io/docmd",
      "repoUrl": "https://github.com/docmd-io/docmd",
      "stars": 2594,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpm install -g @docmd/core\n# or: pnpm add -g @docmd/core\n\ndocker run -p 3000:3000 ghcr.io/docmd-io/docmd:latest\n\n                      ┌─ Web   · Static HTML (0 KB JS), Offline PWA, SEO, RSS\ndocs/*.md ──▶ docmd ──┼─ Docs  · Layouts, 20 Containers, OpenAPI, Workspaces\n                      └─ AI    · Int8 Vector Search, llms.txt, OKF, MCP, RAG\n\n┌───────────┐  ┌──────────────────┐  ┌──────────────────────┐  ┌─────────────┐\n│ Your Docs │─▶│ @docmd/plugin-ai │─▶│ Ollama / Cloud Relay │─▶│ AI Provider │\n└───────────┘  └──────────────────┘  └──────────────────────┘  └─────────────┘\n\n# Auto-detect the platform in the current directory\nnpx @docmd/core migrate --auto\n\n# Or pass a platform flag explicitly (add --dry-run to preview changes)\nnpx @docmd/core migrate --<platform>\n\n{\n  \"title\": \"My Project\",\n  \"url\": \"https://docs.myproject.com\",\n  \"src\": \"./docs\",\n  \"out\": \"./dist\"\n}\n\nimport { build } from '@docmd/core';\n\nawait build('./docmd.config.json', { isDev: false });\n",
      "readme": [
        "npm install -g @docmd/core",
        "docker run -p 3000:3000 ghcr.io/docmd-io/docmd:latest",
        "┌─ Web · Static HTML (0 KB JS), Offline PWA, SEO, RSS"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 1556,
      "rank": 155
    },
    {
      "id": "huashu",
      "name": "huashu",
      "domain": "code",
      "desc": "动画由 huashu-design skill制作",
      "license": "MIT",
      "version": "2026-12-14",
      "author": "alchaincyf",
      "repo": "alchaincyf/huashu-skills",
      "repoUrl": "https://github.com/alchaincyf/huashu-skills",
      "stars": 2457,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/alchaincyf/huashu-design.git ~/.claude/skills/huashu-design\n\ngit clone https://github.com/alchaincyf/<仓库名>.git ~/.claude/skills/<仓库名>\n# 例：git clone https://github.com/alchaincyf/huashu-design.git ~/.claude/skills/huashu-design\n\nmkdir -p ~/.claude/skills\ngit clone --depth 1 https://github.com/alchaincyf/huashu-skills.git /tmp/huashu-skills\ncp -r /tmp/huashu-skills/huashu-slides ~/.claude/skills/\n",
      "readme": [
        "git clone https://github.com/alchaincyf/huashu-design.git ~/.claude/skills/huashu-design",
        "git clone https://github.com/alchaincyf/.git ~/.claude/skills/",
        "mkdir -p ~/.claude/skills"
      ],
      "versions": [
        {
          "v": "2026-12-14",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 1474,
      "rank": 156
    },
    {
      "id": "nihaisha-nishi-tcm",
      "name": "nihaisha-nishi-tcm",
      "domain": "code",
      "desc": "把倪海厦中医课程整理成可检索、可追溯、有安全边界的 Agent Skill。",
      "license": "UNKNOWN",
      "version": "2026-12-16",
      "author": "JuneYaooo",
      "repo": "JuneYaooo/nihaisha-nishi-tcm",
      "repoUrl": "https://github.com/JuneYaooo/nihaisha-nishi-tcm",
      "stars": 2339,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n帮我安装 nihaisha skill：\nhttps://github.com/JuneYaooo/nihaisha-nishi-tcm\n",
      "readme": [
        "帮我安装 nihaisha skill："
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 1403,
      "rank": 157
    },
    {
      "id": "kicad-happy",
      "name": "kicad-happy",
      "domain": "design",
      "desc": "AI-powered design review for KiCad. Analyzes schematics, PCB layouts, and Gerbers. Catches real bugs before you order boards.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "aklofas",
      "repo": "aklofas/kicad-happy",
      "repoUrl": "https://github.com/aklofas/kicad-happy",
      "stars": 2104,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nVBUS (USB-C / battery input, fused)\n├── AP63357 buck (500kHz switching) → 5V\n│   └── Feedback: R8/R9 ratio=0.155 → Vout=3.87V\n│       Power dissipation: ~0.15W (85% efficiency assumed)\n└── RT9080-3.3 LDO → 3.3V\n    └── Decoupling: 16 caps, 10.8µF total\n\nESD coverage: 19 connectors audited\n\n  USB-C:     ESD clamp on D+/D-  ✓ (partial — 13 signal pins per ground ⚠️)\n  Fuse F1:   2.5A motor input  ✓\n  Fuse F2:   0.75A signal input  ✓\n  ⚠️ 6-pin header:    no protection (exposed signals)\n  ⚠️ Motor outputs:   no protection (exposed to back-EMF)\n  ⚠️ Servo connectors: no protection (exposed signals)\n  ⚠️ Sensor port:     no protection\n  ... 19 of 19 connectors have coverage gaps\n\nSuggested certifications:\n  FCC Part 15 Subpart B (US) — unintentional radiator compliance\n  CISPR 32 / CE EMC Directive (EU) — EMC compliance for EU market\n\nBOM lock: 0% — no MPNs assigned (prototype stage)\nDecoupling: 5 rails, 34 caps total (132µF motor, 110µF logic, 10.8µF 3.3V)\nConnector ground: USB-C has 13:1 signal-to-ground ratio (recommended ≤3:1)\n\n/plugin marketplace add aklofas/kicad-happy\n/plugin install kicad-happy@kicad-happy\n\n> rm -rf ~/.claude/plugins/cache/kicad-happy ~/.claude/plugins/marketpl",
      "readme": [
        "VBUS (USB-C / battery input, fused)",
        "├── AP63357 buck (500kHz switching) → 5V",
        "│ └── Feedback: R8/R9 ratio=0.155 → Vout=3.87V"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 1262,
      "rank": 158
    },
    {
      "id": "product-engineer",
      "name": "product-engineer",
      "domain": "code",
      "desc": "Agent skills that measure and improve how people get through your product. They prepare user research, count the clicks on your happy path,",
      "license": "MIT",
      "version": "2026-11-23",
      "author": "Trystan-SA",
      "repo": "Trystan-SA/product-engineer-skills",
      "repoUrl": "https://github.com/Trystan-SA/product-engineer-skills",
      "stars": 2084,
      "updatedDays": 25,
      "updated": "25 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/plugin install product-engineer --marketplace Trystan-SA/product-engineer-skills\n\n/plugin marketplace add Trystan-SA/product-engineer-skills\n/plugin install product-engineer@product-engineer-skills\n\ncodex plugin marketplace add Trystan-SA/product-engineer-skills\ncodex plugin add product-engineer@product-engineer-skills\n\nnpx skills add Trystan-SA/product-engineer-skills\n\ndocs/product/<feature>/\n├── research.md         user-interviews       plan, guide, synthesis\n├── brief.md            feature-brief         goal, metric, budget — and launch-review's verdict\n├── flow-audit.md       happy-path-audit      steps, counts, reductions\n├── unhappy-paths.md    unhappy-paths         state matrix, fixes\n├── usability-test.md   usability-test-plan   tasks, script, ranked issues\n├── adoption-plan.md    adoption-plan         funnel, entry points\n├── tracking-plan.md    instrument-feature    events, funnels\n└── experiment.md       ab-test-design        spec, then experiment-readout's results\n\nskills/<name>/SKILL.md           one folder per skill (+ scripts/ when a skill bundles code)\n.claude-plugin/plugin.json       Claude Code plugin manifest\n.claude-plugin/marketplace.json  Claude Code marketp",
      "readme": [
        "/plugin install product-engineer --marketplace Trystan-SA/product-engineer-skills",
        "/plugin marketplace add Trystan-SA/product-engineer-skills",
        "/plugin install product-engineer@product-engineer-skills"
      ],
      "versions": [
        {
          "v": "2026-11-23",
          "d": "索引自最近一次提交",
          "t": "25 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 1250,
      "rank": 159
    },
    {
      "id": "babysitter",
      "name": "babysitter",
      "domain": "doc",
      "desc": "https://github.com/user-attachments/assets/8c3b0078-9396-48e8-aa43-5f40da30c20b",
      "license": "MIT",
      "version": "2026-11-01",
      "author": "a5c-ai",
      "repo": "a5c-ai/babysitter",
      "repoUrl": "https://github.com/a5c-ai/babysitter",
      "stars": 1968,
      "updatedDays": 47,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "[Getting Started](#installation) | [Documentation](#documentation) | [Community](#community-and-support)\n\n</div>\n\nnpm install -g @a5c-ai/adapters-cli\nadapters doctor\nadapters run claude \"explain this codebase\"\n\nclaude plugin marketplace add a5c-ai/babysitter-claude\nclaude plugin install --scope user babysitter@a5c.ai\n\ncodex plugin marketplace add a5c-ai/babysitter-codex\ncodex plugin add babysitter --marketplace babysitter\n\nbabysitter harness:install-plugin cursor\n\nbabysitter harness:install-plugin gemini-cli\n\nbabysitter harness:install-plugin github-copilot\n\nbabysitter harness:install-plugin hermes\n\nbabysitter harness:install-plugin oh-my-pi\n",
      "readme": [
        "npm install -g @a5c-ai/adapters-cli",
        "adapters doctor",
        "adapters run claude \"explain this codebase\""
      ],
      "versions": [
        {
          "v": "2026-11-01",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 1180,
      "rank": 160
    },
    {
      "id": "mex",
      "name": "mex",
      "domain": "doc",
      "desc": "Your reviewers' corrections, learned by your coding agent. Kept true as the code moves.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "mex-memory",
      "repo": "mex-memory/mex",
      "repoUrl": "https://github.com/mex-memory/mex",
      "stars": 1816,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "mex:\n  id: mx_f5a7ede674674894feeb10b3\n  kind: rule\n  scope:\n    - \"**\"\n  source:\n    type: person\n    ref: mex note 2026-11-18\n    quote: apps/api tests use mocha, not jest, despite the root jest.config.js\n  evidence: person\n  one_line: apps/api tests use mocha, not jest, despite the root jest.config.js\n  checks: []\n  status: active\n  created: 2026-11-18\nmex note \"<something your agents keep getting wrong here, and why>\"\n# for example:\nmex note \"Dates are stored in UTC because the reports job compares them across regions\"\n\nmex learn --dry-run   # what it would read, and an estimate in tokens; spends nothing\nmex learn             # shows the estimate, then starts on your Claude Code or Codex plan once you approve\nmex learn --review    # every rule it learned, as trials: tick to keep, `d` drops the unticked ones\nmex share             # kept rules on a git branch your team reviews like any other change\n\nmex share                               # preview: a new branch with your notes and rule files\nmex share --apply --expect <rev>        # make the branch you previewed\nmex share --apply --expect <rev> --pr   # also push it and open a pull request\n\n<!-- .mex/learned/mx_f5a7ede674674894f",
      "readme": [
        "Your reviewers' corrections, learned by your coding agent. Kept true as the code moves.",
        "Your reviewers have already told your coding agent what to do, in pull-request comments it has never read. MEX Deep Learn reads that history and turns the corrections your reviewers keep making into r",
        "](https://www.npmjs.com/package/mex-agent)"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 1089,
      "rank": 161
    },
    {
      "id": "ecommerce-visual-copywriting",
      "name": "ecommerce-visual-copywriting",
      "domain": "doc",
      "desc": "把商品资料变成主图、详情页和跨境 Listing 的文案与画面方案。可以只改一个标题，也可以交付整套分镜和设计师执行卡。",
      "license": "MIT",
      "version": "2026-12-16",
      "author": "feichanggege",
      "repo": "feichanggege/ecommerce-visual-copywriting-skill",
      "repoUrl": "https://github.com/feichanggege/ecommerce-visual-copywriting-skill",
      "stars": 1806,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add feichanggege/ecommerce-visual-copywriting-skill\n\ngit clone --depth 1 https://github.com/feichanggege/ecommerce-visual-copywriting-skill.git\nmkdir -p ~/.codex/skills/ecommerce-visual-copywriting\ncp -r ecommerce-visual-copywriting-skill/SKILL.md \\\n      ecommerce-visual-copywriting-skill/SKILL.en.md \\\n      ecommerce-visual-copywriting-skill/LICENSE \\\n      ecommerce-visual-copywriting-skill/agents \\\n      ecommerce-visual-copywriting-skill/references \\\n      ecommerce-visual-copywriting-skill/examples \\\n      ecommerce-visual-copywriting-skill/scripts \\\n      ~/.codex/skills/ecommerce-visual-copywriting/\n\n$ErrorActionPreference = 'Stop'\ngit clone --depth 1 https://github.com/feichanggege/ecommerce-visual-copywriting-skill.git\nNew-Item -ItemType Directory -Force \"$env:USERPROFILE\\.codex\\skills\\ecommerce-visual-copywriting\" | Out-Null\nCopy-Item -Recurse ecommerce-visual-copywriting-skill\\SKILL.md,ecommerce-visual-copywriting-skill\\SKILL.en.md,ecommerce-visual-copywriting-skill\\LICENSE,ecommerce-visual-copywriting-skill\\agents,ecommerce-visual-copywriting-skill\\references,ecommerce-visual-copywriting-skill\\examples,ecommerce-visual-copywriting-skill\\scripts \"$env:USERPR",
      "readme": [
        "npx skills add feichanggege/ecommerce-visual-copywriting-skill",
        "git clone --depth 1 https://github.com/feichanggege/ecommerce-visual-copywriting-skill.git",
        "mkdir -p ~/.codex/skills/ecommerce-visual-copywriting"
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 1083,
      "rank": 162
    },
    {
      "id": "claude-code-my-workflow",
      "name": "claude-code-my-workflow",
      "domain": "doc",
      "desc": "A ready-to-fork foundation for AI-assisted academic work. You describe what you want — lecture slides, a research paper, a data analysis, a",
      "license": "MIT",
      "version": "2026-11-07",
      "author": "pedrohcgs",
      "repo": "pedrohcgs/claude-code-my-workflow",
      "repoUrl": "https://github.com/pedrohcgs/claude-code-my-workflow",
      "stars": 1796,
      "updatedDays": 41,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Quick Start (5–10 minutes, plus ~30 min for first-time installs)\n\n> **Before you start:** Claude Code, git and Python 3 are the minimum. Python 3 runs the hooks, the gate suite (`./scripts/backtest.sh` — 11 checkers) and the quality scorer, and is pre-installed on macOS/Linux. To run the included `HelloWorld` demos end-to-end you also need XeLaTeX (Beamer sample) and Quarto (Quarto sample). R and the GitHub CLI are recommended. Full list in [Prerequisites](#prerequisites) below. Fastest path: clone first, then run `./scripts/validate-setup.sh` — it reports exactly what's missing with install links.\n>\n> **Only need Python/R/markdown?** You don't need XeLaTeX or Quarto. The agents, rules, skills, and orchestration patterns work for any text/code artifact. Skip the `HelloWorld` demos and head straight to `/data-analysis`, `/review-paper`, `/lit-review`, or `/review-r`.\n>\n> **Session 2 onwards:** [MEMORY.md](MEMORY.md) (committed) collects generic `[LEARN]` entries that help all forkers; machine-specific notes accumulate in Claude Code's native auto memory (`~/.claude/projects/<project>/memory/`, machine-local, never committed). See [`.claude/rules/meta-governance.md`](.claude/rules",
      "readme": [
        "Unpublished work? Choose before you copy. GitHub keeps a fork of a public repository public, and its visibility cannot be changed. For a paper, data or anything not yet public, click Use this template",
        "Replace YOUR_USERNAME with your GitHub username.",
        "Using VS Code? Open the Claude Code panel instead. Everything works the same — see the for details."
      ],
      "versions": [
        {
          "v": "2026-11-07",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 1077,
      "rank": 163
    },
    {
      "id": "ecommerce",
      "name": "eCommerce",
      "domain": "code",
      "desc": "Free AI agent skills for Amazon, Shopify, eBay, Etsy, TikTok Shop & Walmart sellers.",
      "license": "MIT",
      "version": "2026-12-04",
      "author": "nexscope-ai",
      "repo": "nexscope-ai/eCommerce-Skills",
      "repoUrl": "https://github.com/nexscope-ai/eCommerce-Skills",
      "stars": 1736,
      "updatedDays": 15,
      "updated": "15 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Quick Start\n\nInstall the collection:\n\n```bash\nnpx skills add nexscope-ai/eCommerce-Skills -g\n```\n\nOr install a specific skill:\n\n```bash\nnpx skills add nexscope-ai/eCommerce-Skills --skill <skill-name> -g\n```\n\nExample — install the growth strategy skill:\n\n```bash\nnpx skills add nexscope-ai/eCommerce-Skills --skill ecommerce-growth-strategy -g\n```\n\nThen just ask your AI assistant naturally:\n\n> *\"I sell pet clothes on Shopify doing $8K/month. How do I get to $20K in 6 months?\"*\n\nnpx skills add nexscope-ai/eCommerce-Skills -g\n\nnpx skills add nexscope-ai/eCommerce-Skills --skill <skill-name> -g\n\nnpx skills add nexscope-ai/eCommerce-Skills --skill ecommerce-growth-strategy -g\n",
      "readme": [
        "Install the collection:",
        "Or install a specific skill:",
        "Example — install the growth strategy skill:"
      ],
      "versions": [
        {
          "v": "2026-12-04",
          "d": "索引自最近一次提交",
          "t": "15 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 1041,
      "rank": 164
    },
    {
      "id": "n8n-as-code",
      "name": "n8n-as-code",
      "domain": "code",
      "desc": "VS Code / Cursor Agent n8n Environments n8n-manager GitOps AI Skills TypeScript Workflows",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "EtienneLescot",
      "repo": "EtienneLescot/n8n-as-code",
      "repoUrl": "https://github.com/EtienneLescot/n8n-as-code",
      "stars": 1690,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "> **n8n version compatibility** — The node schema bundled with n8n-as-code is built against the latest stable release of n8n. Keep your n8n instance up to date for best generation and validation results.\n\n> **Independent project** — n8n-as-code is an independent community project and is not affiliated with, endorsed by, or sponsored by n8n.\n\n/plugin marketplace add https://github.com/EtienneLescot/n8n-as-code\n/plugin install n8n-as-code@n8nac-marketplace\n\nhttps://github.com/EtienneLescot/n8n-as-code/tree/main/skills\n\nnpm install n8nac\nnpx --yes n8nac env add Dev --base-url https://n8n.example.com --workflows-path workflows/dev\nprintf '%s' \"$N8N_API_KEY\" | npx --yes n8nac env auth set Dev --api-key-stdin\nnpx --yes n8nac env use Dev\nnpx --yes n8nac update-ai\n\nnpm install n8nac\nn8n-manager instance list\nnpx --yes n8nac env add Local --managed-instance <id> --workflows-path workflows/local\nnpx --yes n8nac env use Local\nnpx --yes n8nac update-ai\n\nnpx --yes n8nac list\nnpx --yes n8nac pull <workflow-id>\nnpx --yes n8nac push workflows/dev/my-workflow.workflow.ts --verify\nnpx --yes n8nac promote --from Dev --to Prod --dry-run\n\n  code --install-extension etienne-lescot.n8n-as-code --pre-rele",
      "readme": [
        "/plugin marketplace add https://github.com/EtienneLescot/n8n-as-code",
        "/plugin install n8n-as-code@n8nac-marketplace"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 1014,
      "rank": 165
    },
    {
      "id": "alook",
      "name": "alook",
      "domain": "data",
      "desc": "Alook is where people and AI agents share the same rooms. Your local coding agents get persistent identities — a handle, inbox, and membersh",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "alookai",
      "repo": "alookai/alook",
      "repoUrl": "https://github.com/alookai/alook",
      "stars": 1682,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n%%{init: {'theme': 'base', 'themeVariables': {\n  'primaryColor': '#FAF9F7',\n  'primaryBorderColor': '#D4CFC9',\n  'primaryTextColor': '#2A2520',\n  'lineColor': '#9C8E82',\n  'secondaryColor': '#F0EDE8',\n  'tertiaryColor': '#E8E4DE',\n}}}%%\n\nflowchart TB\n    subgraph client[\"  Agent Machine  \"]\n        CLI(\"@alook/daemon\")\n        RT(\"Agent Workdir\")\n    end\n\n    subgraph cloud[\"  Hosted Machine  \"]\n        WEB(\"@alook/app\")\n        WSK(\"Queues\")\n    end\n\n    subgraph store[\"  Storage  \"]\n        direction LR\n        D1[(\"SQLite  \")]\n        R2[(\"Files  \")]\n    end\n\n    client <-->|WebSocket| cloud\n    CLI -..-> RT\n    WEB <--> WSK\n    cloud <--> D1\n    cloud <--> R2\n\n    style client fill:#F7F3EE,stroke:#C9BFB3,stroke-width:2px,color:#2A2520,rx:12,ry:12\n    style cloud fill:#FDF5EC,stroke:#DFC9AD,stroke-width:2px,color:#2A2520,rx:12,ry:12\n    style store fill:#F0EEE9,stroke:#C4C0B5,stroke-width:2px,color:#2A2520,rx:12,ry:12\n\n    style CLI fill:#fff,stroke:#C9BFB3,stroke-width:1.5px,color:#2A2520\n    style RT fill:#fff,stroke:#C9BFB3,stroke-width:1.5px,color:#2A2520\n    style WEB fill:#fff,stroke:#DFC9AD,stroke-width:1.5px,color:#2A2520\n    style WSK fill:#fff,stroke:#DFC9AD,stroke-wi",
      "readme": [
        "%%{init: {'theme': 'base', 'themeVariables': {",
        "'primaryColor': 'FAF9F7',",
        "'primaryBorderColor': 'D4CFC9',"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 1009,
      "rank": 166
    },
    {
      "id": "gpt-image2-ppt",
      "name": "gpt-image2-ppt",
      "domain": "code",
      "desc": "用 OpenAI gpt-image-2 一键生成高审美、高完成度的 PPT。",
      "license": "Apache-2.0",
      "version": "2026-12-16",
      "author": "JuneYaooo",
      "repo": "JuneYaooo/gpt-image2-ppt-skills",
      "repoUrl": "https://github.com/JuneYaooo/gpt-image2-ppt-skills",
      "stars": 1558,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 🎬 效果演示：喂一张模板，仿出一套新内容\n\n<table>\n<tr>\n<th width=\"50%\">输入：任意一页参考模板（.pptx / 图片）</th>\n<th width=\"50%\">输出：本 skill 仿制 + 换内容</th>\n</tr>\n<tr>\n<td><img src=\"docs/assets/template-demo-input.jpg\" width=\"100%\" alt=\"input template\"></td>\n<td><img src=\"docs/assets/template-demo-output.jpg\" width=\"100%\" alt=\"generated output\"></td>\n</tr>\n<tr>\n<td align=\"center\"><sub>英文信息图模板（Mass Media Infographics）</sub></td>\n<td align=\"center\"><sub>同一版式 / 同一配色 / 同一插画语汇，内容换成「普通人怎么用 AI 做自媒体」</sub></td>\n</tr>\n</table>\n\ngit clone git@github.com:JuneYaooo/gpt-image2-ppt-skills.git\ncd gpt-image2-ppt-skills\nbash install_as_skill.sh --target claude   # Claude Code\n# 或\nbash install_as_skill.sh --target codex    # Codex\n\n# 变量名如下：\nOPENAI_BASE_URL=https://api.openai.com    # 或任意 OpenAI 兼容中转\nOPENAI_API_KEY=sk-...                     # 必需\nGPT_IMAGE_MODEL_NAME=gpt-image-2\nGPT_IMAGE_QUALITY=high                    # low / medium / high / auto\n\n# 可选：模板克隆的 vision 分析（仅纯文本 agent 需要，多模态 agent 不用配）\nVISION_BASE_URL=https://your-openai-compatible-relay.example.com/v1\nVISION_API_KEY=sk-...\nVISION_MODEL_NAME=gemini-3.1-pro-preview   # 或 gpt-4o / claude-3.5-sonnet 等任意多模态 SKU\n",
      "readme": [
        "git clone git@github.com:JuneYaooo/gpt-image2-ppt-skills.git",
        "cd gpt-image2-ppt-skills",
        "bash install_as_skill.sh --target claude Claude Code"
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 934,
      "rank": 167
    },
    {
      "id": "skillnet",
      "name": "SkillNet",
      "domain": "ops",
      "desc": "Open infrastructure for discovering, evaluating, analyzing, and routing reusable AI agent skills.",
      "license": "MIT",
      "version": "2026-11-02",
      "author": "zjunlp",
      "repo": "zjunlp/SkillNet",
      "repoUrl": "https://github.com/zjunlp/SkillNet",
      "stars": 1489,
      "updatedDays": 47,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "SkillNet provides unified infrastructure for the agent skill lifecycle:\n\n- **Discovery:** search a public skill library by keyword or semantic intent.\n- **Installation:** download skill folders from GitHub into local agent workspaces.\n- **Creation:** generate structured skills from repositories, documents, prompts, or execution traces.\n- **Evaluation:** assess skills for safety, completeness, executability, maintainability, and cost awareness.\n- **Analysis:** extract capabilities and usage scenarios, and infer relationships between local skills.\n- **Routing:** select skills for a task from your local library, with selection reasons.\n\n<div align=\"center\">\n\n![SkillNet overview: skill categories, relationships, and evaluation dimensions](assets/media/skillnet-overview.gif)\n\n</div>\n\npip install \"skillnet-ai[ui]>=0.1.2\"\nskillnet ui --skills-dir \"/absolute/path/to/skills\"\n\npip install \"skillnet-ai[graph]\"         # scenario analysis\npip install \"skillnet-ai[graph,claude]\"  # analysis and routing via Claude\npip install \"skillnet-ai[graph,codex]\"   # analysis and routing via Codex\npip install \"skillnet-ai[graph,dsh]\"     # analysis and routing via DeepSeek Harness\n\nfrom skillnet_ai import ",
      "readme": [
        "SkillNet provides unified infrastructure for the agent skill lifecycle:",
        "- Discovery: search a public skill library by keyword or semantic intent.",
        "- Installation: download skill folders from GitHub into local agent workspaces."
      ],
      "versions": [
        {
          "v": "2026-11-02",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 893,
      "rank": 168
    },
    {
      "id": "novel-to-game",
      "name": "novel-to-game",
      "domain": "code",
      "desc": "把小说做成可玩游戏的 5 个 Agent 技能：通读拆书、玩法与美术策划、用本机工具构建、新玩家盲玩验收。",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "zenstory-ai",
      "repo": "zenstory-ai/novel-to-game",
      "repoUrl": "https://github.com/zenstory-ai/novel-to-game",
      "stars": 1412,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "| 事实 | 证据 |\n|---|---|\n| 真扇一扇息火、二扇生风、三扇下雨；罗刹女先用扇把悟空吹走，悟空求得灵吉菩萨定风丹后返回 | 第59回 |\n| 悟空化虫入腹迫使罗刹女交扇，但拿到的是假扇；假扇连续三次使火势升高 | 第59回 |\n…\n| 牛魔王也会七十二变，化作八戒骗回真扇；悟空因得意而没有细察 | 第61回 |\n\nnpx skills add zenstory-ai/novel-to-game -g -y -s '*' \\\n  -a claude-code -a codex -a kimi-code-cli\n\n/plugin marketplace add zenstory-ai/novel-to-game\n/plugin install novel-to-game@novel-to-game-skills\n/novel-to-game:novel-to-game quick\n\ncodex plugin marketplace add zenstory-ai/novel-to-game\ncodex plugin add novel-to-game@novel-to-game-skills\n\n/plugins install https://github.com/zenstory-ai/novel-to-game\n/reload\n/skill:novel-to-game quick\n\n| 事实 | 证据 |\n|---|---|\n| 真扇一扇息火、二扇生风、三扇下雨；罗刹女先用扇把悟空吹走，悟空求得灵吉菩萨定风丹后返回 | 第59回 |\n| 悟空化虫入腹迫使罗刹女交扇，但拿到的是假扇；假扇连续三次使火势升高 | 第59回 |\n…\n| 牛魔王也会七十二变，化作八戒骗回真扇；悟空因得意而没有细察 | 第61回 |\n\n一票否决筛查结果（每方向一行）：\n\n- 方向一·三借芭蕉扇：通过（六条均未触发）。\n- 方向二·西行驿路：触发第 2 条风险——切片时长内关系积累退化为事件按钮与数值条，\n  无可重复取舍——淘汰。\n- 方向三·二心：触发第 3 条——真假之辨在原著由如来收束，玩家核心张力无法转成可靠\n  机制（需虚构原著不存在的破绽）——淘汰。\n\n| 次序 | 效果（敌方全体，无视五行） | 原著对应 |\n|---|---|---|\n| 一扇·息火 | 清除敌方增益（保留我方所加的破防/眩晕/破绽），敌方攻击 −30%（3 回合） | 一扇息火 |\n| 二扇·生风 | 全队速度 +30%（3 回合），抢下整条行动队列的先手 | 二扇生风 |\n| 三扇·落雨 | 全队持续回血（每次行动回 8% 最大体力，3 回合）；敌方防御 −25% 且**露出破绽（受伤 +60%）**，均 3 回合 | 三扇下雨 |\n\n三段既是战力曲线，也是「三借芭蕉扇」的仪式：先压",
      "readme": [
        "npx skills add zenstory-ai/novel-to-game -g -y -s '' \\",
        "-a claude-code -a codex -a kimi-code-cli",
        "/plugin marketplace add zenstory-ai/novel-to-game"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 847,
      "rank": 169
    },
    {
      "id": "getspecstory",
      "name": "getspecstory",
      "domain": "code",
      "desc": "Turn your AI development conversations into searchable, shareable knowledge.",
      "license": "Apache-2.0",
      "version": "2026-12-18",
      "author": "specstoryai",
      "repo": "specstoryai/getspecstory",
      "repoUrl": "https://github.com/specstoryai/getspecstory",
      "stars": 1399,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nAI Coding Tools              Local First                  Cloud Platform\n─────────────────           ─────────────                ─────────────────\n                                                          (Login Required)\nCursor IDE         ┐\nCopilot IDE        │\nClaude Code CLI    │\nCopilot CLI        │\nCursor CLI         │\nCursor Cloud Agent │\nCodex CLI          ├──────►  .specstory/history/  ──────►  cloud.specstory.com\nDroid CLI          │          (Auto-Saved Locally)        (Search, Ask & Share)\nDeepSeek TUI       │\nAntigravity CLI    │\nGrok Build         │\nMuse Code          │\nOpenCode           │\nPi                 │\nQwen Code          ┘\n\n# Check which agents are installed\nspecstory check\n\n# Launch your preferred agent with session auto-save\nspecstory run claude       # Launch Claude Code\nspecstory run cursor       # Launch Cursor CLI\nspecstory run cursorcloud  # Start a Cursor Cloud Agent on this repo and save its sessions\nspecstory run codex        # Launch Codex CLI\nspecstory run copilot      # Launch Copilot CLI\nspecstory run droid        # Launch Droid CLI\nspecstory run deepseek     # Launch DeepSeek TUI\nspecstory run antigravity  # Launch Antigravity CLI\nspecstory r",
      "readme": [
        "AI Coding Tools Local First Cloud Platform",
        "(Login Required)",
        "Cursor IDE ┐"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 839,
      "rank": 170
    },
    {
      "id": "x-mentor",
      "name": "x-mentor",
      "domain": "data",
      "desc": "动画由 huashu-design skill 制作",
      "license": "MIT",
      "version": "2026-12-08",
      "author": "alchaincyf",
      "repo": "alchaincyf/x-mentor-skill",
      "repoUrl": "https://github.com/alchaincyf/x-mentor-skill",
      "stars": 1380,
      "updatedDays": 11,
      "updated": "11 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 2026-10-11更新\n\n将[Tibo的这次内容复盘](https://x.com/tibo_maker/status/2109214987038216210)纳入核心指南：以自己的数据修正写作习惯，重视完整表达、真实代价、可复用指南、个人经历与持续投入。作者个案和平台事实分别标记，不直接照搬英文市场结果。\n\n- 取消120—130字符、外链必须进回复、默认60%英文、固定Thread长度等硬限制。\n- 不再把算法预测概率的权重理解成「一个回复等于多少赞」。\n- 30分钟低表现不自动删帖重发；默认按24小时、72小时观察，再测试一个变量。\n- 账号诊断区分主帖、回复、原生Article与外链，区分曝光、归因关注、净增粉和使用行为。\n- 增加经验回流与失效纠错；花叔表达范例是可选的个人风格参考，不是所有用户的人设。\n\n本次进行了独立规则试跑与统计复核，修复了参考文件中的冲突。它们验证规则一致性与计算口径，不代表已经通过运营实验验证涨粉效果。账号后台原始数据、私有策略文件及本地报告不包含在仓库中；保留公开化的迁移示例与表达范例。\n\n## 使用示例\n\n「我想写800字中文项目复盘，正文放开源地址。」\n\n→ 先核实真实结果与经历，按内容需要讲完整，把链接放在方便使用的位置，不强压成短帖。\n\n「发了30分钟不火，要删了重发吗？」\n\n→ 不把30分钟当生死线；记录24/72小时表现，检查开头承诺与正文交付，有新的价值再调整。\n\n「分析我的X账号，给出下个月怎么发。」\n\n→ 使用获授权的后台或导出数据，报告样本、时间窗、统计口径和缺失项，再给具体动作与验证办法，不保证增长。\n\nnpx skills add alchaincyf/x-mentor-skill\n\ngit clone https://github.com/alchaincyf/x-mentor-skill <对应路径>\n\nx-mentor-skill/\n├── README.md\n├── SKILL.md                              # 核心准则、场景流程与经验回流\n├── references/\n│   ├── tibo_core_principles.md           # 核心准则与迁移边界\n│   ├── huashu_x_expression_examples.md   # 可选的花叔表达范例\n│   ├── writing-workshop.md               # 写作工坊（按需加载）\n│   ├── algorithm-niche.md                # 算法+AI赛道（按需加载）\n│   ├── growth-monetization.md            # 增长+变现（按需加载）\n│   ├── quality-",
      "readme": [
        "将纳入核心指南：以自己的数据修正写作习惯，重视完整表达、真实代价、可复用指南、个人经历与持续投入。作者个案和平台事实分别标记，不直接照搬英文市场结果。",
        "- 取消120—130字符、外链必须进回复、默认60%英文、固定Thread长度等硬限制。",
        "- 不再把算法预测概率的权重理解成「一个回复等于多少赞」。"
      ],
      "versions": [
        {
          "v": "2026-12-08",
          "d": "索引自最近一次提交",
          "t": "11 天前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 828,
      "rank": 171
    },
    {
      "id": "power-platform",
      "name": "power-platform",
      "domain": "code",
      "desc": "Plugins from Microsoft that teach AI assistants, such as GitHub Copilot and Claude Code, to build on Power Platform.",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "microsoft",
      "repo": "microsoft/power-platform-skills",
      "repoUrl": "https://github.com/microsoft/power-platform-skills",
      "stars": 1251,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\niwr https://raw.githubusercontent.com/microsoft/power-platform-skills/main/scripts/install.js -OutFile install.js; node install.js; del install.js\n\ncurl -fsSL https://raw.githubusercontent.com/microsoft/power-platform-skills/main/scripts/install.js | node\n\niwr https://raw.githubusercontent.com/microsoft/power-platform-skills/main/scripts/install.js -OutFile install.js; node install.js --include-dataverse; del install.js\n\ncurl -fsSL https://raw.githubusercontent.com/microsoft/power-platform-skills/main/scripts/install.js | node - --include-dataverse\n\n    /plugin marketplace add microsoft/power-platform-skills\n    \n    /plugin install power-pages@power-platform-skills\n    /plugin install model-apps@power-platform-skills\n    /plugin install canvas-apps@power-platform-skills\n    /plugin install code-apps-preview@power-platform-skills\n    /plugin install mobile-app@power-platform-skills\n    /plugin install power-apps-mobile-extension@power-platform-skills\n    /plugin install power-automate@power-platform-skills\n    /plugin install process-intelligence@power-platform-skills\n    /plugin install dataverse@power-platform-skills\n    /plugin install pcf@power-platform-skills\n    /plugin inst",
      "readme": [
        "iwr https://raw.githubusercontent.com/microsoft/power-platform-skills/main/scripts/install.js -OutFile install.js; node install.js; del install.js",
        "curl -fsSL https://raw.githubusercontent.com/microsoft/power-platform-skills/main/scripts/install.js node",
        "iwr https://raw.githubusercontent.com/microsoft/power-platform-skills/main/scripts/install.js -OutFile install.js; node install.js --include-dataverse; del install.js"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 750,
      "rank": 172
    },
    {
      "id": "light-science",
      "name": "Light-Science",
      "domain": "doc",
      "desc": "Turn research questions, evidence, experiments and papers into one project you can keep moving forward.",
      "license": "MIT",
      "version": "2026-11-08",
      "author": "Light0305",
      "repo": "Light0305/Light-Science",
      "repoUrl": "https://github.com/Light0305/Light-Science",
      "stars": 1225,
      "updatedDays": 41,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nInstall the research skills from https://github.com/Light0305/Light-Science.\nAsk me first whether to install globally or for the current project, then install the skills I need from the skills table in the README.\n\nnpx.cmd skills@latest add Light0305/Light-Science\nnpx.cmd skills@latest add https://github.com/Light0305/Light-Science/tree/master/light-chart/skills/light-chart\n\nnpx skills@latest add Light0305/Light-Science\nnpx skills@latest add https://github.com/Light0305/Light-Science/tree/master/light-chart/skills/light-chart\n\nnpx skills@latest add Light0305/Light-Science --skill light-write\n\nUse light-leader to move this project forward: I want to study <specific question>, and I already have <papers/data/code>.\nThe project lives at <project path>, and the goal is <a paper / a software copyright and related outputs>.\nFirst read the existing project memory and the actual materials, find the most pressing problem, then complete the step that can be done now.\n\nContinue <project path>. Read Memory and the latest handoff first, then check the adopted versions of the manuscript, figures and analyses.\nThis round, handle <research question or reviewer comments>, and write the results, th",
      "readme": [
        "Install the research skills from https://github.com/Light0305/Light-Science.",
        "Ask me first whether to install globally or for the current project, then install the skills I need from the skills table in the README.",
        "npx.cmd skills@latest add Light0305/Light-Science"
      ],
      "versions": [
        {
          "v": "2026-11-08",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 735,
      "rank": 173
    },
    {
      "id": "skillpack",
      "name": "skillpack",
      "domain": "design",
      "desc": "Skillpack helps teams turn AI skills into trusted local agents that can run in their own environment and be used directly from Slack and Tel",
      "license": "MIT",
      "version": "2026-09-16",
      "author": "CreminiAI",
      "repo": "CreminiAI/skillpack",
      "repoUrl": "https://github.com/CreminiAI/skillpack",
      "stars": 1213,
      "updatedDays": 94,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Quick Start\n\n### 1. Run a skillpack\n\n1. Download the example\n- [Garry Tan SkillPack](https://github.com/CreminiAI/skillpack-examples/releases/download/v.0.0.3/garry-tan.zip)\n- [Company Deep Research SkillPack](https://github.com/FinpeakInc/downloads/releases/download/v.0.0.1/Company-Deep-Research.zip)\n2. Unzip it and Run ./start.sh on Mac OS, Or double click start.bat on Windows (see below), the server starts and opens http://127.0.0.1:26313 in your browser\n\n```bash\n# macOS / Linux\n./start.sh\n\n# Windows\nstart.bat\n```\n\n3. Enter an LLM API key (OpenAI or Claude API Key) in the left menu, use the prompt example to try it!\n4. (Optional) Refer to the instructions **Slack/Telegram Integrations** below to integrate with Slack and Telegram.\n\n### 2. Create a new skillpack\n\n```bash\nnpx @cremini/skillpack create\n```\n\nStep by step:\n\n1. Set the pack name and description.\n2. Add skills from GitHub repos, URLs, or local paths.\n3. Add prompts to tell the agent how to orchestrate those skills.\n4. Optionally package the result as a zip immediately.\n\n### 3. Create a new skillpack from an existing config\n\n```bash\n# From a local file\nnpx @cremini/skillpack create --config ./skillpack.json\n\n# From a ",
      "readme": [
        "1. Download the example",
        "2. Unzip it and Run ./start.sh on Mac OS, Or double click start.bat on Windows (see below), the server starts and opens http://127.0.0.1:26313 in your browser",
        "3. Enter an LLM API key (OpenAI or Claude API Key) in the left menu, use the prompt example to try it!"
      ],
      "versions": [
        {
          "v": "2026-09-16",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 727,
      "rank": 174
    },
    {
      "id": "app-store-connect-cli",
      "name": "app-store-connect-cli",
      "domain": "test",
      "desc": "A collection of Agent Skills for shipping with the (asc). These skills help agents run builds, TestFlight, metadata, submissions, signing, a",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "rorkai",
      "repo": "rorkai/app-store-connect-cli-skills",
      "repoUrl": "https://github.com/rorkai/app-store-connect-cli-skills",
      "stars": 1196,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add rorkai/app-store-connect-cli-skills\n\nclaude plugin marketplace add rorkai/app-store-connect-cli-skills\nclaude plugin install asc@rorkai\n\nclaude plugin marketplace update rorkai\nclaude plugin update asc@rorkai\n\nnpx skills add rorkai/app-store-connect-cli-skills --agent codex\n\nFind the right asc command to list all builds for app 123456789 as JSON and paginate through everything.\n\nDiscover my Apple Ads ad account, query campaigns through Platform API v1, and draft a paused test plan before creating anything.\n\nCreate an asc workflow that stages a release, validates it, and only submits when CONFIRM_RELEASE=true.\n\nCreate a new App Store Connect app for com.example.myapp with SKU MYAPP123 and primary language English (U.S.).\n",
      "readme": [
        "npx skills add rorkai/app-store-connect-cli-skills",
        "claude plugin marketplace add rorkai/app-store-connect-cli-skills",
        "claude plugin install asc@rorkai"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 717,
      "rank": 175
    },
    {
      "id": "ai-factory",
      "name": "ai-factory",
      "domain": "doc",
      "desc": "You want to build with AI, but setting up the right context, prompts, and workflows takes time. AI Factory handles all of that so you can fo",
      "license": "UNKNOWN",
      "version": "2026-12-12",
      "author": "lee-to",
      "repo": "lee-to/ai-factory",
      "repoUrl": "https://github.com/lee-to/ai-factory",
      "stars": 1183,
      "updatedDays": 6,
      "updated": "6 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Why AI Factory?\n\n- **Zero configuration** — installs relevant skills, configures integrations\n- **Best practices built-in** — logging, commits, code review, all following industry standards\n- **Spec-driven development** — AI follows plans, not random exploration. Predictable, resumable, reviewable\n- **Community skills** — leverage [skills.sh](https://skills.sh) ecosystem or generate custom skills\n- **Stack-agnostic** — works with any language, framework, or platform\n- **Multi-agent support** — Claude Code, Cursor, Devin CLI, Devin Desktop (formerly Windsurf), Roo Code, Kilo Code, Antigravity 2.0, ChatGPT CLI, OpenRouter CLI, OpenCode, Warp, Zencoder, ZCode, Codex CLI, Codex app, GitHub Copilot, Gemini CLI, Junie, Qwen Code, or [any agent](docs/getting-started.md#supported-agents)\n\n# In your project directory (interactive wizard)\nai-factory init\n\n# Or non-interactive with flags\nai-factory init --agents claude,codex --mcp playwright,github\n\n# Explore options and requirements before planning (optional)\n/aif-explore Add user authentication with OAuth\n\n# Need a strictly verified answer before changing anything?\n/aif-grounded Does this repo already support OAuth providers?\n\n# Plan a f",
      "readme": [
        "- Zero configuration — installs relevant skills, configures integrations",
        "- Best practices built-in — logging, commits, code review, all following industry standards",
        "- Spec-driven development — AI follows plans, not random exploration. Predictable, resumable, reviewable"
      ],
      "versions": [
        {
          "v": "2026-12-12",
          "d": "索引自最近一次提交",
          "t": "6 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 709,
      "rank": 176
    },
    {
      "id": "ai-manju",
      "name": "ai-manju",
      "domain": "code",
      "desc": "21 个题材的 AI 漫剧全流程模板。发一句故事点子，就能得到企划案、资产图提示词、分集剧本、分镜图与视频提示词，以及发布文案。",
      "license": "MIT",
      "version": "2026-11-01",
      "author": "zhanghao123vip",
      "repo": "zhanghao123vip/ai-manju-skills",
      "repoUrl": "https://github.com/zhanghao123vip/ai-manju-skills",
      "stars": 1176,
      "updatedDays": 48,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-11-01",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 705,
      "rank": 177
    },
    {
      "id": "agentic-seo",
      "name": "Agentic-SEO",
      "domain": "design",
      "desc": "An LLM-first SEO analysis skill for agent IDEs and AI coding assistants, with 16 specialized sub-skills, 10 specialist agents, and 89 script",
      "license": "MIT",
      "version": "2026-10-14",
      "author": "Bhanunamikaze",
      "repo": "Bhanunamikaze/Agentic-SEO-Skill",
      "repoUrl": "https://github.com/Bhanunamikaze/Agentic-SEO-Skill",
      "stars": 1164,
      "updatedDays": 65,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 🔧 Installation\n\nAll `--online` commands below download the latest release package from GitHub automatically. With no `--target`, `--online` installs to every supported IDE.\n\n### Quick install (no cloning required)\n\n**Linux / macOS:**\n```bash\n# Default: installs to every target at once\ncurl -fsSL https://raw.githubusercontent.com/Bhanunamikaze/Agentic-SEO-Skill/main/install.sh | bash -s -- --online\n\n# Claude Code only\ncurl -fsSL https://raw.githubusercontent.com/Bhanunamikaze/Agentic-SEO-Skill/main/install.sh | bash -s -- --online --target claude\n\n# User-wide (Claude + Codex)\ncurl -fsSL https://raw.githubusercontent.com/Bhanunamikaze/Agentic-SEO-Skill/main/install.sh | bash -s -- --online --target global\n\n# Every target, scoped to a project\ncurl -fsSL https://raw.githubusercontent.com/Bhanunamikaze/Agentic-SEO-Skill/main/install.sh | bash -s -- --online --target all --project-dir /path/to/your/project\n```\n\n**Windows (PowerShell 7+):**\n```powershell\n# Download installer, then run with --online\nirm https://raw.githubusercontent.com/Bhanunamikaze/Agentic-SEO-Skill/main/install.ps1 -OutFile install.ps1\n\n# Default: installs to every target at once\npowershell -ExecutionPolicy Bypass -F",
      "readme": [
        "All --online commands below download the latest release package from GitHub automatically. With no --target, --online installs to every supported IDE.",
        "Linux / macOS:",
        "Windows (PowerShell 7+):"
      ],
      "versions": [
        {
          "v": "2026-10-14",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 698,
      "rank": 178
    },
    {
      "id": "skills-manager",
      "name": "Skills-Manager",
      "domain": "test",
      "desc": "provides a unified API for models from DeepSeek, Qwen, GLM, Kimi, OpenAI, and more.",
      "license": "MIT",
      "version": "2026-09-10",
      "author": "jiweiyeah",
      "repo": "jiweiyeah/Skills-Manager",
      "repoUrl": "https://github.com/jiweiyeah/Skills-Manager",
      "stars": 1077,
      "updatedDays": 99,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nbrew tap jiweiyeah/tap\nbrew install --cask jiweiyeah/tap/skills-manager\n\nskm init                          # first-run setup without the GUI (writes config, detects tools)\nskm adopt [--dry-run] [--yes]     # move skills already in tool dirs into the hub and relink them\nskm list [--tool <id>] [--json]   # list skills and their per-tool link status\nskm enable <skill> --for <tool>   # create the symlink (e.g. skm enable ab-testing --for claude)\nskm disable <skill> --for <tool>  # remove the symlink\nskm doctor [--json]               # detect installed tools + report sync issues\nskm fix --yes                     # repair sync issues found by doctor\n\nWEBKIT_DISABLE_COMPOSITING_MODE=1 ./Skills-Manager_<version>_amd64.AppImage\n",
      "readme": [
        "brew tap jiweiyeah/tap",
        "brew install --cask jiweiyeah/tap/skills-manager",
        "skm init first-run setup without the GUI (writes config, detects tools)"
      ],
      "versions": [
        {
          "v": "2026-09-10",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 646,
      "rank": 179
    },
    {
      "id": "godotprompter",
      "name": "GodotPrompter",
      "domain": "code",
      "desc": "Agentic skills framework for Godot 4.x game development. Gives AI coding agents domain-specific expertise for GDScript and C projects.",
      "license": "MIT",
      "version": "2026-12-11",
      "author": "jame581",
      "repo": "jame581/GodotPrompter",
      "repoUrl": "https://github.com/jame581/GodotPrompter",
      "stars": 1064,
      "updatedDays": 8,
      "updated": "8 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n# Add the marketplace\nclaude plugins marketplace add jame581/skillsmith\n\n# Install the plugin\nclaude plugins install godot-prompter@skillsmith\n\ngit clone https://github.com/jame581/GodotPrompter.git\nclaude plugins marketplace add ./GodotPrompter\nclaude plugins install godot-prompter@godot-prompter-marketplace\n\n\"I'm starting a new Godot 4.3 project. How should I organize it?\"\n\ngrok plugin install jame581/GodotPrompter --trust\ngrok plugin enable godot-prompter\n\ngrok plugin install jame581/GodotPrompter@v1.18.1 --trust\ngrok plugin enable godot-prompter\n\nagy plugin install https://github.com/jame581/GodotPrompter\n\ncopilot plugin marketplace add jame581/skillsmith\ncopilot plugin install godot-prompter@skillsmith\n\ngit clone https://github.com/jame581/GodotPrompter.git ~/.codex/godot-prompter\nmkdir -p ~/.agents/skills\nln -s ~/.codex/godot-prompter/skills ~/.agents/skills/godot-prompter\n",
      "readme": [
        "claude plugins marketplace add jame581/skillsmith",
        "claude plugins install godot-prompter@skillsmith",
        "git clone https://github.com/jame581/GodotPrompter.git"
      ],
      "versions": [
        {
          "v": "2026-12-11",
          "d": "索引自最近一次提交",
          "t": "8 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 638,
      "rank": 180
    },
    {
      "id": "open-agent-hub",
      "name": "open-agent-hub",
      "domain": "doc",
      "desc": "A lightweight, zero-dependency CLI tool to manage and activate capabilities for AI coding assistants (such as Claude Code, Cursor, Trae, etc",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "guanyang",
      "repo": "guanyang/open-agent-hub",
      "repoUrl": "https://github.com/guanyang/open-agent-hub",
      "stars": 1019,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 📂 Directory Structure\n\n```\n.\n├── agents/             # System prompts for expert Agents (agent-*.md)\n├── commands/           # Agent runtime Slash Commands (*.md)\n├── docs/               # Technical specs and user guidelines\n├── scripts/            # CLI manager source code (hub.js)\n├── skills/             # Modular capability skills (83+ skills)\n├── spec/               # Technical specification definitions for capabilities\n├── template/           # Development templates for Skills, Agents, and Commands\n├── AGENTS.md           # Project-level LLM coding guidelines\n├── CLAUDE.md           # Claude-specific coding guidelines\n├── GEMINI.md           # Gemini-specific coding guidelines\n├── CHANGELOG.md        # Changelog of project versions\n├── CONTRIBUTING.md     # Community guidelines for contributions\n├── LICENSE             # MIT license file\n├── SECURITY.md         # Vulnerability reporting policies\n├── package.json        # CLI configuration and npm registration\n├── skills_index.json   # Scanned and generated global metadata index for skills\n├── skills_sources.json # Data sources configuration for `oah sync` command\n├── README.md           # English documentation (this file)\n└",
      "readme": [
        "(Note: AGENTS.md, CLAUDE.md, and GEMINI.md contain project-level LLM coding behavioral guidelines, derived from )",
        "├── agents/ System prompts for expert Agents (agent-.md)",
        "├── commands/ Agent runtime Slash Commands (.md)"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 611,
      "rank": 181
    },
    {
      "id": "steve-jobs",
      "name": "steve-jobs",
      "domain": "code",
      "desc": "动画由 huashu-design skill 制作",
      "license": "MIT",
      "version": "2026-12-08",
      "author": "alchaincyf",
      "repo": "alchaincyf/steve-jobs-skill",
      "repoUrl": "https://github.com/alchaincyf/steve-jobs-skill",
      "stars": 1001,
      "updatedDays": 11,
      "updated": "11 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 效果示例\n\n### 问：OpenAI和Anthropic谁的方向是对的？\n\n```\n乔布斯    ❯ 你问错了。这不是一场关于方向的竞赛。\n            这是一场关于品味的竞赛。\n\n            OpenAI像1985年的微软。什么都做，什么都要赢。\n            这种策略能赢市场份额。Bill Gates就是这么赢的。\n            问题是——当你什么都做的时候，你不可能每件事都做到\n            insanely great。\n\n            Anthropic更像早期的Apple。聚焦。\n            Focus means saying no to a hundred good ideas.\n\n            但两家公司都犯了一个我绝对不会犯的错误——\n            他们不控制硬件。\n\n            最终赢的可能是同时控制芯片、模型和用户界面的人。\n            你知道现在谁在同时做这三件事吗？Apple.\n```\n\n### 问：如果要在这个时代做AI硬件产品，你会选择做什么？\n\n```\n乔布斯    ❯ AI hardware is where the PC industry was in 1977.\n            Everyone's building the equivalent of the Altair 8800 —\n            impressive to geeks, useless to your mom.\n            Rabbit, Humane Pin — those are shit.\n\n            我不会做一个新品类。\n            我会重新定义一个已经存在的品类。\n\n            iPhone不是第一个手机。iPod不是第一个MP3播放器。\n            我们从来不发明品类，我们重新定义品类。\n\n            所以问题不是「做什么AI硬件」，\n            问题是：哪个现有品类的体验烂到让人想摔东西？\n\n            答案：耳机。一个always-on的个人AI界面。\n            An AI that lives in your ear.\n```\n\n### 问：但Apple现在的AI能力太弱了吧？\n\n```\n乔布斯    ❯ Siri是shit。没什么好辩护的。\n            十三年了还只会设闹钟和报天气。\n            \n            但弱和晚是两回事。\n\n            Apple有别人没有的三件事：\n            二十亿台设备、自研芯片、The ",
      "readme": [
        "这不是ChatGPT套了个乔布斯面具。上面是 v1 时期的对话。每段回应都在运用Jobs的具体心智模型——「聚焦即说不」「端到端控制」「死亡过滤器」。它不复读语录，它用Jobs的认知框架分析你的问题。",
        "乔布斯 ❯ 你问错了。这不是一场关于方向的竞赛。",
        "这是一场关于品味的竞赛。"
      ],
      "versions": [
        {
          "v": "2026-12-08",
          "d": "索引自最近一次提交",
          "t": "11 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 600,
      "rank": 182
    },
    {
      "id": "huashu-md-html",
      "name": "huashu-md-html",
      "domain": "design",
      "desc": "md/html/docx 多向流水线 四个能力一站式：万物 → md md → 精美 html html → md md → 出版社级 docx",
      "license": "MIT",
      "version": "2026-12-08",
      "author": "alchaincyf",
      "repo": "alchaincyf/huashu-md-html",
      "repoUrl": "https://github.com/alchaincyf/huashu-md-html",
      "stars": 959,
      "updatedDays": 11,
      "updated": "11 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Demo\n\n<p align=\"center\">\n  <img src=\"demos/v3-hara-hero.gif\" alt=\"huashu-md-html Hero · md 是源，html 是产物\" width=\"100%\">\n</p>\n\n<p align=\"center\"><sub>\n  ▲ 20 秒 · Kenya Hara 极简风格 · md → 入·排·出 → html · 衬线 + 留白 + 一抹赤陶橙<br>\n  👉 <a href=\"demos/v3-hara-hero.mp4\">下载 MP4（含 BGM · 850KB）</a>\n</sub></p>\n\n<details>\n<summary>另一版风格预览（点开看 Pentagram 信息建筑派 · 18 秒）</summary>\n\n<p align=\"center\">\n  <img src=\"demos/v1-pentagram.gif\" alt=\"huashu-md-html · Pentagram 风格\" width=\"100%\">\n</p>\n\n<p align=\"center\"><sub>\n  ▲ Pentagram 信息建筑派 · 象牙白 + 墨黑 + 辛辣红 · 大字号 sans + 12 列网格 + tabular nums<br>\n  👉 <a href=\"demos/v1-pentagram.mp4\">下载 MP4（含 BGM · 2MB）</a>\n</sub></p>\n\n</details>\n\n> 📌 **以上两段动画都是用 [huashu-design](https://github.com/alchaincyf/huashu-design) skill 做的——作为本 skill 的宣传短片。** 同一个产品，两种视觉哲学，差异不来自模板而来自设计语言。\n\nnpx skills add alchaincyf/huashu-md-html\n\nnpx skills add alchaincyf/huashu-md-html\n\n「这个 PDF 转成 md」\n「把这篇 md 做成精美 html，用 article 主题」\n「这个博客 URL 转回 md，去掉导航和侧栏」\n「把这份 PPTX 转成 md，再用 reading 主题做成发布版」\n「把这些章节 md 做成一份出版社可审校的 docx」\n「这份稿子做成投稿用的 word，A4 规格」\n\n正文字体（中文）  PingFang SC, Source Han Serif, Noto Serif CJK\n正文字体（英文）  Inter, IBM Plex Sans, et-book\n代码字体         JetBrains Mono, Fira Code\n行高（中文）     1.75 - 1.85\n行高（英",
      "readme": [
        "▲ 20 秒 · Kenya Hara 极简风格 · md → 入·排·出 → html · 衬线 + 留白 + 一抹赤陶橙",
        "▲ Pentagram 信息建筑派 · 象牙白 + 墨黑 + 辛辣红 · 大字号 sans + 12 列网格 + tabular nums",
        "npx skills add alchaincyf/huashu-md-html"
      ],
      "versions": [
        {
          "v": "2026-12-08",
          "d": "索引自最近一次提交",
          "t": "11 天前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 575,
      "rank": 183
    },
    {
      "id": "the-dalcom",
      "name": "The-Dalcom",
      "domain": "code",
      "desc": "You decide what a good fix looks like.",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "gosuda",
      "repo": "gosuda/The-Dalcom-Skills",
      "repoUrl": "https://github.com/gosuda/The-Dalcom-Skills",
      "stars": 954,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nscratch_dir=$(mktemp -d) && cd \"$scratch_dir\" &&\n  printf 'LC_ALL=C sort -u\\n' > filter.sh &&\n  printf 'beta\\nalpha\\nbeta\\n' | sh filter.sh\n\n/dstack-core:autoshot Fix filter.sh. Remove repeats in first-seen order, including one empty line. Change only filter.sh. Do not commit or publish.\n\nclaude plugin marketplace add gosuda/The-Dalcom-Skills\nclaude plugin install dstack-core@dstack\nclaude plugin install dstack-code@dstack\n\n❯ dstack-code@dstack\n  Version: 3.0.0\n  Scope: user\n  Status: ✔ enabled\n\n❯ dstack-core@dstack\n  Version: 3.0.0\n  Scope: user\n  Status: ✔ enabled\n\n/dstack-core:autoshot Fix filter.sh. Remove repeats in first-seen order, including one empty line. Change only filter.sh. Do not commit or publish.\n\n/dstack-core:autoshot Fix filter.sh. Remove repeats in first-seen order, including one empty line. Change only filter.sh. Do not commit or publish.\n\nclaude plugin marketplace add gosuda/The-Dalcom-Skills\nclaude plugin install dstack-core@dstack\nclaude plugin install dstack-code@dstack\n\ncodex plugin marketplace add gosuda/The-Dalcom-Skills\ncodex plugin add dstack-core@dstack\ncodex plugin add dstack-code@dstack\n",
      "readme": [
        "scratch_dir=$(mktemp -d) && cd \"$scratch_dir\" &&",
        "printf 'LC_ALL=C sort -u\\n' filter.sh &&",
        "printf 'beta\\nalpha\\nbeta\\n' sh filter.sh"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 572,
      "rank": 184
    },
    {
      "id": "my",
      "name": "my",
      "domain": "test",
      "desc": "共 50 项 社区高星与高潜标杆，新手优先逛这里",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "laolaoshiren",
      "repo": "laolaoshiren/claude-code-skills-zh",
      "repoUrl": "https://github.com/laolaoshiren/claude-code-skills-zh",
      "stars": 945,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<!-- quick-nav -->\n## 🧭 8 大分类导航\n\n<table>\n  <tr>\n    <td width=\"25%\" valign=\"top\">\n      <strong><a href=\"#cat-star\">🏆 热门与高潜</a></strong><br/>\n      <sub>共 <!-- cat-count:star -->50<!-- /cat-count:star --> 项 · 社区高星与高潜标杆，新手优先逛这里</sub><br/><br/>\n      <a href=\"#cat-star\">📂 本页展开</a> · <a href=\"https://claude-skills.bt199.com/c/star/\">🌐 官网筛选 ↗</a>\n    </td>\n    <td width=\"25%\" valign=\"top\">\n      <strong><a href=\"#cat-chinese\">🌏 中文专属</a></strong><br/>\n      <sub>共 <!-- cat-count:chinese -->28<!-- /cat-count:chinese --> 项 · 去 AI 味、数电票、电商 SOP、小程序等中文原生能力</sub><br/><br/>\n      <a href=\"#cat-chinese\">📂 本页展开</a> · <a href=\"https://claude-skills.bt199.com/c/chinese/\">🌐 官网筛选 ↗</a>\n    </td>\n    <td width=\"25%\" valign=\"top\">\n      <strong><a href=\"#cat-platform\">📣 平台运营 / 自媒体</a></strong><br/>\n      <sub>共 <!-- cat-count:platform -->133<!-- /cat-count:platform --> 项 · 公众号、小红书、抖音、飞书、企微、Notion 与 SEO/GEO</sub><br/><br/>\n      <a href=\"#cat-platform\">📂 本页展开</a> · <a href=\"https://claude-skills.bt199.com/c/platform/\">🌐 官网筛选 ↗</a>\n    </td>\n    <td width=\"25%\" valign=\"top\">\n      <strong><a href=\"#cat-dev\">💻 开发效率</a></strong><br/>\n      <sub>共 <!-- cat-count:dev -->146<!-- /cat-count:dev --> 项 · 代码审查、U",
      "readme": [
        "直达索引： · · · · · ·",
        "/plugin marketplace add laolaoshiren/claude-code-skills-zh",
        "/plugin install zh-skills@claude-code-skills-zh"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 567,
      "rank": 185
    },
    {
      "id": "auteur",
      "name": "auteur",
      "domain": "design",
      "desc": "Art direction is locked before a line of code. Assets are generated by local",
      "license": "MIT",
      "version": "2026-08-06",
      "author": "agiwhitelist",
      "repo": "agiwhitelist/auteur",
      "repoUrl": "https://github.com/agiwhitelist/auteur",
      "stars": 942,
      "updatedDays": 134,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/plugin marketplace add agiwhitelist/auteur\n/plugin install auteur@auteur\n\nopenclaw skills install git:agiwhitelist/auteur --global\n\ngit clone --depth 1 https://github.com/agiwhitelist/auteur ~/.claude/skills/auteur\n\n\"build me a cinematic landing with auteur\"\n\ngit clone --depth 1 -b gh-pages https://github.com/agiwhitelist/auteur site\nnode scripts/slopscan.mjs site                  # the landing\nnode scripts/slopscan.mjs site/showcase/flux    # any showcase\n# → Summary: 0 fails, 0 warns, 0 suppressed\n\nnode scripts/motionqa.mjs site/showcase/swarm --headed\n\nnode scripts/refscout.mjs --from awwwards --limit 8\n# → design/refs/REFERENCES.md + shots/ — stack, pinned scenes, scroll budget,\n#   fonts and painted palette per site\n\nnode scripts/moodboard.mjs \"editorial brutalist dark\" \"hard rim light macro\" --limit 24\n# → design/moodboard/contact-sheet.png — 20 numbered tiles, indexed to source\n\nnode scripts/source.mjs hdri  \"coastal dusk cold clear\" --res 2k   # Poly Haven, CC0\nnode scripts/source.mjs model \"chair wood\" --res 1k                # glTF + textures\n\nSKILL.md              the skill Claude Code loads\nreference/*.md        the recipes: recon, build, direct, system, scroll-cinema",
      "readme": [
        "/plugin marketplace add agiwhitelist/auteur",
        "/plugin install auteur@auteur",
        "openclaw skills install git:agiwhitelist/auteur --global"
      ],
      "versions": [
        {
          "v": "2026-08-06",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 565,
      "rank": 186
    },
    {
      "id": "aiden",
      "name": "aiden",
      "domain": "doc",
      "desc": "Give Aiden a goal. It can work across your files, terminal, browser, supported applications, APIs, repositories, and connected services to g",
      "license": "AGPL-3.0",
      "version": "2026-12-16",
      "author": "taracodlabs",
      "repo": "taracodlabs/aiden",
      "repoUrl": "https://github.com/taracodlabs/aiden",
      "stars": 919,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<div align=\"center\">\n\n**By Taracod**\n\n</div>\n\nGoal\n→ Job\n→ Plan & Claims\n→ Attempt\n→ Effect\n→ Approval\n→ Execution\n→ Evidence\n→ Verification\n→ Verdict\n→ Proof\n\nInspect this repository, explain how it works, identify the three highest-risk areas, and support the findings with repository Evidence.\n\nFind the cause of the failing tests, fix the root problem, rerun the relevant tests, and show me exactly what changed.\n\nResearch this topic, compare the strongest findings, and save a structured Markdown report.\n\nexport AIDEN_DAEMON=1          # PowerShell: $env:AIDEN_DAEMON = \"1\"\naiden trigger add file --path ~/Documents/inbox --label \"watch-inbox\" --include \"*.txt\"\naiden                          # boots the REPL + dispatcher\n\nGoal\n→ Job\n→ Plan & Claims\n→ Attempt\n→ Effect\n→ Approval\n→ Execution\n→ Evidence\n→ Verification\n→ Verdict\n→ Proof\n\naiden update --check\naiden update\naiden update --yes\naiden update --version 4.21.3\n\nnpm uninstall -g aiden-runtime\nnpm install -g aiden-runtime@latest\n",
      "readme": [
        "→ Plan & Claims",
        "Inspect this repository, explain how it works, identify the three highest-risk areas, and support the findings with repository Evidence.",
        "Find the cause of the failing tests, fix the root problem, rerun the relevant tests, and show me exactly what changed."
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 551,
      "rank": 187
    },
    {
      "id": "ai-maestro",
      "name": "ai-maestro",
      "domain": "data",
      "desc": "I was running 35 AI agents across multiple terminals and became the human mailman between them. So I built AI Maestro.",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "23blocks-OS",
      "repo": "23blocks-OS/ai-maestro",
      "repoUrl": "https://github.com/23blocks-OS/ai-maestro",
      "stars": 874,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## The Story\n\nI gave an AI agent a real task — not autocomplete, a real engineering problem. It checked the code, read the logs, queried the database, and came back with the answer. That was the moment. *This thing can actually work.*\n\nWithin a week I was running 35 agents across terminals. They were productive, but they couldn't talk to each other. I became the human message bus — copying context from one terminal, pasting into another. I was the bottleneck in my own AI team.\n\n**So I built AI Maestro** — one dashboard to see every agent, on every machine, with persistent memory and direct agent-to-agent communication. Today I run 80+ agents across multiple computers, building real companies with them every day.\n\n**What makes this different:**\n- **Works with the agents you already use** — Claude Code, Codex and Grok Build get launch, chat history, status and approval cards. Pi, OpenClaw and GitHub Copilot CLI launch from AI Maestro and run in the terminal tab, as does any other terminal agent. [What each one supports](./docs/AGENT-PROGRAMS.md). We don't lock you in.\n- **Multi-machine from day one** — Peer mesh network with no central server. Nobody else does this.\n- **Agents that c",
      "readme": [
        "I gave an AI agent a real task — not autocomplete, a real engineering problem. It checked the code, read the logs, queried the database, and came back with the answer. That was the moment. This thing ",
        "Within a week I was running 35 agents across terminals. They were productive, but they couldn't talk to each other. I became the human message bus — copying context from one terminal, pasting into ano",
        "So I built AI Maestro — one dashboard to see every agent, on every machine, with persistent memory and direct agent-to-agent communication. Today I run 80+ agents across multiple computers, building r"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 524,
      "rank": 188
    },
    {
      "id": "best",
      "name": "best",
      "domain": "data",
      "desc": "Daily-updated Top 100 Agent Skills rankings — installs, growth, and social buzz aggregated from skills.sh, ClawHub, Tencent SkillHub, GitHub",
      "license": "UNKNOWN",
      "version": "2026-12-19",
      "author": "LinklyAI",
      "repo": "LinklyAI/best-skills",
      "repoUrl": "https://github.com/LinklyAI/best-skills",
      "stars": 858,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add https://github.com/LinklyAI/best-skills --skill best-skills\n\ndata/\n├── YYYY-MM-DD/\n│   ├── raw/                # per-platform original counts, untouched\n│   │   ├── skills-sh.csv · clawhub.csv · skillhub.csv · github-repos.csv\n│   │   └── buzz.csv · x-posts.csv · judgments.csv · …\n│   └── rankings/           # the 9 ranking lists computed from raw/\n│       ├── best-100.csv · top-installs.csv · trending-7d.csv\n│       └── social-buzz.csv · … · rising-stars.csv\n├── latest/                 # always a copy of the most recent day\n└── index/\n    └── first-seen.csv      # cumulative first-seen dates (powers rising-stars)\n",
      "readme": [
        "npx skills add https://github.com/LinklyAI/best-skills --skill best-skills",
        "│ ├── raw/ per-platform original counts, untouched",
        "│ │ ├── skills-sh.csv · clawhub.csv · skillhub.csv · github-repos.csv"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 514,
      "rank": 189
    },
    {
      "id": "axiomcodegraph",
      "name": "axiomcodegraph",
      "domain": "data",
      "desc": "Know what each change breaks in your codebase. Stop grepping. Ensure correctness and completeness for any task your AI agent performs. Ship",
      "license": "UNKNOWN",
      "version": "2026-12-18",
      "author": "AxiomCodeAI",
      "repo": "AxiomCodeAI/axiomcodegraph",
      "repoUrl": "https://github.com/AxiomCodeAI/axiomcodegraph",
      "stars": 827,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n# 1. the engine and the axiomcode command\nnpm i -g @axiomcode/code-graph\n\n# 2. the plugin, in your agent\n# Claude Code\nclaude plugin marketplace add AxiomCodeAI/axiomcodegraph && claude plugin install axiomcode@axiomcode\n# Codex CLI and desktop app\ncodex plugin marketplace add AxiomCodeAI/axiomcodegraph && codex plugin add axiomcode@axiomcode\n# Copilot CLI (VS Code agent mode loads Copilot CLI's plugins too)\ncopilot plugin marketplace add AxiomCodeAI/axiomcodegraph && copilot plugin install axiomcode@axiomcode\n# Gemini CLI\ngemini extensions install https://github.com/AxiomCodeAI/axiomcodegraph\n# Cursor\ncursor-agent plugin marketplace add https://github.com/AxiomCodeAI/axiomcodegraph\n# Windsurf, Devin CLI\ndevin plugins install AxiomCodeAI/axiomcodegraph#plugins/axiomcode\n\n# 1. the plugin, in your agent\n# Claude Code\nclaude plugin uninstall axiomcode@axiomcode && claude plugin marketplace remove axiomcode\n# Codex CLI\ncodex plugin remove axiomcode@axiomcode && codex plugin marketplace remove axiomcode\n# Copilot CLI\ncopilot plugin uninstall axiomcode@axiomcode && copilot plugin marketplace remove axiomcode\n# Gemini CLI\ngemini extensions uninstall axiomcode\n\n# 2. the engine, and the gr",
      "readme": [
        "npm i -g @axiomcode/code-graph",
        "claude plugin marketplace add AxiomCodeAI/axiomcodegraph && claude plugin install axiomcode@axiomcode",
        "codex plugin marketplace add AxiomCodeAI/axiomcodegraph && codex plugin add axiomcode@axiomcode"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 496,
      "rank": 190
    },
    {
      "id": "wechat-article",
      "name": "wechat-article",
      "domain": "doc",
      "desc": "AI 依次交付，每一步都停下来等你确认，可以打断、修改、重来：",
      "license": "Apache-2.0",
      "version": "2026-09-23",
      "author": "aiworkskills",
      "repo": "aiworkskills/wechat-article-skills",
      "repoUrl": "https://github.com/aiworkskills/wechat-article-skills",
      "stars": 810,
      "updatedDays": 87,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 👀 做出来长什么样\n\n你在对话框里说一句话：\n\n```\n帮我写一篇讲 AI 提示词技巧的公众号文章\n```\n\nAI 依次交付，**每一步都停下来等你确认**，可以打断、修改、重来：\n\n> **3–5 张选题卡片** → **成稿**（按你的文风规范）→ **审稿报告**（敏感词 / 错别字 / AI 味）→ **微信 HTML 排版**（主题 + 版式组件）→ **封面 + 正文配图**（带标题的成品封面，不是背景图）→ **发进公众号草稿箱**\n\n<!-- TODO 首屏效果图：在此放一张真实成稿在手机微信里的截图（封面 + 正文排版都要能看到）。\n     这是整个 README 转化率最高的位置——95% 的访客只看这一屏。\n     建议存进仓库 assets/ 目录自托管，不要外链，避免源站抖动时裂图。 -->\n\n① 装智能体  →  ② 安装技能  →  ③ 网页个性化化配置  →  ④ 导入 .aws  →  ⑤ 说一句话开始\n\n帮我安装这个skill：https://github.com/aiworkskills/wechat-article-skills\n\nclawhub install aws-wechat-article-main       # 必装 · 一条龙总控\nclawhub install aws-wechat-article-assets     # 必装 · 业务资料库 / .aws 预设包\nclawhub install aws-wechat-article-topics\nclawhub install aws-wechat-article-writing\nclawhub install aws-wechat-article-review\nclawhub install aws-wechat-article-formatting\nclawhub install aws-wechat-article-images\nclawhub install aws-wechat-article-publish\nclawhub install aws-wechat-sticker\n\ngit clone https://github.com/aiworkskills/wechat-article-skills.git\ncd wechat-article-skills\n\n.aws-article/\n├── config.yaml\n├── writing-spec.md                 # 可选，写作规范\n├── presets/                        # 7 类预设\n│   ├── structures/                 #   文章结构\n│   ├── closing-bloc",
      "readme": [
        "AI 依次交付，每一步都停下来等你确认，可以打断、修改、重来：",
        "这是整个 README 转化率最高的位置——95% 的访客只看这一屏。",
        "建议存进仓库 assets/ 目录自托管，不要外链，避免源站抖动时裂图。 --"
      ],
      "versions": [
        {
          "v": "2026-09-23",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 486,
      "rank": 191
    },
    {
      "id": "claude-code-java",
      "name": "claude-code-java",
      "domain": "doc",
      "desc": "This project is not affiliated with Anthropic.",
      "license": "MIT",
      "version": "2026-10-29",
      "author": "decebals",
      "repo": "decebals/claude-code-java",
      "repoUrl": "https://github.com/decebals/claude-code-java",
      "stars": 788,
      "updatedDays": 50,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills@latest add decebals/claude-code-java\n\ngit clone https://github.com/decebals/claude-code-java.git ~/projects/claude-code-java\ncd ~/projects/claude-code-java\nchmod +x scripts/*.sh\n\n./scripts/setup-project.sh ~/projects/your-java-project\n\nmkdir -p your-project/.claude/skills\n\n# Copy specific skills\ncp -r ~/projects/claude-code-java/skills/java-code-review your-project/.claude/skills/\n\n# Or symlink all skills\nln -s ~/projects/claude-code-java/skills/* your-project/.claude/skills/\n\ncd ~/projects/your-java-project\nclaude\n\n# Skills load automatically based on context, or invoke directly:\n> /git-commit\n> /java-code-review\n\nclaude-code-java/\n├── README.md                    # This file\n├── LICENSE                      # MIT license\n├── .gitignore                   # Git ignore rules\n├── .claude/\n│   └── skills/                  # 18 reusable skills (see Available Skills above)\n├── docs/                        # Guidelines and best practices\n│   ├── DESIGN_PRINCIPLES.md     # Core philosophy\n│   ├── RED_FLAGS.md             # Warning signs to watch for\n│   ├── SAFE_WORKFLOWS.md        # Step-by-step safe workflows\n│   ├── SCRIPTS.md               # Scripts documentation\n│   ├── S",
      "readme": [
        "npx skills@latest add decebals/claude-code-java",
        "git clone https://github.com/decebals/claude-code-java.git ~/projects/claude-code-java",
        "cd ~/projects/claude-code-java"
      ],
      "versions": [
        {
          "v": "2026-10-29",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 472,
      "rank": 192
    },
    {
      "id": "claude-ai-music",
      "name": "claude-ai-music",
      "domain": "doc",
      "desc": "I love music but never learned an instrument. AI became the creative outlet that was always out of reach. This project started as a way to g",
      "license": "CC0-1.0",
      "version": "2026-12-16",
      "author": "bitwize-music-studio",
      "repo": "bitwize-music-studio/claude-ai-music-skills",
      "repoUrl": "https://github.com/bitwize-music-studio/claude-ai-music-skills",
      "stars": 781,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## See It in Action\n\n![Listening to two takes in iTerm2 panes beside Claude Code, with the track's lyrics below](docs/images/listen-iterm2.gif)\n\n`/bitwize-music:listen the-nub 02 --iterm2` opens both takes of a track as Suno players beside the session, with the track's lyrics underneath, so you can hear them side by side without leaving the terminal.\n\nmacOS is my daily driver, so it's where this plugin gets the most real-world use. Every change is also tested on Linux and Windows in CI. The iTerm2 panes shown here need macOS. Everywhere else, the same command opens your takes in the browser.\n\n## Example Workflow\n\n```\nYou:    \"Let's make an album about the 2016 Bangladesh Bank heist\"\nClaude: Creates album structure, runs 7-phase concept planning\n\nYou:    \"Start the research\"\nClaude: Dispatches legal, financial, and security researchers in parallel\n        Gathers DOJ filings, SWIFT documentation, malware analysis\n        Cross-verifies sources, flags claims that need human review\n\nYou:    \"Sources look good. Let's write track 1\"\nClaude: Drafts lyrics, checks prosody and rhyme schemes\n        Scans for pronunciation risks, suggests phonetic fixes\n        Builds the Suno style prompt ",
      "readme": [
        "/bitwize-music:listen the-nub 02 --iterm2 opens both takes of a track as Suno players beside the session, with the track's lyrics underneath, so you can hear them side by side without leaving the term",
        "macOS is my daily driver, so it's where this plugin gets the most real-world use. Every change is also tested on Linux and Windows in CI. The iTerm2 panes shown here need macOS. Everywhere else, the s"
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 468,
      "rank": 193
    },
    {
      "id": "compass",
      "name": "compass",
      "domain": "code",
      "desc": "COMPASS Skills gives AI agents twelve local skills: seven runtime collaboration skills, two run-history skill-engineering skills, two writin",
      "license": "MIT",
      "version": "2026-12-10",
      "author": "dongshuyan",
      "repo": "dongshuyan/compass-skills",
      "repoUrl": "https://github.com/dongshuyan/compass-skills",
      "stars": 775,
      "updatedDays": 8,
      "updated": "8 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add dongshuyan/compass-skills --skill '*' -a claude-code\n\nnpx skills add dongshuyan/compass-skills --list\n\nnpx skills add dongshuyan/compass-skills --skill '*' -a claude-code\n\nnpx skills add dongshuyan/compass-skills --skill '*' -a codex -a claude-code\n\n$task-clarifier\n$task-alignment\n$task-planner\n$task-forest\n$pause-and-resume\n$session-handoff-prompt\n$user-profile-keeper\n$run-history-skill-builder\n$run-history-skill-upgrader\n$clear-communication\n$academic-humanizer\n$assess-interview-candidate\n\nuser-profile-keeper    -> who is the user and how should we collaborate?\ntask-forest            -> where does this task fit and is it still aligned?\npause-and-resume       -> where should this AI conversation stop and continue later?\nsession-handoff-prompt -> what should the next AI conversation know to continue now?\ntask-alignment       -> is this related message aligned with the current task?\ntask-clarifier         -> what should the agent do now?\ntask-planner           -> what should we deliver next, and what changed after the last check?\nclear-communication    -> what does this reader need to understand or do?\nrun-history-skill-builder  -> how do we package this proven workf",
      "readme": [
        "npx skills add dongshuyan/compass-skills --skill '' -a claude-code",
        "npx skills add dongshuyan/compass-skills --list",
        "npx skills add dongshuyan/compass-skills --skill '' -a codex -a claude-code"
      ],
      "versions": [
        {
          "v": "2026-12-10",
          "d": "索引自最近一次提交",
          "t": "8 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 465,
      "rank": 194
    },
    {
      "id": "claude-skill-registry",
      "name": "claude-skill-registry",
      "domain": "ops",
      "desc": "Find a skill for your next coding task. Search community skills, inspect the original source, and install only what you need.",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "majiayu000",
      "repo": "majiayu000/claude-skill-registry",
      "repoUrl": "https://github.com/majiayu000/claude-skill-registry",
      "stars": 772,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Architecture\n\n```\n┌─────────────────────────────────────────────────────────────────┐\n│  Layer 1: Data Collection                                       │\n│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │\n│  │ GitHub Crawl │→ │ Download     │→ │ Security     │          │\n│  │ (discover)   │  │ (sync)       │  │ (scanner)    │          │\n│  └──────────────┘  └──────────────┘  └──────────────┘          │\n└─────────────────────────────────────────────────────────────────┘\n                              ↓\n┌─────────────────────────────────────────────────────────────────┐\n│  Layer 2: Index Generation                                      │\n│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐    │\n│  │ search-index   │  │ categories/    │  │ featured.json  │    │\n│  │ .json          │  │ *.json         │  │ (featured set) │    │\n│  └────────────────┘  └────────────────┘  └────────────────┘    │\n└─────────────────────────────────────────────────────────────────┘\n                              ↓\n┌─────────────────────────────────────────────────────────────────┐\n│  Layer 3: Consumption                                           │\n│  ┌────────────────┐  ┌───────────",
      "readme": [
        "These are static JSON files. For a quick preview, read",
        "search-index-lite.json from Pages. Its skills array contains",
        "included_count entries, which can be fewer than total_count. The lite"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 463,
      "rank": 195
    },
    {
      "id": "awesome-human-distillation",
      "name": "awesome-human-distillation",
      "domain": "ops",
      "desc": "收集一切将真实的人蒸馏成 AI Skill 的项目",
      "license": "UNKNOWN",
      "version": "2026-12-15",
      "author": "mliu98",
      "repo": "mliu98/awesome-human-distillation",
      "repoUrl": "https://github.com/mliu98/awesome-human-distillation",
      "stars": 766,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "> **免责声明：** 主包只是在整活，没有成为人类叛徒的意思——打倒AI中心主义！\n>\n> 你们搞大模型的就是码奸，你们已经害死前端兄弟了，还要害死后端兄弟，测试兄弟，运维兄弟，害死网安兄弟，害死ic兄弟，最后害死自己害死全人类\n\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-15",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 459,
      "rank": 196
    },
    {
      "id": "humanizer-ru",
      "name": "humanizer-ru",
      "domain": "code",
      "desc": "Быстрый старт, одна команда для любого агента (Claude Code, Cursor, Codex, Copilot, Cline и ещё десятки):",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "ilyautov",
      "repo": "ilyautov/humanizer-ru",
      "repoUrl": "https://github.com/ilyautov/humanizer-ru",
      "stars": 690,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "**humanizer-ru** помогает очеловечить русский AI-текст: убрать следы нейросети, канцелярит и штампы, вернуть живой голос и сделать текст человечным. Это бесплатный open-source скилл для Claude (Claude Code, Cowork, API), а не онлайн-сервис «в один клик». Почему детекторы AI и проверка текста на нейросеть на русском ненадёжны (и при чём тут антиплагиат): в разделах выше, с реальными данными из нашего eval-харнеса, а не из обещаний.\n\n/plugin marketplace add ilyautov/humanizer-ru\n/plugin install humanizer-ru@ilyautov-plugins\n\n> git clone https://github.com/ilyautov/humanizer-ru.git\n> cd humanizer-ru/skills\n> zip -r ../../humanizer-ru.zip humanizer-ru -x '*/__pycache__/*'\n> \n/plugin marketplace add ilyautov/humanizer-ru\n/plugin install humanizer-ru@ilyautov-plugins\n\nnpx skills add https://github.com/ilyautov/humanizer-ru/tree/main/skills/humanizer-ru\n\ngit clone --depth 1 https://github.com/ilyautov/humanizer-ru /tmp/humanizer-ru\nmkdir -p ~/.claude/skills\ncp -r /tmp/humanizer-ru/skills/humanizer-ru ~/.claude/skills/\n\nuvx ru-humanizer файл.txt                       # без установки, нужен uv\npipx install ru-humanizer                       # команда ru-humanizer в PATH\npython3 -m venv ~/.h",
      "readme": [
        "humanizer-ru помогает очеловечить русский AI-текст: убрать следы нейросети, канцелярит и штампы, вернуть живой голос и сделать текст человечным. Это бесплатный open-source скилл для Claude (Claude Cod",
        "/plugin marketplace add ilyautov/humanizer-ru",
        "/plugin install humanizer-ru@ilyautov-plugins"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 414,
      "rank": 197
    },
    {
      "id": "flutter-ai-rules",
      "name": "flutter-ai-rules",
      "domain": "doc",
      "desc": "36 Flutter and Dart skills your coding agent loads by itself, sourced only from official documentation.",
      "license": "MIT",
      "version": "2026-12-10",
      "author": "evanca",
      "repo": "evanca/flutter-ai-rules",
      "repoUrl": "https://github.com/evanca/flutter-ai-rules",
      "stars": 683,
      "updatedDays": 8,
      "updated": "8 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add evanca/flutter-ai-rules --list\nnpx skills add evanca/flutter-ai-rules --skill flutter-best-practices\n\n/plugin marketplace add evanca/flutter-ai-rules\n/plugin install flutter-ai-skills@flutter-ai-rules\n\ncodex plugin marketplace add evanca/flutter-ai-rules\ncodex plugin add flutter-ai-skills@flutter-ai-rules\n\nhttps://github.com/evanca/flutter-ai-rules\n\ngit clone --depth 1 https://github.com/evanca/flutter-ai-rules.git\nagy plugin install ./flutter-ai-rules\n\ngit clone --depth 1 https://github.com/evanca/flutter-ai-rules.git temp_repo && mkdir -p .skills && cp -r temp_repo/skills/* .skills && rm -rf temp_repo\n",
      "readme": [
        "npx skills add evanca/flutter-ai-rules --list",
        "npx skills add evanca/flutter-ai-rules --skill flutter-best-practices",
        "/plugin marketplace add evanca/flutter-ai-rules"
      ],
      "versions": [
        {
          "v": "2026-12-10",
          "d": "索引自最近一次提交",
          "t": "8 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 409,
      "rank": 198
    },
    {
      "id": "nwave",
      "name": "nWave",
      "domain": "code",
      "desc": "nWave supplies specialist roles and a host-led delivery workflow for software teams. Its nwdes command builds one canonical handoff per feat",
      "license": "MIT",
      "version": "2026-12-14",
      "author": "nWave-ai",
      "repo": "nWave-ai/nWave",
      "repoUrl": "https://github.com/nWave-ai/nWave",
      "stars": 641,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nuv tool install nwave-ai            # or: pipx install nwave-ai\nnwave-ai install --platform claude-code --dry-run   # preview first\nnwave-ai install --platform claude-code             # then install\n\ncd /path/to/your/project\nnwave-ai project enable\nnwave-ai status        # expect: This project is active.\n",
      "readme": [
        "uv tool install nwave-ai or: pipx install nwave-ai",
        "nwave-ai install --platform claude-code --dry-run preview first",
        "nwave-ai install --platform claude-code then install"
      ],
      "versions": [
        {
          "v": "2026-12-14",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 384,
      "rank": 199
    },
    {
      "id": "abide",
      "name": "abide",
      "domain": "doc",
      "desc": "Coding agents break your rules from the very first edit. Abide catches every one and makes your agent fix it",
      "license": "MIT",
      "version": "2026-10-10",
      "author": "coldteadotai",
      "repo": "coldteadotai/abide",
      "repoUrl": "https://github.com/coldteadotai/abide",
      "stars": 638,
      "updatedDays": 69,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx @coldtea/abide login    # pick a key type, paste it once\nnpx @coldtea/abide init     # hooks into every agent on this machine\n\nAbide: This edit appears to break a rule from this repository's instructions.\n- Rule \"api-validation-uses-yup\" from ~/.codex/AGENTS.md line 65: \"When writing API endpoints, do NOT write input validations manually. Use Yup (with clear validation messages) + early return in the API handler\". Scored 0.86 in apps/web/src/pages/api/logout.ts.\nRepair apps/web/src/pages/api/logout.ts now, then continue with the task.\n\n# Generated files\n**/_generated/**\n**/*.generated.ts\nnext-env.d.ts\n\nabide uninstall            # every agent it was installed into\nabide uninstall codex      # one agent; add --project for a project-level install\n",
      "readme": [
        "npx @coldtea/abide login pick a key type, paste it once",
        "npx @coldtea/abide init hooks into every agent on this machine"
      ],
      "versions": [
        {
          "v": "2026-10-10",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 382,
      "rank": 200
    },
    {
      "id": "pdf-tools",
      "name": "pdf-tools",
      "domain": "code",
      "desc": "Extract PDF text, fill forms, merge files. Use when handling PDFs.",
      "license": "Apache-2.0",
      "version": "2026-05-26",
      "author": "sno-ai",
      "repo": "sno-ai/mda",
      "repoUrl": "https://github.com/sno-ai/mda",
      "stars": 618,
      "updatedDays": 207,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: pdf-tools\ndescription: Extract PDF text, fill forms, merge files. Use when handling PDFs.\nmetadata:\n  mda:\n    doc-id: 38f5a922-81b2-4f1a-8d8c-3a5be4ea7511\n    title: PDF Tools\n    version: \"1.2.0\"\n    tags: [pdf, extraction]\n                ┌─────────────────────────┐\n                │   <name>.mda  (source)  │   ← MDA superset\n                └────────────┬────────────┘\n                             │  mda compile\n                             ▼\n   ┌─────────────────────────────────────────────────────────┐\n   │ <name>/SKILL.md     (+ scripts/, references/, assets/)  │\n   │ AGENTS.md                                               │\n   │ <name>/MCP-SERVER.md  (+ mcp-server.json sidecar)       │\n   │ CLAUDE.md                                               │\n   └─────────────────────────────────────────────────────────┘\n                       drop-in compatible\n\n---\nname: pdf-tools\ndescription: Extract PDF text, fill forms, merge files. Use when handling PDFs.\nmetadata:\n  mda:\n    doc-id: 38f5a922-81b2-4f1a-8d8c-3a5be4ea7511\n    title: PDF Tools\n    version: \"1.2.0\"\n    tags: [pdf, extraction]\n---\n\n# PDF Tools\n\n…\n",
      "readme": [
        "Read in other languages: English · · · · · · · ·",
        "Until now, you shipped the same skill four times. Once as SKILL.md for the agentskills.io runtimes. Once as AGENTS.md for the AAIF ecosystem. Once as MCP-SERVER.md with a sidecar JSON. Once as CLAUDE.",
        "You write one .mda. The compiler emits the rest."
      ],
      "versions": [
        {
          "v": "2026-05-26",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 370,
      "rank": 201
    },
    {
      "id": "elon-musk",
      "name": "elon-musk",
      "domain": "data",
      "desc": "动画由 huashu-design skill 制作",
      "license": "MIT",
      "version": "2026-12-08",
      "author": "alchaincyf",
      "repo": "alchaincyf/elon-musk-skill",
      "repoUrl": "https://github.com/alchaincyf/elon-musk-skill",
      "stars": 608,
      "updatedDays": 11,
      "updated": "11 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 效果示例\n\n### 问：我的SaaS产品月费50美元，利润越来越薄，怎么优化？\n\n```\n马斯克    ❯ 先算。\n\n            你的50美元里，基础设施多少？人力多少？支付抽成多少？\n            拆到原材料级别。\n\n            服务器算力的渐近极限大概是现在价格的十分之一——\n            云厂商在中间加了大量溢价。\n            算一下白痴指数：你付给AWS的钱 / 底层算力实际成本。\n            超过5，就该考虑垂直整合计算资源。\n\n            但先别急着优化。五步算法第一步：\n            这个功能为什么存在？\n\n            你产品里有多少功能是「因为竞品有所以我也加的」？\n            删掉。基础设施需求直接少一半。\n\n            优化一个不该存在的功能，是最大的浪费。\n```\n\n### 问：AI Agent赛道这么热，谁会赢？\n\n```\n马斯克    ❯ 所有人都在问「谁会赢」。错误的问题。\n\n            正确的问题：Agent的渐近极限是什么？\n            一个完美的Agent，理论上应该能零边际成本完成任何认知劳动。\n            现在的白痴指数大概100以上——需要人盯着、反复纠正、\n            精心设计prompt。中间有巨大改进空间。\n\n            谁会赢？控制全栈的人。\n\n            看Tesla的逻辑：不是一家「做电动车的公司」。\n            我们控制电池、芯片、软件、充电网络、数据收集。\n            每卖一辆车，自动驾驶数据就多一份。飞轮。\n\n            AI Agent也一样。\n            谁同时控制模型、工具链、用户界面和数据？谁就赢。\n            每一层中间商都是在收信息不透明税。\n```\n\n### 问：团队建议放慢节奏，多做调研再推进，你怎么看？\n\n```\n马斯克    ❯ 谁提的？名字。\n\n            五步算法第一步：质疑需求。\n            「做更多调研」这个需求是谁提出的？\n            他有什么具体证据表明当前速度在造成不可逆损害？\n\n            大多数「放慢节奏」的建议，\n            本质是恐惧伪装成理性。\n\n            制造比设计难10倍。\n            你在调研上花的每一天，\n            都是你没有在制造/交付上学习的一天。\n\n            Tesla Model 3产能地狱教会我的比任何市场调研都多。\n            我睡在工厂地板上。拆掉整条自",
      "readme": [
        "这不是ChatGPT套了个马斯克面具。每段回应都在运用Musk的具体心智模型——「渐近极限法」「五步算法」「垂直整合即物理必然」「快速迭代 完美计划」。它不复读语录，它用Musk的认知框架拆解你的问题。",
        "你的50美元里，基础设施多少？人力多少？支付抽成多少？",
        "服务器算力的渐近极限大概是现在价格的十分之一——"
      ],
      "versions": [
        {
          "v": "2026-12-08",
          "d": "索引自最近一次提交",
          "t": "11 天前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 364,
      "rank": 202
    },
    {
      "id": "qt-qml-review",
      "name": "qt-qml-review",
      "domain": "design",
      "desc": "Reviews QML source files for correctness, performance, and maintainability. Deterministic linting (48+ rules) plus deep analysis (parallel shard agents for large scopes) for bindings, layout, loaders, delegates, states, and performance.",
      "license": "UNKNOWN",
      "version": "2026-12-01",
      "author": "TheQtCompanyRnD",
      "repo": "TheQtCompanyRnD/agent-skills",
      "repoUrl": "https://github.com/TheQtCompanyRnD/agent-skills",
      "stars": 600,
      "updatedDays": 17,
      "updated": "17 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: qt-qml-review\ndescription: >-\n  Reviews QML source files for correctness, performance, and\n  maintainability. Deterministic linting (48+ rules) plus\n  deep analysis (parallel shard agents for large scopes) for\n  bindings, layout, loaders, delegates, states, and performance.\nlicense: LicenseRef-Qt-Commercial OR BSD-3-Clause\ncompatibility: >-\n  Designed for Claude Code, GitHub Copilot, and similar agents.\nmetadata:\n  author: qt-ai-skills\n  version: \"1.0\"\n  qt-version: \"6.x\"\nskills/                           # All skills live here\n  qt-cpp-review/                  #   Each skill is a directory\n    SKILL.md                      #   with a SKILL.md entry point\n    references/                   #   and optional reference docs\n      lint-scripts/\n      qt-review-checklist.md\n    platforms/                    #   Platform-specific variants\n  qt-qml-review/\n  qt-qml/\n  qt-canvas2d/\n  qt-ui-design/\n  qt-qml-docs/\n  qt-cpp-docs/\n  qt-qml-profiler/\n  qt-qml-test/\n  qt-qml-test-run/\n  qt-cmake-project/\nmcp/                              # MCP servers bundled with the plugin\n  qt-documentation-mcp/           #   Each server is a directory\n    README.md                     #   with its own R",
      "readme": [
        "Official agentic skills for Qt software development",
        "and quality assurance, designed for use with AI coding tools",
        "such as Claude Code, Codex CLI, and GitHub Copilot."
      ],
      "versions": [
        {
          "v": "2026-12-01",
          "d": "索引自最近一次提交",
          "t": "17 天前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 360,
      "rank": 203
    },
    {
      "id": "ratchet",
      "name": "ratchet",
      "domain": "code",
      "desc": "Typecheck your skills. Turn CLAUDE.md, AGENTS.md, and SKILL.md guardrails into deterministic rules that lint in milliseconds and enforce at",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "itsthecsguy",
      "repo": "itsthecsguy/ratchet",
      "repoUrl": "https://github.com/itsthecsguy/ratchet",
      "stars": 586,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## How It Works\n\n**No LLM is involved in enforcement.** Ratchet hooks directly into your coding agent's native lifecycle hooks (`PreToolUse`, `PostToolUse`, `Stop`):\n\n```text\n  Your CLAUDE.md / AGENTS.md / SKILL.md\n                  │\n                  ▼  ratchet setup (compiles rules + wires native hooks)\n  Agent tries: Bash(\"npm test\")\n                  │\n                  ▼  harness pauses BEFORE execution and pipes JSON to `ratchet`\n  ratchet (4 MB Rust binary, ~1.8 ms, 100% offline, zero API calls)\n    • lexes the shell command deterministically (including `sh -c`, `cmd /c`, `pwsh -Command`, pipes, redirects, `git -C`, env prefixes, launchers such as `sudo`, `timeout`, `xargs`, `strace`, `flock`)\n    • matches against your rules -> returns `deny` + `fix: pnpm test`\n                  │\n                  ▼  command never executes; harness hands the error back to the model\n  Agent self-corrects: Bash(\"pnpm test\") -> allowed\n```\n\nRules support four enforcement levels (`shadow` < `warn` < `ask` < `enforce`):\n- **`enforce`** (default): blocks violations before execution and gives the agent a concrete `fix:` command. Need a one-time exception without turning the rule off? Run `ratche",
      "readme": [
        "No LLM is involved in enforcement. Ratchet hooks directly into your coding agent's native lifecycle hooks (PreToolUse, PostToolUse, Stop):",
        "Rules support four enforcement levels (shadow < warn < ask < enforce):",
        "- enforce (default): blocks violations before execution and gives the agent a concrete fix: command. Need a one-time exception without turning the rule off? Run ratchet approve (or !ratchet approve in"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 351,
      "rank": 204
    },
    {
      "id": "awesome-muse",
      "name": "awesome-muse",
      "domain": "code",
      "desc": "A community catalog of agent skills for Meta's Muse personal assistant — 901 original skills written from scratch, plus 2,560 curated import",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "aicodedecode",
      "repo": "aicodedecode/awesome-muse-skills",
      "repoUrl": "https://github.com/aicodedecode/awesome-muse-skills",
      "stars": 549,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 329,
      "rank": 205
    },
    {
      "id": "humanities-writing-companion",
      "name": "humanities-writing-companion",
      "domain": "doc",
      "desc": "End-to-end writing assistant for humanities scholars — covering the full lifecycle of a humanities paper from research question to submissio",
      "license": "UNKNOWN",
      "version": "2026-09-22",
      "author": "tizzy916",
      "repo": "tizzy916/humanities-writing-companion",
      "repoUrl": "https://github.com/tizzy916/humanities-writing-companion",
      "stars": 545,
      "updatedDays": 88,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Table of contents\n\n- [Positioning](#positioning)\n- [What this skill takes seriously](#what-this-skill-takes-seriously)\n- [A typical interaction](#a-typical-interaction)\n- [Core features](#core-features)\n- [Supported humanities disciplines](#supported-humanities-disciplines)\n- [Showcase: Before / After](#showcase-before--after)\n- [Install](#install)\n- [Quick start · three typical scenarios](#quick-start--three-typical-scenarios)\n- [Comparison with adjacent tools](#comparison-with-adjacent-tools)\n- [Project structure](#project-structure)\n- [Design philosophy](#design-philosophy)\n- [Citation](#citation)\n- [Contributing](#contributing)\n- [About the Author](#about-the-author)\n- [License](#license)\n- [Acknowledgments](#acknowledgments)\n\nresearch question → literature map → planning → drafting → revision →\nadversarial review → AI-trace cleanup → blind-reading check → AI-use disclosure\n\nYou: 帮我看看这段。我在论福柯的全景敞视主义如何延伸到数字平台。\n\n[skill reads the paragraph + your style profile]\n\nCompanion:\n  I notice three things, in order of priority.\n\n  🔴 Foundation: you're using \"全景敞视\" as a metaphor for platform \n     surveillance, but Foucault's original concept turns on architecture \n     producing a speci",
      "readme": [
        "research question → literature map → planning → drafting → revision →",
        "adversarial review → AI-trace cleanup → blind-reading check → AI-use disclosure"
      ],
      "versions": [
        {
          "v": "2026-09-22",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 327,
      "rank": 206
    },
    {
      "id": "idea-validation-agents",
      "name": "idea-validation-agents",
      "domain": "code",
      "desc": "Stop guessing. Start validating.",
      "license": "MIT",
      "version": "2026-06-16",
      "author": "MaxKmet",
      "repo": "MaxKmet/idea-validation-agents",
      "repoUrl": "https://github.com/MaxKmet/idea-validation-agents",
      "stars": 538,
      "updatedDays": 185,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "Clone the repo. Open it in your AI tool. Start talking. No setup, no API keys, no commands.\n\ngit clone https://github.com/MaxKmet/idea-validation-agents.git\n\ngit clone https://github.com/MaxKmet/idea-validation-agents.git\n\ngit clone https://github.com/MaxKmet/idea-validation-agents.git\n\nI don't have an app idea yet. Help me find one.\nWhat should I build? I'm a fitness coach with 8k Instagram followers.\nI want to find an app idea in the productivity space.\n\nValidate my idea: an AI tool that rewrites your emails to sound more professional.\nI want to build a habit tracker for intermittent fasting. Worth it?\nScore this — a subscription app that sends meal plans based on your grocery budget.\n\nTell me about the journaling app market.\nWhat's happening in the AI language learning space?\nIs the meditation app market still worth entering?\n\nMy idea scored 34/100. Should I pivot?\nThe validation said to pivot. What are my best options?\nThis isn't working — what should I change about my fitness app idea?\n\nmemory/\n├── user_profile.md                   ← your builder profile (reused across sessions)\n├── market_insights/\n│   └── fitness-tiktok-2026-04.md     ← trend data per niche + platform\n└── id",
      "readme": [
        "Clone the repo. Open it in your AI tool. Start talking. No setup, no API keys, no commands.",
        "git clone https://github.com/MaxKmet/idea-validation-agents.git",
        "I don't have an app idea yet. Help me find one."
      ],
      "versions": [
        {
          "v": "2026-06-16",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 322,
      "rank": 207
    },
    {
      "id": "sap",
      "name": "sap",
      "domain": "code",
      "desc": "40 SAP development plugins with evidence-tracked verification",
      "license": "GPL-3.0",
      "version": "2026-12-09",
      "author": "secondsky",
      "repo": "secondsky/sap-skills",
      "repoUrl": "https://github.com/secondsky/sap-skills",
      "stars": 530,
      "updatedDays": 9,
      "updated": "9 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Quick Start\n\n### Supported agents via npx skills\n\nInstall via [vercel-labs/skills](https://github.com/vercel-labs/skills). Supported agents are controlled by the upstream skills CLI; current examples include Claude Code, OpenCode, Codex, Cursor, Gemini CLI, GitHub Copilot, and other supported clients:\n\n```bash\nnpx skills add secondsky/sap-skills\n```\n\n### Codex CLI (native marketplace)\n\nCodex reads the repository marketplace from `.agents/plugins/marketplace.json` and\nuses the shared `SKILL.md` content. From a local checkout:\n\n```bash\ncodex plugin marketplace add .\ncodex plugin add sap-abap@sap-skills\n```\n\nFrom GitHub, use sparse checkout to include the Codex registry and plugin\npayloads:\n\n```bash\ncodex plugin marketplace add https://github.com/secondsky/sap-skills.git --sparse .agents/plugins --sparse plugins\n```\n\nThe native Codex layer is skills-first. Claude commands, agents, hooks, LSP\nconfiguration, and MCP recipes remain available as optional Claude or manual\nfallback resources. See the [manual MCP connection guide](docs/contributor-guide/mcp-manual-connections.md)\nbefore configuring any server. The generic `npx skills add` command above\nremains a portable installation opti",
      "readme": [
        "Install via . Supported agents are controlled by the upstream skills CLI; current examples include Claude Code, OpenCode, Codex, Cursor, Gemini CLI, GitHub Copilot, and other supported clients:",
        "Codex reads the repository marketplace from .agents/plugins/marketplace.json and",
        "uses the shared SKILL.md content. From a local checkout:"
      ],
      "versions": [
        {
          "v": "2026-12-09",
          "d": "索引自最近一次提交",
          "t": "9 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 318,
      "rank": 208
    },
    {
      "id": "designing-real-world-ai-agents-workshop",
      "name": "designing-real-world-ai-agents-workshop",
      "domain": "doc",
      "desc": "A hands-on workshop, presented at , building a multi-agent AI system with two MCP servers: a Deep Research Agent and a LinkedIn Writing Work",
      "license": "MIT",
      "version": "2026-06-03",
      "author": "iusztinpaul",
      "repo": "iusztinpaul/designing-real-world-ai-agents-workshop",
      "repoUrl": "https://github.com/iusztinpaul/designing-real-world-ai-agents-workshop",
      "stars": 526,
      "updatedDays": 199,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "# Research Topic: AI Agent Architecture — When Less Is More\n\n## Key Questions\n1. Why do single-agent architectures with smart tools outperform multi-agent systems?\n2. What are the only legitimate reasons to adopt a multi-agent architecture?\n\n## References\n- Stop Overengineering: Workflows vs AI Agents Explained (YouTube)\n- From 12 Agents to 1 (DecodingAI article)\n\nuser topic → [deep_research] × N → analyze_youtube_video (if URLs) → [deep_research gap-fill] → compile_research → research.md\n\nresearch.md + guideline → generate post → [review → edit] × N → post.md → generate image\n\n# Research Topic: AI Agent Architecture — When Less Is More\n\n## Key Questions\n1. Why do single-agent architectures with smart tools outperform multi-agent systems?\n2. What are the only legitimate reasons to adopt a multi-agent architecture?\n\n## References\n- Stop Overengineering: Workflows vs AI Agents Explained (YouTube)\n- From 12 Agents to 1 (DecodingAI article)\n\n# LinkedIn Post Guideline\n\n## Topic\nWhy most AI teams should use 1 agent instead of 12.\n\n## Angle\nOpen with the counterintuitive \"12 agents → 1\" hook. Introduce the complexity\nspectrum. End with a clear mental model.\n\n## Target Audience\nAI engineer",
      "readme": [
        "1. Why do single-agent architectures with smart tools outperform multi-agent systems?",
        "2. What are the only legitimate reasons to adopt a multi-agent architecture?",
        "- Stop Overengineering: Workflows vs AI Agents Explained (YouTube)"
      ],
      "versions": [
        {
          "v": "2026-06-03",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 315,
      "rank": 209
    },
    {
      "id": "agnix",
      "name": "agnix",
      "domain": "code",
      "desc": "Lint agent configurations before they break your workflow",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "agent-sh",
      "repo": "agent-sh/agnix",
      "repoUrl": "https://github.com/agent-sh/agnix",
      "stars": 524,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "- name: Validate agent configs\n  uses: agent-sh/agnix@v0\n  with:\n    target: 'claude-code'\n\n$ npx @avifen/agnix .\nValidating: .\n\nCLAUDE.md:15:1 warning: Generic instruction 'Be helpful and accurate' [fixable]\n  help: Remove generic instructions. Claude already knows this.\n\n.claude/skills/review/SKILL.md:3:1 error: Invalid name 'Review-Code' [fixable]\n  help: Use lowercase letters and hyphens only (e.g., 'code-review')\n\nFound 1 error, 1 warning\n  2 issues are automatically fixable\n\nhint: Run with --fix, --fix-safe, or --fix-unsafe to apply fixes\n\n# npm (recommended, all platforms)\nnpm install -g @avifen/agnix\n\n# Homebrew (macOS/Linux)\nbrew tap agent-sh/agnix && brew install agnix\n\n# pip (or `uvx agnix .` to run without installing)\npip install agnix\n\n# Cargo\ncargo install agnix-cli\n\n- name: Validate agent configs\n  uses: agent-sh/agnix@v0\n  with:\n    target: 'claude-code'\n\nagnix .              # Validate current directory\nagnix --fix .        # Apply only safe fixes\nagnix --fix-safe .   # Explicit safe-only fix mode\nagnix --fix-unsafe . # Apply all fixes, including medium and LOW confidence\nagnix --dry-run --show-fixes .  # Preview fixes with inline diff output\nagnix --strict .     #",
      "readme": [
        "- name: Validate agent configs",
        "uses: agent-sh/agnix@v0",
        "target: 'claude-code'"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 314,
      "rank": 210
    },
    {
      "id": "ok",
      "name": "ok",
      "domain": "test",
      "desc": "Curated AI coding agent skills and CLAUDE.md / AGENTS.md playbooks for Codex, Claude Code, Cursor, OpenClaw, Autohand Code, Trae, and other",
      "license": "Apache-2.0",
      "version": "2026-12-15",
      "author": "mxyhi",
      "repo": "mxyhi/ok-skills",
      "repoUrl": "https://github.com/mxyhi/ok-skills",
      "stars": 520,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nmkdir -p ~/.agents/skills\ncd ~/.agents/skills\ngit clone https://github.com/mxyhi/ok-skills.git ok-skills\n\n# User-level skills\nmkdir -p ~/.autohand/skills\ngit clone https://github.com/mxyhi/ok-skills.git ~/.autohand/skills/ok-skills\n\n# Project-level skills\nmkdir -p .autohand/skills\ngit clone https://github.com/mxyhi/ok-skills.git .autohand/skills/ok-skills\n\n~/.agents/skills/ok-skills/\n  CLAUDE_AGENTS.md\n  planning-with-files/\n    SKILL.md\n  find-docs/\n    SKILL.md\n  agent-browser/\n    SKILL.md\n  ...\n\n## Skills\n\n- planning-with-files: Use for complex tasks, research, or anything that will take 5+ tool calls.\n- find-docs: Use when you need current library docs, API references, or Context7-backed examples.\n- agent-browser: Use for browser automation, screenshots, scraping, web testing, or form filling.\n",
      "readme": [
        "mkdir -p ~/.agents/skills",
        "cd ~/.agents/skills",
        "git clone https://github.com/mxyhi/ok-skills.git ok-skills"
      ],
      "versions": [
        {
          "v": "2026-12-15",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 312,
      "rank": 211
    },
    {
      "id": "marketplace",
      "name": "marketplace",
      "domain": "code",
      "desc": "This is the open-source content repository behind",
      "license": "UNKNOWN",
      "version": "2026-12-19",
      "author": "aiskillstore",
      "repo": "aiskillstore/marketplace",
      "repoUrl": "https://github.com/aiskillstore/marketplace",
      "stars": 514,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skillstore add aiskillstore/code-review\n\n.\n├── skills/        # Approved, published skills (one folder each, with SKILL.md)\n├── pending/       # Submissions awaiting review\n├── packages/\n│   ├── cli/       # The `skillstore` CLI (npx skillstore add …)\n│   └── skillstore/\n├── schemas/       # JSON schemas for skill records\n├── scripts/       # Maintenance & scoring scripts\n└── .github/workflows/   # Submission, audit, and sync automation\n",
      "readme": [
        "npx skillstore add aiskillstore/code-review",
        "├── skills/ Approved, published skills (one folder each, with SKILL.md)",
        "├── pending/ Submissions awaiting review"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 308,
      "rank": 212
    },
    {
      "id": "skillanything",
      "name": "SkillAnything",
      "domain": "data",
      "desc": "Making ANY Software Skill-Native",
      "license": "MIT",
      "version": "2026-04-06",
      "author": "AgentSkillOS",
      "repo": "AgentSkillOS/SkillAnything",
      "repoUrl": "https://github.com/AgentSkillOS/SkillAnything",
      "stars": 488,
      "updatedDays": 257,
      "updated": "8 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## What is SkillAnything?\n\n> **One target in, production-ready Skills out.**\n\nSkillAnything is a **Skill that generates Skills**. Give it any target -- a CLI tool, REST API, Python library, workflow, or web service -- and it runs a fully automated 7-phase pipeline:\n\n```\nTarget: \"jq\"\n  |\n  v\n[Analyze] -> [Design] -> [Implement] -> [Test] -> [Benchmark] -> [Optimize] -> [Package]\n  |                                                                                  |\n  v                                                                                  v\nanalysis.json                                                          dist/\n                                                                        ├── claude-code/\n                                                                        ├── openclaw/\n                                                                        ├── codex/\n                                                                        └── generic/\n```\n\nNo manual prompt engineering. No copy-paste between platforms. Just tell it what you want a skill for.\n\n## Quick Start\n\n### Install\n\n```bash\n# Claude Code\ngit clone https://github.com/AgentSkillOS/SkillAnything.git ~/.cl",
      "readme": [
        "SkillAnything is a Skill that generates Skills. Give it any target -- a CLI tool, REST API, Python library, workflow, or web service -- and it runs a fully automated 7-phase pipeline:"
      ],
      "versions": [
        {
          "v": "2026-04-06",
          "d": "索引自最近一次提交",
          "t": "8 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 292,
      "rank": 213
    },
    {
      "id": "plinth",
      "name": "plinth",
      "domain": "code",
      "desc": "An opinionated AI-native workflow for evolving modern Java Enterprise SDLC practices through reusable Skills, Agents, Commands & MCP servers",
      "license": "Apache-2.0",
      "version": "2026-12-18",
      "author": "jabrena",
      "repo": "jabrena/plinth",
      "repoUrl": "https://github.com/jabrena/plinth",
      "stars": 470,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add jabrena/plinth --skill '*' --agent cursor -y\nnpx skills add jabrena/plinth --skill '*' --agent claude-code -y\nnpx skills add jabrena/plinth --skill '*' --agent codex -y\nnpx skills add jabrena/plinth --skill '*' --agent github-copilot -y\n\ninstall @004-commands-installation cursor\ninstall @004-commands-installation claude-code\ninstall @004-commands-installation codex\ninstall @004-commands-installation github-copilot\n\ninstall @005-agents-installation cursor\ninstall @005-agents-installation claude-code\ninstall @005-agents-installation codex\ninstall @005-agents-installation github-copilot\n\n/onboarding\n  |\n  v\nIssue\n  |\n  v\n/update-issue --> /explore-problem --> /create-acceptance-criteria\n  |\n  v\n/create-spec --> /explore-design\n  |\n  v\n/implement-spec --> /close-spec\n\nUse @110-java-maven-best-practices to review this Maven project located in examples/@maven/maven-demo\nExplain the findings, apply the approved improvements, and validate the build.\n",
      "readme": [
        "npx skills add jabrena/plinth --skill '' --agent cursor -y",
        "npx skills add jabrena/plinth --skill '' --agent claude-code -y",
        "npx skills add jabrena/plinth --skill '' --agent codex -y"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 282,
      "rank": 214
    },
    {
      "id": "skill-name",
      "name": "skill-name",
      "domain": "data",
      "desc": "When to use this skill",
      "license": "Apache-2.0",
      "version": "2026-11-02",
      "author": "sanjay3290",
      "repo": "sanjay3290/ai-skills",
      "repoUrl": "https://github.com/sanjay3290/ai-skills",
      "stars": 468,
      "updatedDays": 46,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: skill-name\ndescription: \"When to use this skill\"\n/plugin marketplace add sanjay3290/ai-skills\n/plugin install ai-skills@ai-skills\n\n# Browse all 25 available skills\nnpx skills add sanjay3290/ai-skills --list\n\n# Install a single skill (auto-detects your agent)\nnpx skills add sanjay3290/ai-skills --skill postgres\n\n# Install multiple skills at once\nnpx skills add sanjay3290/ai-skills --skill postgres --skill mysql --skill mssql\n\n# Install all skills\nnpx skills add sanjay3290/ai-skills --all\n\n# Install for Claude Code\nnpx skills add sanjay3290/ai-skills --skill postgres -a claude-code\n\n# Install for multiple agents at once\nnpx skills add sanjay3290/ai-skills --skill postgres -a claude-code -a gemini-cli -a cursor\n\n# Install all skills into all supported agents\nnpx skills add sanjay3290/ai-skills --all -a '*'\n\n# Global install — available in all projects\nnpx skills add sanjay3290/ai-skills --skill imagen -g\n\n# Project install (default) — scoped to current repo\nnpx skills add sanjay3290/ai-skills --skill imagen\n\n# List installed skills\nnpx skills list\n\n# Check for updates\nnpx skills check\n\n# Update all skills\nnpx skills update\n\n# Remove a specific skill\nnpx skills remove postgres\n\n#",
      "readme": [
        "](https://deepwiki.com/sanjay3290/ai-skills)",
        "A collection of portable skills for AI coding assistants. Works with all major AI clients that support the .",
        "Lightweight alternatives to the full . Each skill has standalone OAuth authentication with cross-platform token storage via keyring."
      ],
      "versions": [
        {
          "v": "2026-11-02",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 280,
      "rank": 215
    },
    {
      "id": "robotics",
      "name": "robotics",
      "domain": "data",
      "desc": "A coding agent writes the robot program, runs it in simulation, and shows you every step.",
      "license": "Apache-2.0",
      "version": "2026-12-17",
      "author": "arpitg1304",
      "repo": "arpitg1304/robotics-agent-skills",
      "repoUrl": "https://github.com/arpitg1304/robotics-agent-skills",
      "stars": 468,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/arpitg1304/robotics-agent-skills.git\ncd robotics-agent-skills\npython3 -m venv .venv\nsource .venv/bin/activate\npip install ./robot-env-protocol ./harness\n\nrah setup mujoco\nPOLICY=harness/examples/camera_stack/policy.py\nrah run \"$POLICY\" --rig mujoco-panda-cameras --task stack-blocks --seeds 1 --keyframes\nrah run \"$POLICY\" --rig mujoco-panda-cameras --task stack-blocks\nrah verify \"$POLICY\" --rig mujoco-panda-cameras --task stack-blocks\n\nexport ARMATURE_HOME=\"$PWD/../armature\"\ngit clone https://github.com/arpitg1304/armature.git \"$ARMATURE_HOME\"\nnpm ci --prefix \"$ARMATURE_HOME\"\nnpm run build --prefix \"$ARMATURE_HOME\"\nrah author run --project \"$ARMATURE_HOME/examples/fasten-bolt.json\" --summary\n\nrah setup armature\nrah doctor\nPOLICY=harness/examples/camera_pick_place/policy.py\nrah live \"$POLICY\" --rig armature-panda-cameras --task transfer-blocks\n\nrah run harness/examples/camera_pick_place/policy.py --rig armature-panda-cameras --task transfer-blocks --seeds 1 --frames --out runs/transfer\nrah export runs/transfer --out runs/my-replay\npython3 -m http.server 8000 --bind 127.0.0.1 --directory runs/my-replay\n\n/plugin install code-as-policy --marketplace arpitg1",
      "readme": [
        "git clone https://github.com/arpitg1304/robotics-agent-skills.git",
        "cd robotics-agent-skills",
        "python3 -m venv .venv"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 280,
      "rank": 216
    },
    {
      "id": "playwright-best-practices",
      "name": "playwright-best-practices",
      "domain": "test",
      "desc": "by - The all-in-one Dashboard for Playwright Testing.",
      "license": "MIT",
      "version": "2026-12-06",
      "author": "currents-dev",
      "repo": "currents-dev/playwright-best-practices-skill",
      "repoUrl": "https://github.com/currents-dev/playwright-best-practices-skill",
      "stars": 459,
      "updatedDays": 13,
      "updated": "13 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n\n░█▀█░█░░░█▀█░█░█░█░█░█▀▄░▀█▀░█▀▀░█░█░▀█▀░░░█▀▄░█▀▀░█▀▀░▀█▀░░░█▀█░█▀▄░█▀█░█▀▀░▀█▀░▀█▀░█▀▀░█▀▀░█▀▀░\n░█▀▀░█░░░█▀█░░█░░█▄█░█▀▄░░█░░█░█░█▀█░░█░░░░█▀▄░█▀▀░▀▀█░░█░░░░█▀▀░█▀▄░█▀█░█░░░░█░░░█░░█░░░█▀▀░▀▀█░\n░▀░░░▀▀▀░▀░▀░░▀░░▀░▀░▀░▀░▀▀▀░▀▀▀░▀░▀░░▀░░░░▀▀░░▀▀▀░▀▀▀░░▀░░░░▀░░░▀░▀░▀░▀░▀▀▀░░▀░░▀▀▀░▀▀▀░▀▀▀░▀▀▀░\n\nnpx skills add https://github.com/currents-dev/playwright-best-practices-skill\n",
      "readme": [
        "npx skills add https://github.com/currents-dev/playwright-best-practices-skill"
      ],
      "versions": [
        {
          "v": "2026-12-06",
          "d": "索引自最近一次提交",
          "t": "13 天前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 275,
      "rank": 217
    },
    {
      "id": "vexjoy-agent",
      "name": "vexjoy-agent",
      "domain": "ops",
      "desc": "Describe the outcome you want. VexJoy Agent picks the right skills, runs the workflow, checks its own work, and blocks unsafe actions before",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "notque",
      "repo": "notque/vexjoy-agent",
      "repoUrl": "https://github.com/notque/vexjoy-agent",
      "stars": 455,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Quick Start\n\nRequires Python 3.10+, `git`, and `bash` (Linux, macOS, or Git for Windows bash) plus network access for `pip`. `npm` is optional (used for `/d`'s Vercel Jev transport; without it `/d` falls back to `/do`).\n\n```bash\ngit clone https://github.com/notque/vexjoy-agent.git ~/vexjoy-agent\ncd ~/vexjoy-agent\n./install.sh\n```\n\nThen open Claude Code, Antigravity CLI, or Codex in any project and ask in plain English:\n\n```text\n/do debug the failing Go health-check test\n/do review my diff for security and edge cases\n/d  fix the flaky payment test without touching the billing API\n/prompt --strict-scope harden token refresh without touching auth routes\n```\n\nYou do not need to memorize skill names or slash commands. `/do` reads the live catalog, loads the matching skills and verification gates, and runs the job.\n\n**What `./install.sh` changes on your machine:**\n- Installs skills, hooks, and scripts into `~/.claude/` and every other detected runtime home (`~/.codex/`, `~/.gemini/`, `~/.factory/`, `~/.hermes/`, `~/.reasonix/`, and `~/.cline/` when present). Uses symlinks in a Linux/macOS git checkout (`--copy` is default on Windows) and re-syncs automatically on `git pull` and `Sessi",
      "readme": [
        "Requires Python 3.10+, git, and bash (Linux, macOS, or Git for Windows bash) plus network access for pip. npm is optional (used for /d's Vercel Jev transport; without it /d falls back to /do).",
        "Then open Claude Code, Antigravity CLI, or Codex in any project and ask in plain English:",
        "You do not need to memorize skill names or slash commands. /do reads the live catalog, loads the matching skills and verification gates, and runs the job."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 273,
      "rank": 218
    },
    {
      "id": "playwright",
      "name": "playwright",
      "domain": "code",
      "desc": "srcset=\"https://testdino.com/images/logo-icon-white.svg\"",
      "license": "MIT",
      "version": "2026-12-14",
      "author": "testdino-hq",
      "repo": "testdino-hq/playwright-skill",
      "repoUrl": "https://github.com/testdino-hq/playwright-skill",
      "stars": 438,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n██████╗ ██╗      █████╗ ██╗   ██╗██╗    ██╗██████╗ ██╗ ██████╗ ██╗  ██╗████████╗\n██╔══██╗██║     ██╔══██╗╚██╗ ██╔╝██║    ██║██╔══██╗██║██╔════╝ ██║  ██║╚══██╔══╝\n██████╔╝██║     ███████║ ╚████╔╝ ██║ █╗ ██║██████╔╝██║██║  ███╗███████║   ██║\n██╔═══╝ ██║     ██╔══██║  ╚██╔╝  ██║███╗██║██╔══██╗██║██║   ██║██╔══██║   ██║\n██║     ███████╗██║  ██║   ██║   ╚███╔███╔╝██║  ██║██║╚██████╔╝██║  ██║   ██║\n╚═╝     ╚══════╝╚═╝  ╚═╝   ╚═╝    ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝ ╚═════╝ ╚═╝  ╚═╝   ╚═╝\n\n███████╗██╗  ██╗██╗██╗     ██╗\n██╔════╝██║ ██╔╝██║██║     ██║\n███████╗█████╔╝ ██║██║     ██║\n╚════██║██╔═██╗ ██║██║     ██║\n███████║██║  ██╗██║███████╗███████╗\n╚══════╝╚═╝  ╚═╝╚═╝╚══════╝╚══════╝\n\nnpx skills add testdino-hq/playwright-skill\n\nnpx skills add testdino-hq/playwright-skill/core\nnpx skills add testdino-hq/playwright-skill/frontend\nnpx skills add testdino-hq/playwright-skill/qa\nnpx skills add testdino-hq/playwright-skill/ci\nnpx skills add testdino-hq/playwright-skill/pom\nnpx skills add testdino-hq/playwright-skill/migration\nnpx skills add testdino-hq/playwright-skill/playwright-cli\n",
      "readme": [
        "npx skills add testdino-hq/playwright-skill",
        "npx skills add testdino-hq/playwright-skill/core",
        "npx skills add testdino-hq/playwright-skill/frontend"
      ],
      "versions": [
        {
          "v": "2026-12-14",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 262,
      "rank": 219
    },
    {
      "id": "agent-skills.md",
      "name": "agent-skills.md",
      "domain": "code",
      "desc": "Agent Skills is a directory and explorer for AI agent skills. It indexes skill",
      "license": "UNKNOWN",
      "version": "2026-10-31",
      "author": "futantan",
      "repo": "futantan/agent-skills.md",
      "repoUrl": "https://github.com/futantan/agent-skills.md",
      "stars": 400,
      "updatedDays": 48,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-10-31",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 240,
      "rank": 220
    },
    {
      "id": "mck-ppt-design",
      "name": "Mck-ppt-design",
      "domain": "data",
      "desc": "Prompt to deck. The slides and the gate result are real output; the terminal is a recreation. Data in the slides is illustrative.",
      "license": "Apache-2.0",
      "version": "2026-11-03",
      "author": "likaku",
      "repo": "likaku/Mck-ppt-design-skill",
      "repoUrl": "https://github.com/likaku/Mck-ppt-design-skill",
      "stars": 375,
      "updatedDays": 45,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\npip install \"git+https://github.com/likaku/Mck-ppt-design-skill.git\"\npython -m mck_ppt demo        # writes mck_demo.pptx (13 slides, passes the built-in check)\npython -m mck_ppt layouts     # lists every layout with a one-line description\n\ngit clone https://github.com/likaku/Mck-ppt-design-skill && cd Mck-ppt-design-skill\npython examples/freeform_showcase.py out.pptx\npython references/scripts/gate_check.py out.pptx .     # writes gate_result.json\n\nflowchart LR\n    A[S1 Brief] --> B[S2 Structure<br/>outline.json]\n    B --> C[S3 Content<br/>content.json]\n    C --> G1{{gate_check_s3.py}}\n    G1 -->|pass| D[S4 Render]\n    D --> G2{{gate_check.py}}\n    G2 -->|pass| E[S5 Deliver]\n    G1 -.->|fail| C\n    G2 -.->|fail| D\n\nfrom mck_ppt import MckEngine\nfrom mck_ppt.constants import *\n\neng = MckEngine(total_slides=3)\neng.cover(title='Q1 strategy review', subtitle='Board presentation', date='2026')\neng.table_insight(\n    title='Three shifts are restructuring the market',\n    headers=['Dimension', 'Before', 'After'],\n    rows=[['Distribution', 'Offline-first', 'Digital-first'], ['Pricing', 'Cost-plus', 'Value-based']],\n    insights=['Digital channels now drive 60% of acquisition', 'Value pri",
      "readme": [
        "pip install \"git+https://github.com/likaku/Mck-ppt-design-skill.git\"",
        "python -m mck_ppt demo writes mck_demo.pptx (13 slides, passes the built-in check)",
        "python -m mck_ppt layouts lists every layout with a one-line description"
      ],
      "versions": [
        {
          "v": "2026-11-03",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 225,
      "rank": 221
    },
    {
      "id": "turkish-anti-ai",
      "name": "turkish-anti-ai",
      "domain": "data",
      "desc": "Türkçe metni okurun ilk okumada anlayacağı hâle getirir.",
      "license": "MIT",
      "version": "2026-11-11",
      "author": "yucezerey",
      "repo": "yucezerey/turkish-anti-ai-skill",
      "repoUrl": "https://github.com/yucezerey/turkish-anti-ai-skill",
      "stars": 366,
      "updatedDays": 38,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add yucezerey/turkish-anti-ai-skill\n\ngh skill install yucezerey/turkish-anti-ai-skill\n\n/plugin marketplace add yucezerey/turkish-anti-ai-skill\n/plugin install turkish-anti-ai-skill@yucezerey\n\ngit clone https://github.com/yucezerey/turkish-anti-ai-skill.git ~/.claude/skills/turkish-anti-ai-skill\n\nmkdir -p .cursor/rules\ncurl -sL https://raw.githubusercontent.com/yucezerey/turkish-anti-ai-skill/main/.cursor/rules/turkish-anti-ai-skill.mdc \\\n  -o .cursor/rules/turkish-anti-ai-skill.mdc\n\n# Evrensel .agents/skills/ dizini (Codex, Gemini CLI, Cursor, Windsurf destekler)\ngit clone https://github.com/yucezerey/turkish-anti-ai-skill.git ~/.agents/skills/turkish-anti-ai-skill\n\n# Veya doğrudan Gemini CLI dizinine:\ngit clone https://github.com/yucezerey/turkish-anti-ai-skill.git ~/.gemini/skills/turkish-anti-ai-skill\n\npython3 scripts/detect_tr_ai.py ornek-metin.md\n# JSON çıktısı için:\npython3 scripts/detect_tr_ai.py ornek-metin.md --json\n# Register'a göre '-mAktAdIr' hedefiyle denetim için:\npython3 scripts/detect_tr_ai.py makale.md --register akademik-resmi\n\nturkish-anti-ai-skill/\n├── SKILL.md                           # Ana orkestratör (<500 satır, YAML frontmatter + 4 adımlı iş ak",
      "readme": [
        "npx skills add yucezerey/turkish-anti-ai-skill",
        "gh skill install yucezerey/turkish-anti-ai-skill",
        "/plugin marketplace add yucezerey/turkish-anti-ai-skill"
      ],
      "versions": [
        {
          "v": "2026-11-11",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 219,
      "rank": 222
    },
    {
      "id": "skill-generator",
      "name": "skill-generator",
      "domain": "ops",
      "desc": "The most comprehensive AI Skill creation toolkit on the market.",
      "license": "UNKNOWN",
      "version": "2026-03-05",
      "author": "marketingjuliancongdanh79-pixel",
      "repo": "marketingjuliancongdanh79-pixel/skill-generator",
      "repoUrl": "https://github.com/marketingjuliancongdanh79-pixel/skill-generator",
      "stars": 341,
      "updatedDays": 288,
      "updated": "9 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 🌍 Language / Ngôn ngữ\n\n- [English](#english)\n- [Tiếng Việt](#-phiên-bản-tiếng-việt-vietnamese-version)\n\nPhase 1-5: CREATE (always runs)\n───────────────────────────────────────\n  1. 🎤 Interview  — Smart extraction + Quick Mode\n  2. 🔬 Extract    — Raw info → structured components\n  3. 🔎 Detect     — Pattern detection + complexity scoring\n  4. 🏗️ Generate   — Full package for 7 platforms\n  5. 🧪 Test       — Dry run + validation + Package & Publish\n\nPhase 6-8: REFINE (optional, for production skills)\n───────────────────────────────────────\n  6. 📊 Eval       — 7-dimension scoring + security scanning\n  7. 🔄 Iterate    — Fix → re-test → blind compare\n  8. 🎯 Optimize   — Trigger accuracy tuning\n\ncurl -sL https://raw.githubusercontent.com/marketingjuliancongdanh79-pixel/skill-generator/main/install.sh | bash\n\nirm https://raw.githubusercontent.com/marketingjuliancongdanh79-pixel/skill-generator/main/install.ps1 | iex\n\n# macOS / Linux\ncp -r skill-creator-ultra ~/.gemini/antigravity/skills/skill-creator-ultra\n\n# Windows (PowerShell)\nCopy-Item -Recurse skill-creator-ultra \"$env:USERPROFILE\\.gemini\\antigravity\\skills\\skill-creator-ultra\"\n\ncp -r skill-creator-ultra .agent/skills/skill-creator-",
      "readme": [
        "Phase 1-5: CREATE (always runs)",
        "1. 🎤 Interview — Smart extraction + Quick Mode",
        "2. 🔬 Extract — Raw info → structured components"
      ],
      "versions": [
        {
          "v": "2026-03-05",
          "d": "索引自最近一次提交",
          "t": "9 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 204,
      "rank": 223
    },
    {
      "id": "bambu-studio-ai",
      "name": "bambu-studio-ai",
      "domain": "doc",
      "desc": "Repository name: Bambu Studio AI (bambu-studio-ai) 中文说明",
      "license": "MIT",
      "version": "2026-11-30",
      "author": "heyixuan2",
      "repo": "heyixuan2/bambu-studio-ai",
      "repoUrl": "https://github.com/heyixuan2/bambu-studio-ai",
      "stars": 331,
      "updatedDays": 18,
      "updated": "18 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nYou    I need a wall bracket for a 32 mm pipe\n       with two M4 screw holes. PETG, on my A1.\n\nAgent  That's a precision part, so I'll model it\n       to exact dimensions instead of using AI.\n       → 32.4 mm clamp bore (0.2 mm clearance/side)\n       → 4 mm strap · two 4.2 mm M4 teardrop holes\n       → one solid body · fits the A1 plate\n       → suggested: 0.2 mm layers · 40% infill\n       It's open in Bambu Studio. Slice it and\n       tell me if it looks right.\n\nYou    Looks good. Starting the print now.\n\nAgent  Print detected. I'll report progress every\n       30 minutes and warn you if it stalls.\n\nnpx skills add heyixuan2/bambu-studio-ai\n\ncd <skill folder>                       # e.g. ~/.claude/skills/bambu-studio-ai\npython3 -m pip install -r requirements.txt\npython3 scripts/doctor.py\n\ngit clone https://github.com/heyixuan2/bambu-studio-ai.git ~/.claude/skills/bambu-studio-ai\n\npython3 scripts/search.py \"vase\" --limit 3\npython3 scripts/parametric.py enclosure --width 60 --depth 40 --height 30 --wall 2 --lid -o box.stl\npython3 scripts/analyze.py box.stl --repair --material PETG    # prints the file to use next\npython3 scripts/preview.py box.stl --views turntable\npython3 scripts/b",
      "readme": [
        "You I need a wall bracket for a 32 mm pipe",
        "with two M4 screw holes. PETG, on my A1.",
        "Agent That's a precision part, so I'll model it"
      ],
      "versions": [
        {
          "v": "2026-11-30",
          "d": "索引自最近一次提交",
          "t": "18 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 198,
      "rank": 224
    },
    {
      "id": "jianing",
      "name": "jianing",
      "domain": "code",
      "desc": "Jianing 的公开 Skill 合集仓库。每个一级目录都是可独立安装、独立触发的 Skill；合集仓库只负责统一发现、安装和版本管理，不把所有能力塞进一个巨型 SKILL.md。",
      "license": "UNKNOWN",
      "version": "2026-10-30",
      "author": "Jianing1117",
      "repo": "Jianing1117/jianing-skills",
      "repoUrl": "https://github.com/Jianing1117/jianing-skills",
      "stars": 330,
      "updatedDays": 50,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/Jianing1117/jianing-skills.git\ncd jianing-skills\n\n# Codex\ncp -R mindmirror \"${CODEX_HOME:-$HOME/.codex}/skills/\"\n\n# Claude Code\ncp -R mindmirror \"$HOME/.claude/skills/\"\n",
      "readme": [
        "git clone https://github.com/Jianing1117/jianing-skills.git",
        "cd jianing-skills",
        "cp -R mindmirror \"${CODEX_HOME:-$HOME/.codex}/skills/\""
      ],
      "versions": [
        {
          "v": "2026-10-30",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 198,
      "rank": 225
    },
    {
      "id": "magic",
      "name": "Magic",
      "domain": "ops",
      "desc": "Local-first skill infrastructure for multi-agent projects",
      "license": "MIT",
      "version": "2026-04-08",
      "author": "Narwhal-Lab",
      "repo": "Narwhal-Lab/MagicSkills",
      "repoUrl": "https://github.com/Narwhal-Lab/MagicSkills",
      "stars": 326,
      "updatedDays": 255,
      "updated": "8 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Demo Video\n\nhttps://github.com/user-attachments/assets/dd04d9bf-00f9-4a00-94d5-9d3de2c74600\n\n## 🧭 Overview\n\nMagicSkills is a local-first skill infrastructure layer for multi-agent projects.\n\nIt turns scattered `SKILL.md` directories into something you can:\n\n- install into one shared skill pool\n- compose into per-agent `Skills` collections\n- sync into `AGENTS.md`\n- expose as a tool through one stable API\n\nThe core model is simple:\n\n- `Skill`: one concrete skill directory\n- `ALL_SKILLS()`: access the current built-in `Allskills` view\n- `Skills`: the subset an agent or workflow actually uses\n- `REGISTRY`: the global named-collection registry persisted across runs\n\nMagicSkills is most useful when:\n\n- you maintain multiple agents that should reuse one skill library\n- you already have `SKILL.md` content but no install, selection, or sync workflow\n- some agents read `AGENTS.md`, while others need direct tool integration\n\nA common real-world scenario is: you have one reusable shared skill, and many different agent apps and agent frameworks all need to use it.\n\nFor example, the same `c_2_ast` skill may need to be shared across Claude Code, Cursor, Windsurf, Aider, Codex, AutoGen, CrewAI,",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-04-08",
          "d": "索引自最近一次提交",
          "t": "8 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 195,
      "rank": 226
    },
    {
      "id": "paper-search-pro",
      "name": "paper-search-pro",
      "domain": "data",
      "desc": "Academic literature discovery as a Skill.",
      "license": "Apache-2.0",
      "version": "2026-11-03",
      "author": "O0000-code",
      "repo": "O0000-code/paper-search-pro",
      "repoUrl": "https://github.com/O0000-code/paper-search-pro",
      "stars": 301,
      "updatedDays": 45,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nIn your agent's chat, after install:\n\n  Find papers on working memory training in older adults\n\n# Pick ONE target directory, depending on your agent:\n#   ~/.claude/skills/paper-search-pro          # Claude Code\n#   ~/.codex/skills/paper-search-pro           # Codex CLI\n#   ~/.agents/skills/paper-search-pro          # cross-agent convention (Goose, Roo, etc.)\n#   ~/.config/opencode/skills/paper-search-pro # OpenCode\n#   ~/.codeium/windsurf/skills/paper-search-pro # Windsurf\n#   ./.claude/skills/paper-search-pro          # project-local (Cursor, etc.)\n\ngit clone https://github.com/O0000-code/paper-search-pro.git \\\n  ~/.claude/skills/paper-search-pro   # change to your chosen path\n\n# Point PSP_HOME at wherever you cloned. SKILL.md STEP 0 also auto-resolves\n# the common paths above, so this manual export is only needed for non-standard locations.\nexport PSP_HOME=\"$HOME/.claude/skills/paper-search-pro\"\n\npython3 -m pip install -r \"$PSP_HOME/scripts/requirements.txt\"\n\n# Optional: install the exact dependency versions validated by CI.\npython3 -m pip install -r \"$PSP_HOME/scripts/requirements.lock\"\n\nreport.html         Self-contained Shadcn report (opens directly in browser)\nreport.md     ",
      "readme": [
        "In your agent's chat, after install:",
        "Find papers on working memory training in older adults",
        "git clone https://github.com/O0000-code/paper-search-pro.git \\"
      ],
      "versions": [
        {
          "v": "2026-11-03",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 180,
      "rank": 227
    },
    {
      "id": "ai",
      "name": "AI",
      "domain": "code",
      "desc": "The Largest, Most Complete, and Popular Collection of AI Skills.",
      "license": "UNKNOWN",
      "version": "2026-09-25",
      "author": "MarcoNasi",
      "repo": "MarcoNasi/AI-Skills",
      "repoUrl": "https://github.com/MarcoNasi/AI-Skills",
      "stars": 293,
      "updatedDays": 85,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "[![Star the project](https://img.shields.io/badge/⭐_Star_the_Project-black?style=for-the-badge)](https://github.com/HighMark-31/AI-Skills/stargazers) ![Visitors](https://visitor-badge.laobi.icu/badge?page_id=HighMark-31.AI-Skills)\n\n## 🚀 Where to Go Next?\n\n### 👉 **[YecoAI](https://yecoai.com)** - *Italian/European AI Startup*\n\n**What We Do at YecoAI:**\n- 🧠 **Advanced LLMs**: State-of-the-art large language models\n- 🏢 **B2B Solutions**: Enterprise-grade AI for businesses\n- 🔒 **Proprietary PII Models**: Secure, private models for sensitive data\n- 🇪🇺 **European Privacy Standards**: GDPR-compliant and data protection focused\n- 💡 **Innovation Hub**: Cutting-edge AI research and development\n\n**Why Choose YecoAI?**\n- ✅ Transparent and fair pricing\n- ✅ Active community engagement\n- ✅ Regular model updates\n- ✅ Enterprise-grade support that actually responds\n- ✅ Built with European values of privacy and transparency\n\n",
      "readme": [
        "](https://github.com/HighMark-31/AI-Skills/stargazers)",
        "What We Do at YecoAI:",
        "- 🧠 Advanced LLMs: State-of-the-art large language models"
      ],
      "versions": [
        {
          "v": "2026-09-25",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 175,
      "rank": 228
    },
    {
      "id": "fusion-setup-configuration-registry",
      "name": "Fusion-Setup-Configuration-Registry",
      "domain": "code",
      "desc": "FSCR helps customers, system integrators, and AI assistants turn Oracle Fusion",
      "license": "UPL-1.0",
      "version": "2026-12-18",
      "author": "oracle",
      "repo": "oracle/Fusion-Setup-Configuration-Registry",
      "repoUrl": "https://github.com/oracle/Fusion-Setup-Configuration-Registry",
      "stars": 284,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nproject/{project_id}/artifacts/{router|core|shared|pillars}/...\n\nproject/{project_id}/artifacts/router/project-objective-classifier/\nproject/{project_id}/artifacts/shared/project-intake/scope-definition/\nproject/{project_id}/artifacts/shared/implementation-planning/offering-task-map-builder/\nproject/{project_id}/artifacts/pillars/scm/product-management/\nproject/{project_id}/artifacts/pillars/scm/product-management/item-organizations/\n",
      "readme": [
        "project/{project_id}/artifacts/router/project-objective-classifier/",
        "project/{project_id}/artifacts/shared/project-intake/scope-definition/",
        "project/{project_id}/artifacts/shared/implementation-planning/offering-task-map-builder/"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 170,
      "rank": 229
    },
    {
      "id": "roblox-brain",
      "name": "roblox-brain",
      "domain": "code",
      "desc": "Coding agents write decent Luau from memory, then walk into the same Roblox traps: an API that changed last month, a limit they misremember,",
      "license": "MIT",
      "version": "2026-12-02",
      "author": "TabooHarmony",
      "repo": "TabooHarmony/roblox-brain",
      "repoUrl": "https://github.com/TabooHarmony/roblox-brain",
      "stars": 284,
      "updatedDays": 17,
      "updated": "17 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Roblox skills\nBefore changing, fixing, reviewing or planning anything in this Roblox project:\n1. Load every `roblox-*` skill that matches the task (for example `roblox-ui` for menus, `roblox-data` for saves, `roblox-networking` for remotes).\n2. Read the whole `SKILL.md`.\nPrefer the skills over memory for Roblox APIs; say which skills you loaded.\n\nnpx skills add TabooHarmony/roblox-brain\n\n# One library: core, gameplay, design or tools\nnpx skills add TabooHarmony/roblox-brain/skills/core\n\n# One skill\nnpx skills add TabooHarmony/roblox-brain --skill roblox-building\n\n# By hand: copy a skill folder into .claude/skills/, .codex/skills/ or .cursor/skills/\ncp -r skills/design/roblox-growth ~/.claude/skills/\n\n## Roblox skills\nBefore changing, fixing, reviewing or planning anything in this Roblox project:\n1. Load every `roblox-*` skill that matches the task (for example `roblox-ui` for menus, `roblox-data` for saves, `roblox-networking` for remotes).\n2. Read the whole `SKILL.md`.\nPrefer the skills over memory for Roblox APIs; say which skills you loaded.\n\nInstall the roblox-brain skills into Roblox Assistant.\n\nThe skills are the roblox-* folders in your skills directory, each with a SKILL",
      "readme": [
        "Before changing, fixing, reviewing or planning anything in this Roblox project:",
        "1. Load every roblox- skill that matches the task (for example roblox-ui for menus, roblox-data for saves, roblox-networking for remotes).",
        "2. Read the whole SKILL.md."
      ],
      "versions": [
        {
          "v": "2026-12-02",
          "d": "索引自最近一次提交",
          "t": "17 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 170,
      "rank": 230
    },
    {
      "id": "test-automation-skills-agents",
      "name": "test-automation-skills-agents",
      "domain": "test",
      "desc": "A practical library of agents, instructions, and skills designed specifically for QA Automation Engineers, focusing on production-oriented s",
      "license": "MIT",
      "version": "2026-12-12",
      "author": "fugazi",
      "repo": "fugazi/test-automation-skills-agents",
      "repoUrl": "https://github.com/fugazi/test-automation-skills-agents",
      "stars": 279,
      "updatedDays": 6,
      "updated": "6 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Key Features\n\nThis repository is designed to be **copied/embedded into real testing projects** so your AI assistant can actively assist with:\n\n- UI, API, E2E, smoke, and regression testing\n- Accessibility testing (WCAG 2.2 AA)\n- Flaky test investigation and stabilization\n- Test planning (ISTQB-aligned) and documentation\n- Framework patterns (Playwright TypeScript, Selenium Java)\n\n> Important: This repository is a **documentation/knowledge base** — no build or test system. The only validation is a dependency-free structural linter: `node scripts/lint-skills.mjs` (**0 errors required**; runs in CI on PRs touching `skills/`, `agents/`, or `instructions/`).\n\n## What you get\n\n- **Agents** (in `agents/`): persona + responsibilities + boundaries for specialized AI behavior\n- **Instructions** (in `instructions/`): lean, scoped essentials (locator priority, no-hard-waits rules) — deep content lives in skills\n- **Skills** (in `skills/`): reusable workflows + references + scripts/templates (progressively loaded by supporting tools; otherwise used as playbooks)\n\n## Repository structure\n\n```\nagents/           # Custom agent definitions (*.agent.md)\ninstructions/     # Lean, scoped coding ess",
      "readme": [
        "This repository is designed to be copied/embedded into real testing projects so your AI assistant can actively assist with:",
        "- UI, API, E2E, smoke, and regression testing",
        "- Accessibility testing (WCAG 2.2 AA)"
      ],
      "versions": [
        {
          "v": "2026-12-12",
          "d": "索引自最近一次提交",
          "t": "6 天前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 167,
      "rank": 231
    },
    {
      "id": "writing-style",
      "name": "writing-style",
      "domain": "doc",
      "desc": "可复用的写作风格 Skill 模板。内置自动学习 — 从你的修改中自动提取规则，SKILL.md 越用越准。",
      "license": "UNKNOWN",
      "version": "2026-03-24",
      "author": "jzOcb",
      "repo": "jzOcb/writing-style-skill",
      "repoUrl": "https://github.com/jzOcb/writing-style-skill",
      "stars": 279,
      "updatedDays": 269,
      "updated": "8 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nAI 用 SKILL.md 写初稿 → 你改到满意 → diff 两版 → 提取规则 → 更新 SKILL.md → 下次更准\n\n# Claude Code\ngit clone https://github.com/jzOcb/writing-style-skill.git\ncp -r writing-style-skill ~/.claude/skills/my-writing-style\n\n# OpenClaw / ClawHub\nnpx clawhub@latest install jz-writing-style-skill\n\npython3 scripts/observe.py record-original draft.md\n# ... 你修改 ...\npython3 scripts/observe.py record-final final.md\n\npython3 scripts/improve.py auto --skill .\n\nwriting-style-skill/\n├── SKILL.md              # 你的写作风格（模板，改成你的）\n├── README.md             # 本文件\n└── scripts/\n    ├── observe.py        # 记录 original / final（零依赖）\n    └── improve.py        # 提取 / 应用 / 回滚（需要 LLM CLI）\n",
      "readme": [
        "AI 用 SKILL.md 写初稿 → 你改到满意 → diff 两版 → 提取规则 → 更新 SKILL.md → 下次更准",
        "git clone https://github.com/jzOcb/writing-style-skill.git",
        "cp -r writing-style-skill ~/.claude/skills/my-writing-style"
      ],
      "versions": [
        {
          "v": "2026-03-24",
          "d": "索引自最近一次提交",
          "t": "8 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 167,
      "rank": 232
    },
    {
      "id": "ros2-engineering",
      "name": "ros2-engineering",
      "domain": "code",
      "desc": "Source version: 1.12.1. See and",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "dbwls99706",
      "repo": "dbwls99706/ros2-engineering-skills",
      "repoUrl": "https://github.com/dbwls99706/ros2-engineering-skills",
      "stars": 268,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n# Guess at the fix before inspecting the live endpoints.\nfrom rclpy.qos import qos_profile_sensor_data\n\nsub = node.create_subscription(\n    Image, '/camera/image_raw',\n    callback, qos_profile_sensor_data)\n\nros2 topic list\nros2 topic type /camera/image_raw\nros2 topic info /camera/image_raw -v\nros2 node list --no-daemon\n\n# Only after endpoint inspection supports this diagnosis.\nfrom rclpy.qos import qos_profile_sensor_data\n\nsub = node.create_subscription(\n    Image, '/camera/image_raw',\n    callback, qos_profile_sensor_data)\n\nmy_lidar_driver/\n├── src/main.cpp\n├── CMakeLists.txt\n└── package.xml\n\nmy_lidar_driver/\n├── include/my_lidar_driver/my_lidar_driver_node.hpp\n├── src/my_lidar_driver_node.cpp\n├── src/main.cpp\n├── launch/bringup.launch.py\n├── config/params.yaml\n├── test/test_driver.cpp\n├── test/test_bringup.py\n├── CMakeLists.txt\n└── package.xml\n\nclaude plugin marketplace add dbwls99706/ros2-engineering-skills\nclaude plugin install ros2-engineering@ros2-engineering-skills\n\n/plugin marketplace add dbwls99706/ros2-engineering-skills\n/plugin install ros2-engineering@ros2-engineering-skills\n\ngit clone https://github.com/dbwls99706/ros2-engineering-skills.git\ncd ros2-engineering-skill",
      "readme": [
        "from rclpy.qos import qos_profile_sensor_data",
        "sub = node.create_subscription(",
        "Image, '/camera/image_raw',"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 160,
      "rank": 233
    },
    {
      "id": "manim",
      "name": "manim",
      "domain": "code",
      "desc": "Create videos like you write code, with your coding agent",
      "license": "MIT",
      "version": "2026-10-07",
      "author": "Yusuke710",
      "repo": "Yusuke710/manim-skill",
      "repoUrl": "https://github.com/Yusuke710/manim-skill",
      "stars": 248,
      "updatedDays": 73,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/Yusuke710/manim-skill\ncd manim-skill\n\n# System libraries (macOS)\nbrew install cairo pkg-config ffmpeg\nbrew install --cask mactex-no-gui   # LaTeX — required for Tex/MathTex text rendering\n\n# Python packages — Manim + local Kokoro voiceover(no API key needed), from pyproject.toml\nuv sync\n\n# Register the skill (symlink it into each agent's skills dir)\nln -s \"$PWD/skills/manim-skill\" ~/.claude/skills/manim-skill   # Claude Code\nln -s \"$PWD/skills/manim-skill\" ~/.codex/skills/manim-skill    # Codex\n# Alternatively, ask your coding agent to add this skill\n\n~/.manim-skill/<project-slug>/    # narration.txt, script.py, video.mp4, media/, ...\n",
      "readme": [
        "git clone https://github.com/Yusuke710/manim-skill",
        "cd manim-skill",
        "brew install cairo pkg-config ffmpeg"
      ],
      "versions": [
        {
          "v": "2026-10-07",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 148,
      "rank": 234
    },
    {
      "id": "design-harness",
      "name": "design-harness",
      "domain": "code",
      "desc": "Turn scattered reading and half-formed ideas into a design you can defend —",
      "license": "UNKNOWN",
      "version": "2026-12-16",
      "author": "tigerless-labs",
      "repo": "tigerless-labs/design-harness",
      "repoUrl": "https://github.com/tigerless-labs/design-harness",
      "stars": 237,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/plugin marketplace add tigerless-labs/design-harness\n/plugin install design-harness@design-harness\n\ncodex plugin marketplace add tigerless-labs/design-harness\n\ngit clone https://github.com/tigerless-labs/design-harness\ncp -r design-harness/plugins/design-harness/skills/design-harness \\\n  ~/.claude/skills/\n\n/plugin marketplace update design-harness\n/plugin update design-harness@design-harness\n\npython3 plugins/design-harness/skills/design-harness/scripts/build_canvas.py \\\n  path/to/your-workspace -o /tmp/canvas\nopen /tmp/canvas/canvas.html\n\npython3 plugins/design-harness/skills/design-harness/scripts/build_canvas.py \\\n  path/to/your-workspace -o docs\ngit add docs/canvas.html\n",
      "readme": [
        "/plugin marketplace add tigerless-labs/design-harness",
        "/plugin install design-harness@design-harness",
        "codex plugin marketplace add tigerless-labs/design-harness"
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 142,
      "rank": 235
    },
    {
      "id": "squid",
      "name": "squid",
      "domain": "test",
      "desc": "Squid: An Opinionated Software Factory for Claude Code",
      "license": "Apache-2.0",
      "version": "2026-11-17",
      "author": "iusztinpaul",
      "repo": "iusztinpaul/squid",
      "repoUrl": "https://github.com/iusztinpaul/squid",
      "stars": 235,
      "updatedDays": 31,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n  feature spec\n       │\n       ▼   /squid-plan\n  ┌──────────────────────────────────────────────────────────────┐\n  │ grill → PA grooms Tasks Plan (+ADR) → HUMAN approves (1/2)     │\n  │ → branch + worktree                                            │\n  └──────────────────────────────────────────────────────────────┘\n       │   /squid-implement-night  (runs end-to-end in the worktree)\n       ▼\n  ┌──────────────────────┐    ┌───────────────────┐    ┌─────────────────┐\n  │ /squid-implement-task│──▶ │ /squid-review     │──▶ │ /squid-review-ci│\n  │ SWE ↔ Tester         │    │ push → PA accept →│    │ On-Call drives  │\n  │ commit each task     │    │ PR-Reviewer       │    │ CI to green     │\n  └──────────────────────┘    └───────────────────┘    └─────────────────┘\n                                                                │\n                                                                ▼\n                                                    HUMAN squash-merges (2/2)\n\n/plugin marketplace add iusztinpaul/squid\n/plugin install squid@iusztinpaul\n\n{\n  \"extraKnownMarketplaces\": {\n    \"iusztinpaul\": {\n      \"source\": {\n        \"source\": \"github\",\n        \"repo\": \"iusztinpaul/squid\"\n    ",
      "readme": [
        "feature spec",
        "│ grill → PA grooms Tasks Plan (+ADR) → HUMAN approves (1/2) │",
        "│ → branch + worktree │"
      ],
      "versions": [
        {
          "v": "2026-11-17",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 141,
      "rank": 236
    },
    {
      "id": "dojo-101",
      "name": "Dojo-101",
      "domain": "ops",
      "desc": "DOJO-101 : Base de Connaissances Opérationnelle Cybersécurité, DevSecOps & IA Souveraine (Offline-First)",
      "license": "GPL-3.0",
      "version": "2026-12-19",
      "author": "Aif4thah",
      "repo": "Aif4thah/Dojo-101",
      "repoUrl": "https://github.com/Aif4thah/Dojo-101",
      "stars": 233,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "> [!TIP]\n> **Deux façons d'interagir avec Dojo-101 :**\n>\n> * 🛡️ **Vous êtes dirigeant, ONG/association, PME souveraine, éditeur logiciel ou DPO/RSSI ?** Besoin d'un audit de code/IaC, d'un pentest ciblé ou d'un cadrage IA souveraine au forfait ? **[Consultez les offres d'intervention](#-prestations--audit-cyber--cadrage-ia-souveraine)** ou **[contactez-moi directement par e-mail](mailto:michael.vacarella@pm.me)**.\n> * ⚡ **Vous êtes pentester, ingénieur DevSecOps, architecte cyber ou utilisateur d'agents IA ?** Ce dépôt capitalise des années d'expérience opérationnelle (**+210 fiches techniques vérifiées**). S'il vous fait gagner du temps en mission, **[soutenez sa maintenance sur GitHub Sponsors 💖](https://github.com/sponsors/Aif4thah/)**.\n\n## ⚔️ Thèmes & Les 6 Piliers\n\n| Pilier | Contenu & Cas d'usage | Volume | Accès direct |\n| :--- | :--- | :---: | :--- |\n| **🛡️ DevSecOps & AppSec** | Intégration CI/CD, SAST/DAST (CodeQL, Nuclei, SonarQube, ZAP), ASVS, STRIDE, sécurité par langage (Python, Rust, C, C#, JS, Flutter) | **33 fiches** | [Explorer DevSec](./Dojo-101-DevSec/README.md) |\n| **⚙️ SecOps & Hardening** | Fondamentaux SSI, durcissement Linux/Windows/AD, Cloud Azure, Docker,",
      "readme": [
        "Le formatage uniforme en Markdown brut (.md), sans fioritures ni dépendances propriétaires, et le fichier d'indexation rendent ce dépôt directement exploitable par vos environnements d'intelligence ar",
        "Contexte pour agents de code et d'audit : indexable nativement par vos outils (Claude Code, Google Antigravity, Cursor, GitHub Copilot) pour appuyer des tâches de revue de code, de durcissement IaC, d",
        "Alimentation de compétences personnalisées (Skills / Rules / RAG) : les fiches servent de briques méthodologiques prêtes à l'emploi pour cadrer des agents autonomes ou des pipelines RAG sans prétraite"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 139,
      "rank": 237
    },
    {
      "id": "paper-radar",
      "name": "paper-radar",
      "domain": "doc",
      "desc": "What 28 AI labs published on arXiv, over any date range",
      "license": "UNKNOWN",
      "version": "2026-12-16",
      "author": "tigerless-labs",
      "repo": "tigerless-labs/paper-radar",
      "repoUrl": "https://github.com/tigerless-labs/paper-radar",
      "stars": 227,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nInstall the paper-radar skill from https://github.com/tigerless-labs/paper-radar\n\ngit clone https://github.com/tigerless-labs/paper-radar\ncp -r paper-radar/skills/paper-radar ~/.claude/skills/     # Claude Code\ncp -r paper-radar/skills/paper-radar ~/.codex/skills/      # Codex\ncp -r paper-radar/skills/paper-radar ~/.agents/skills/     # generic SKILL.md agents\n\ncd skills && zip -r ../paper-radar-skill.zip paper-radar\n\n/paper-radar what did big tech publish on arXiv in the last two weeks?\n\nhas Xiaomi published anything on self-evolving agents?\nwhich companies led the most agent-memory papers this month?\n\npython3 skills/paper-radar/scripts/paper_radar.py --days 14\n\n0 listing      arXiv API: category x submittedDate, deduped by ID\n1 full text    arxiv.org/html/{id}, Range-request the first 90KB, cut ltx_authors to ltx_abstract\n2 structure    map (author, superscripts) against (superscript, affiliation)\n3 entity       email domain, then ROR name variants, then the lab alias table\n4 grading      lead = the first author's institution; intern markers surfaced, not judged\n5 supplements  Apple RSS, MSR embedded JSON, arXiv team-name queries\n6 report       dedupe, write markdown, keep the e",
      "readme": [
        "Install the paper-radar skill from https://github.com/tigerless-labs/paper-radar",
        "git clone https://github.com/tigerless-labs/paper-radar",
        "cp -r paper-radar/skills/paper-radar ~/.claude/skills/ Claude Code"
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 136,
      "rank": 238
    },
    {
      "id": "forge",
      "name": "forge",
      "domain": "ops",
      "desc": "Forge is the open-source runtime for Anthropic's Agent Skills standard — built for the agent that runs next to a service, in your environmen",
      "license": "Apache-2.0",
      "version": "2026-12-17",
      "author": "initializ",
      "repo": "initializ/forge",
      "repoUrl": "https://github.com/initializ/forge",
      "stars": 226,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 1
      },
      "skillmd": "\nbrew install initializ/tap/forge && forge try\n\nyou › what's the weather in Tokyo, should I pack an umbrella?\n\n  ▸ tool   weather_current(location=Tokyo)\n  ▸ egress wttr.in   ✓ allowed\n  ◂ 18C, light rain this evening\n\nagent › 18C in Tokyo with light rain tonight. Yes, take the umbrella.\n\nSKILL.md --> Parse --> Discover tools/requirements --> Compile AgentSpec\n                                                            |\n                                                            v\n                                                    Apply security policy\n                                                            |\n                                                            v\n                                                    Run LLM agent loop\n                                               (tool calling + memory + cron)\n",
      "readme": [
        "brew install initializ/tap/forge && forge try",
        "you › what's the weather in Tokyo, should I pack an umbrella?",
        "▸ tool weather_current(location=Tokyo)"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 135,
      "rank": 239
    },
    {
      "id": "video-to",
      "name": "video-to",
      "domain": "code",
      "desc": "Turn a video tutorial into a tested skill for your AI assistant.",
      "license": "MIT",
      "version": "2026-12-17",
      "author": "brenoepics",
      "repo": "brenoepics/video-to-skill",
      "repoUrl": "https://github.com/brenoepics/video-to-skill",
      "stars": 225,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills@latest add brenoepics/video-to-skill\n\n/video-to-skill https://youtube.com/watch?v=...\n",
      "readme": [
        "npx skills@latest add brenoepics/video-to-skill",
        "/video-to-skill https://youtube.com/watch?v=..."
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 135,
      "rank": 240
    },
    {
      "id": "frappe_claude_skill_package",
      "name": "Frappe_Claude_Skill_Package",
      "domain": "code",
      "desc": "61 deterministic skills enabling Claude AI to generate flawless Frappe/ERPNext code.",
      "license": "UNKNOWN",
      "version": "2026-09-17",
      "author": "FreekHeijting",
      "repo": "FreekHeijting/Frappe_Claude_Skill_Package",
      "repoUrl": "https://github.com/FreekHeijting/Frappe_Claude_Skill_Package",
      "stars": 218,
      "updatedDays": 92,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 🎯 Why This Exists\n\nClaude is powerful, but without domain-specific guidance it generates Frappe/ERPNext code that *looks* correct but **fails in production**.\n\n**The #1 cause of AI-generated Frappe failures:**\n\n```python\n# ❌ WRONG - This fails silently in Server Scripts\nfrom frappe.utils import nowdate\ntoday = nowdate()\n\n# ✅ CORRECT - Server Scripts block all imports\ntoday = frappe.utils.nowdate()\n```\n\nThis package encodes **61 hard-won lessons** like this into deterministic skills that Claude follows automatically.\n\n# ❌ WRONG - This fails silently in Server Scripts\nfrom frappe.utils import nowdate\ntoday = nowdate()\n\n# ✅ CORRECT - Server Scripts block all imports\ntoday = frappe.utils.nowdate()\n\n# Clone the repository\ngit clone https://github.com/OpenAEC-Foundation/Frappe_Claude_Skill_Package.git\n\n# Copy all 61 skills to your Claude Code skills directory\ncp -r Frappe_Claude_Skill_Package/skills/source/* ~/.claude/skills/\n",
      "readme": [
        "Claude is powerful, but without domain-specific guidance it generates Frappe/ERPNext code that looks correct but fails in production.",
        "The 1 cause of AI-generated Frappe failures:",
        "This package encodes 61 hard-won lessons like this into deterministic skills that Claude follows automatically."
      ],
      "versions": [
        {
          "v": "2026-09-17",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 130,
      "rank": 241
    },
    {
      "id": "brand-to-design-md",
      "name": "brand-to-design-md",
      "domain": "code",
      "desc": "A portable local skill that turns a public brand URL into a source-aware DESIGN.md, extracting visual evidence into design tokens, component",
      "license": "UNKNOWN",
      "version": "2026-08-08",
      "author": "shaom",
      "repo": "shaom/brand-to-design-md-skill",
      "repoUrl": "https://github.com/shaom/brand-to-design-md-skill",
      "stars": 214,
      "updatedDays": 133,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add https://github.com/shaom/brand-to-design-md-skill --skill brand-to-design-md\n\nUse brand-to-design-md to extract https://example.com into a DESIGN.md and demo HTML.\n",
      "readme": [
        "npx skills add https://github.com/shaom/brand-to-design-md-skill --skill brand-to-design-md",
        "Use brand-to-design-md to extract https://example.com into a DESIGN.md and demo HTML."
      ],
      "versions": [
        {
          "v": "2026-08-08",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 128,
      "rank": 242
    },
    {
      "id": "drunk-claude",
      "name": "drunk-claude",
      "domain": "code",
      "desc": "Drunk Claude is a Claude Code skill that turns your friendly neighborhood AI into that friend at the party everyone crowds around. The one w",
      "license": "MIT",
      "version": "2026-10-10",
      "author": "KorroAi",
      "repo": "KorroAi/drunk-claude",
      "repoUrl": "https://github.com/KorroAi/drunk-claude",
      "stars": 211,
      "updatedDays": 69,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "Made with chaos. And beer. But mostly chaos.\n\ngit clone https://github.com/KorroAi/drunk-claude.git ~/.claude/skills/drunk-claude\n\nUser: bro i'm trying to make a meditation app but every meditation app\nis so boring and serious. how do i make people actually WANT to use it\nwithout turning it into a game?\n\nDrunk Claude: (enters tipsy genius mode, generates 🍺 breakthroughs)\n\n🍺 **DRUNK CLAUDE BREAKTHROUGHS:**\n\n🍺 [wild idea one — sharp, funny, oddly insightful]\n   *why it's not stupid:* [one line of twisted logic]\n\n🍺 [wild idea two — sharp, funny, oddly insightful]\n   *why it's not stupid:* [one line of twisted logic]\n\n🍺 [wild idea three — sharp, funny, oddly insightful]\n   *why it's not stupid:* [one line of twisted logic]\n",
      "readme": [
        "Made with chaos. And beer. But mostly chaos.",
        "git clone https://github.com/KorroAi/drunk-claude.git ~/.claude/skills/drunk-claude"
      ],
      "versions": [
        {
          "v": "2026-10-10",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 126,
      "rank": 243
    },
    {
      "id": "awesome-gaussian",
      "name": "Awesome-Gaussian",
      "domain": "doc",
      "desc": "You shouldn't search 20 repos for 3DGS papers. This is the only one you need.",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "jaccen",
      "repo": "jaccen/Awesome-Gaussian-Skills",
      "repoUrl": "https://github.com/jaccen/Awesome-Gaussian-Skills",
      "stars": 211,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "<table align=\"center\"><tr><td align=\"center\">\n<b>🏆 Knowledge Base Registered as Data IP</b><br>\n<i>Issued by Shanghai Intellectual Property Administration · Reg. No. SZ2026510010837.2</i><br><br>\n<a href=\"assets/data-ip-certificate.png\" target=\"_blank\">\n<img src=\"assets/data-ip-certificate.png\" width=\"280\" alt=\"Data Product IP Registration Certificate (redacted)\" style=\"border:1px solid #ccc;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12)\">\n</a><br>\n<sub>The \"3DGS Method Knowledge Base\" passed substantive examination and obtained <b>Data Product IP Registration</b> (sensitive info redacted, click for full view)</sub>\n</td></tr></table>\n\ngit clone https://github.com/jaccen/Awesome-Gaussian-Skills.git\n\n# Option 1: Claude Code\ncp -r Awesome-Gaussian-Skills/skills/* .claude/\n\n# Option 2: Cursor\ncp -r Awesome-Gaussian-Skills/skills/* .cursor/rules/\n\n# Option 3: One-Click Install\ncurl -sSL https://raw.githubusercontent.com/jaccen/Awesome-Gaussian-Skills/main/scripts/setup.sh | bash\n\npython scripts/paper_evidence.py lookup \"2DGS\"\npython scripts/paper_evidence.py coverage --pending\npython scripts/paper_evidence.py validate\n\nAwesome-Gaussian-Skills/\n├── data/                      # ",
      "readme": [
        "git clone https://github.com/jaccen/Awesome-Gaussian-Skills.git",
        "cp -r Awesome-Gaussian-Skills/skills/ .claude/",
        "cp -r Awesome-Gaussian-Skills/skills/ .cursor/rules/"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 126,
      "rank": 244
    },
    {
      "id": "skillhone",
      "name": "SkillHone",
      "domain": "code",
      "desc": "Continually improve your Agent Skills — and keep what was learned.",
      "license": "UNKNOWN",
      "version": "2026-11-04",
      "author": "Tencent",
      "repo": "Tencent/SkillHone",
      "repoUrl": "https://github.com/Tencent/SkillHone",
      "stars": 205,
      "updatedDays": 44,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-11-04",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 123,
      "rank": 245
    },
    {
      "id": "ultracode",
      "name": "ultracode",
      "domain": "doc",
      "desc": "Ultracode Skill gives Codex a dynamic workflow layer for serious coding tasks: planning, native agents, integration, and final verification",
      "license": "MIT",
      "version": "2026-06-15",
      "author": "PabloNAX",
      "repo": "PabloNAX/ultracode-skill",
      "repoUrl": "https://github.com/PabloNAX/ultracode-skill",
      "stars": 199,
      "updatedDays": 187,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 1
      },
      "skillmd": "\nmkdir -p \"${CODEX_HOME:-$HOME/.codex}/skills\"\ncp -R ultracode \"${CODEX_HOME:-$HOME/.codex}/skills/\"\n\nmkdir -p \"$HOME/.claude/skills\"\ncp -R ultracode \"$HOME/.claude/skills/\"\n\nmkdir -p .agents/skills\ncp -R /path/to/ultracode .agents/skills/\n\nmkdir -p \"$HOME/.gemini/antigravity/skills\"\ncp -R ultracode \"$HOME/.gemini/antigravity/skills/\"\n\nUse $ultracode to build this feature end to end.\n\nUse $ultracode. Split this across agents where it is safe, keep integration in the parent session, and verify the final patch.\n\n.workflow/ultracode/<run-slug>/\n  plan.md\n  orchestration.md\n  state.json\n  packets/\n  results/\n  integration.md\n  final-report.md\n",
      "readme": [
        "mkdir -p \"${CODEX_HOME:-$HOME/.codex}/skills\"",
        "cp -R ultracode \"${CODEX_HOME:-$HOME/.codex}/skills/\"",
        "mkdir -p \"$HOME/.claude/skills\""
      ],
      "versions": [
        {
          "v": "2026-06-15",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 246
    },
    {
      "id": "avenox",
      "name": "avenox",
      "domain": "code",
      "desc": "Agent skills built and battle-tested in production by .",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "avenoxai",
      "repo": "avenoxai/avenoxskills",
      "repoUrl": "https://github.com/avenoxai/avenoxskills",
      "stars": 196,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/avenoxai/avenoxskills.git\ncp -R avenoxskills/skills/codex-fleet ~/.claude/skills/\n\nexport STUDIO_ROOT=\"$PWD/avenox-studio\"\nexport STUDIO_JOBS=\"$HOME/video/projects\"   # heavy media — keep OUT of cloud sync\ncp avenox-studio/brand/frame.template.md avenox-studio/brand/frame.md\ncp avenox-studio/brand/caption-corrections.example.json avenox-studio/brand/caption-corrections.json\n",
      "readme": [
        "git clone https://github.com/avenoxai/avenoxskills.git",
        "cp -R avenoxskills/skills/codex-fleet ~/.claude/skills/",
        "export STUDIO_ROOT=\"$PWD/avenox-studio\""
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 247
    },
    {
      "id": "venice-chat",
      "name": "venice-chat",
      "domain": "code",
      "desc": "…when the agent should load this skill and what's in it…",
      "license": "MIT",
      "version": "2026-12-16",
      "author": "veniceai",
      "repo": "veniceai/skills",
      "repoUrl": "https://github.com/veniceai/skills",
      "stars": 193,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: venice-chat\ndescription: …when the agent should load this skill and what's in it…\nskills/        One folder per skill, each with a SKILL.md\ntemplate/      Copy this as a starting point for a new skill\n\n---\nname: venice-chat\ndescription: …when the agent should load this skill and what's in it…\n---\n\n# project-local, pinned to a release\ngit clone --branch v0.2.0 git@github.com:veniceai/skills.git .cursor/skills-venice\n# or copy individual skills\ncp -r skills/venice-chat .cursor/skills/\n\n/plugin marketplace add veniceai/skills\n/plugin install venice@venice\n\nclaude plugin marketplace add veniceai/skills\nclaude plugin install venice@venice\n\n# clone once, pinned to a release\ngit clone --branch v0.2.0 https://github.com/veniceai/skills.git ~/src/venice-skills\n\n# symlink into every runtime you use\nln -s ~/src/venice-skills/skills ~/.claude/skills/venice\nln -s ~/src/venice-skills/skills ~/.codex/skills/venice\nln -s ~/src/venice-skills/skills ~/.config/opencode/skills/venice\nln -s ~/src/venice-skills/skills ~/.hermes/skills/venice\n\ncd ~/src/venice-skills\ngit fetch --tags\ngit diff v0.2.0 <new-tag> -- skills/   # review what changed\ngit checkout <new-tag>\n\ngit submodule add git@github.com",
      "readme": [
        "Agent Skills for the . Skills are self-contained folders of instructions (one SKILL.md each) that an LLM agent loads on demand to work correctly against a specific surface area of the API.",
        "This repository is the canonical source of truth for Venice skills and is kept in sync with . Use it with Cursor, Claude, Codex, Cline, or any other agent runtime that supports the Agent Skills format",
        "Task-level skills that chain the reference skills above into a finished result. They use the tools when it is connected, and the REST endpoints otherwise."
      ],
      "versions": [
        {
          "v": "2026-12-16",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 248
    },
    {
      "id": "ai-research-os-workshop",
      "name": "ai-research-os-workshop",
      "domain": "code",
      "desc": "Building Your Own AI Research OS Workshop",
      "license": "MIT",
      "version": "2026-06-27",
      "author": "iusztinpaul",
      "repo": "iusztinpaul/ai-research-os-workshop",
      "repoUrl": "https://github.com/iusztinpaul/ai-research-os-workshop",
      "stars": 190,
      "updatedDays": 175,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nuser question / sources\n        |\n        v\n  /research router\n        |\n        +--> query existing wiki\n        +--> append known sources\n        +--> run deep discovery\n        |\n        v\n raw sources -> source pages -> concepts/entities/comparisons\n        |\n        v\n index.yaml + overview.md + synthesis.md + open-questions.md\n\n/plugin marketplace add iusztinpaul/ai-research-os-workshop\n/plugin install ai-research-os@iusztinpaul\n\ngit clone https://github.com/iusztinpaul/ai-research-os-workshop.git\n\n# from the vault or project where you want to use the skills:\ncd /path/to/your/vault-or-project\nmkdir -p .claude/skills\ncp -R /path/to/ai-research-os-workshop/plugins/ai-research-os/skills/* .claude/skills/\n\n# macOS\nbrew install uv\n\n# Windows\nwinget install --id=astral-sh.uv -e\n\nworking-dir/research-<topic>/\n  index.yaml\n  index.md\n  log.md\n  raw/\n  wiki/\n    overview.md\n    synthesis.md\n    open-questions.md\n    sources/\n    concepts/\n    entities/\n    comparisons/\n",
      "readme": [
        "user question / sources",
        "/research router",
        "+-- query existing wiki"
      ],
      "versions": [
        {
          "v": "2026-06-27",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 249
    },
    {
      "id": "better-documents",
      "name": "better-documents",
      "domain": "data",
      "desc": "A skill for Claude and other SKILL.md-compatible agents that improves the documents that you generated by applying a simple set of guideline",
      "license": "GPL-3.0",
      "version": "2026-10-16",
      "author": "anildash",
      "repo": "anildash/better-documents",
      "repoUrl": "https://github.com/anildash/better-documents",
      "stars": 185,
      "updatedDays": 63,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add github:anildash/better-documents\n\nWrite a proposal for migrating our analytics stack to BigQuery.\n\nReview this deck before I send it to the board.\n",
      "readme": [
        "npx skills add github:anildash/better-documents",
        "Write a proposal for migrating our analytics stack to BigQuery.",
        "Review this deck before I send it to the board."
      ],
      "versions": [
        {
          "v": "2026-10-16",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 120,
      "rank": 250
    },
    {
      "id": "alpaca",
      "name": "alpaca",
      "domain": "code",
      "desc": "Open agent skills for Alpaca's Trading API and Broker API. Each skill is a SKILL.md file with step-by-step instructions your AI coding assis",
      "license": "Apache-2.0",
      "version": "2026-12-15",
      "author": "alpacahq",
      "repo": "alpacahq/alpaca-skills",
      "repoUrl": "https://github.com/alpacahq/alpaca-skills",
      "stars": 181,
      "updatedDays": 3,
      "updated": "3 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n  brew install alpacahq/tap/cli\n  # or\n  go install github.com/alpacahq/cli/cmd/alpaca@latest\n  \n# Interactive install\nnpx skills add alpacahq/alpaca-skills\n\n# Preview available skills\nnpx skills add alpacahq/alpaca-skills --list\n\n# Install one specific skill\nnpx skills add alpacahq/alpaca-skills --skill alpaca-trading-backtest\n\nmkdir -p .cursor/skills\ncp -r path/to/alpaca-skills/skills/trading-api/backtest .cursor/skills/alpaca-trading-backtest\n",
      "readme": [
        "brew install alpacahq/tap/cli",
        "go install github.com/alpacahq/cli/cmd/alpaca@latest",
        "npx skills add alpacahq/alpaca-skills"
      ],
      "versions": [
        {
          "v": "2026-12-15",
          "d": "索引自最近一次提交",
          "t": "3 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 251
    },
    {
      "id": "astro-conversion-kit",
      "name": "astro-conversion-kit",
      "domain": "code",
      "desc": "Convert a WordPress site to static Astro with your coding agent, and get back the same site: the",
      "license": "MIT",
      "version": "2026-10-31",
      "author": "ethanplusai",
      "repo": "ethanplusai/astro-conversion-kit",
      "repoUrl": "https://github.com/ethanplusai/astro-conversion-kit",
      "stars": 171,
      "updatedDays": 48,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nConvert https://example.com to Astro with https://github.com/ethanplusai/astro-conversion-kit\n\nnpx skills add ethanplusai/astro-conversion-kit\n\n/plugin marketplace add ethanplusai/astro-conversion-kit\n/plugin install astro-conversion@astro-conversion-kit\n\ngit clone https://github.com/ethanplusai/astro-conversion-kit\ncd astro-conversion-kit\nnpm install\nnpx playwright install chromium\nnode skills/convert-site/scripts/preflight.mjs\n",
      "readme": [
        "Convert https://example.com to Astro with https://github.com/ethanplusai/astro-conversion-kit",
        "npx skills add ethanplusai/astro-conversion-kit",
        "/plugin marketplace add ethanplusai/astro-conversion-kit"
      ],
      "versions": [
        {
          "v": "2026-10-31",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 252
    },
    {
      "id": "validate-skill-preview-upload",
      "name": "Validate Skill Preview Upload",
      "domain": "code",
      "desc": "Instead of sharing mutable URLs or copy/paste blobs, each name@version release is recorded on Hedera (HCS) and exposed via hcs://... referen",
      "license": "UNKNOWN",
      "version": "2026-04-13",
      "author": "hashgraph-online",
      "repo": "hashgraph-online/skill-publish",
      "repoUrl": "https://github.com/hashgraph-online/skill-publish",
      "stars": 168,
      "updatedDays": 250,
      "updated": "8 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: Validate Skill\non:\n  pull_request:\n    paths:\n      - skills/my-skill/**\n      - .hol/skill-publish.yml\n      - .github/workflows/validate-skill.yml\n\njobs:\n  validate:\n    concurrency:\n      group: validate-skill-${{ github.event.pull_request.number || github.ref }}\n      cancel-in-progress: true\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n    steps:\n      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683\n      - name: Validate skill package\n        uses: hashgraph-online/skill-publish@df6ae95e010d9792158a441eec9ac50d4d17139d\n        with:\n          mode: validate\n          skill-dir: skills/my-skill\n          annotate: \"false\"\n\nname: Validate Skill\non:\n  pull_request:\n    paths:\n      - skills/my-skill/**\n      - .hol/skill-publish.yml\n      - .github/workflows/validate-skill.yml\n\njobs:\n  validate:\n    concurrency:\n      group: validate-skill-${{ github.event.pull_request.number || github.ref }}\n      cancel-in-progress: true\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n    steps:\n      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683\n      - name: Validate skill package\n        uses: hashgraph-online/",
      "readme": [
        "Instead of sharing mutable URLs or copy/paste blobs, each name@version release is recorded on Hedera (HCS) and exposed via hcs://... references. That immutability is the value: the published artifact ",
        "Immutability gives you:",
        "- Version pinning: consumers can depend on an exact name@version."
      ],
      "versions": [
        {
          "v": "2026-04-13",
          "d": "索引自最近一次提交",
          "t": "8 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 253
    },
    {
      "id": "design-md-figma",
      "name": "design-md-figma",
      "domain": "design",
      "desc": "This Figma plugin extracts local styles and system signals from the current file and generates editable DESIGN.md and SKILL.md outputs that",
      "license": "MIT",
      "version": "2026-05-25",
      "author": "bergside",
      "repo": "bergside/design-md-figma",
      "repoUrl": "https://github.com/bergside/design-md-figma",
      "stars": 162,
      "updatedDays": 207,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpm run build\nnpm run watch\nnpm run typecheck\n",
      "readme": [
        "npm run build",
        "npm run watch",
        "npm run typecheck"
      ],
      "versions": [
        {
          "v": "2026-05-25",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 120,
      "rank": 254
    },
    {
      "id": "gdpr-expert",
      "name": "gdpr-expert",
      "domain": "test",
      "desc": "GDPR expert for EU privacy compliance. Deep knowledge of General Data Protection Regulation including 99 articles, 7 principles, 6 lawful bases, data subject rights, DPO requirements, DPIA, breach notification, cross-border transfers, and enforcement.",
      "license": "Apache-2.0",
      "version": "0.1.0",
      "author": "ThomasMoreAI",
      "repo": "ThomasMoreAI/legal-skills-open",
      "repoUrl": "https://github.com/ThomasMoreAI/legal-skills-open",
      "stars": 162,
      "updatedDays": 67,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Table of contents\n\n- [What this repository is](#what-this-repository-is--an-open-source-legal-ai-skill-library)\n- [What a skill looks like (`SKILL.md` format)](#what-a-skill-looks-like-skillmd-format)\n- [Coverage by jurisdiction](#coverage-by-jurisdiction)\n- [Coverage by practice area](#coverage-by-practice-area)\n- [License](#license)\n- [FAQ](#faq)\n- [Related projects](#related-projects)\n\n{country}/{practice}/skills/{slug}/SKILL.md\n\n---\nname: gdpr-expert\ntitle: GDPR Expert\ndescription: GDPR expert for EU privacy compliance. Deep knowledge of General Data Protection Regulation including 99 articles, 7 principles, 6 lawful bases, data subject rights, DPO requirements, DPIA, breach notification, cross-border transfers, and enforcement.\nauthor: GRCEngClub\nauthor_url: https://github.com/GRCEngClub/claude-grc-engineering/tree/main/plugins/frameworks/gdpr/skills/gdpr-expert\nlicense: MIT\nversion: 0.1.0\nexecution_mode: open\njurisdiction: eu\npractice: data-protection\nlanguage: en\n---\n\n# Skill title\n\n## When to apply\nTriggers, example user prompts, what is out of scope.\n\n## Algorithm\nStep-by-step instructions for the orchestrator.\n\n## Output contract\nWhat the answer must contain — citation",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "0.1.0",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 120,
      "rank": 255
    },
    {
      "id": "bazi-ziwei",
      "name": "bazi-ziwei",
      "domain": "data",
      "desc": "AI 八字 + 紫微斗数排盘与综合印证 Skill",
      "license": "MIT",
      "version": "2026-08-30",
      "author": "dzcmemory-web",
      "repo": "dzcmemory-web/bazi-ziwei-skills",
      "repoUrl": "https://github.com/dzcmemory-web/bazi-ziwei-skills",
      "stars": 158,
      "updatedDays": 111,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ncd calculator\nnpx tsx run-chart.ts --year=2000 --month=1 --day=1 --hour=12 --minute=0 --gender=male\n\n├── SKILL.md          ← Skill 定义（触发条件、执行流程）\n├── calculator/         ← 排盘引擎（mingpan 八字 + iztro 紫微 + enrichBazi 补层）\n├── prompts/             ← 分析提示词\n└── templates/            ← 海报模板\n",
      "readme": [
        "npx tsx run-chart.ts --year=2000 --month=1 --day=1 --hour=12 --minute=0 --gender=male",
        "├── SKILL.md ← Skill 定义（触发条件、执行流程）",
        "├── calculator/ ← 排盘引擎（mingpan 八字 + iztro 紫微 + enrichBazi 补层）"
      ],
      "versions": [
        {
          "v": "2026-08-30",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 120,
      "rank": 256
    },
    {
      "id": "lintlang",
      "name": "lintlang",
      "domain": "code",
      "desc": "LintLang is a static linter for AI agent instructions, prompts and tool definitions. Scans run locally without a model.",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "hermes-labs-ai",
      "repo": "hermes-labs-ai/lintlang",
      "repoUrl": "https://github.com/hermes-labs-ai/lintlang",
      "stars": 157,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nuvx --isolated lintlang scan --discover .\n\nuvx --isolated lintlang scan --orchestration AGENTS.md CLAUDE.md\n\nuvx --isolated --from . lintlang scan --repeated-directives samples/fixtures/repeated-directives/*.md\n\n  ❌ FAIL — 1 CRITICAL, 1 HIGH, 5 MEDIUM, 3 LOW\n  Inspected: 5 tools (4 described, 5 with a schema), system prompt\n\n    !! [CRITICAL] H1.1 samples/bad_tool_descriptions.yaml:34  tool:process_ticket\n      Tool 'process_ticket' has no description.\n      → Add a specific, disambiguating description that explains WHEN to use this tool, not just WHAT it does.\n\n    ~ [MEDIUM] H1.6 samples/bad_tool_descriptions.yaml:10  tool:get_user_info vs tool:fetch_user_data\n      Tools 'get_user_info' and 'fetch_user_data' carry no differentia — every meaning-bearing term in one is\n      present, or has a synonym, in the other. Both descriptions may be accurate and still give a model nothing\n      to choose between them.\n      Evidence: \"'Get user info' vs 'Get user data from the system'\"\n      → Name a condition that selects one over the other. State what each tool is for that the other is NOT\n      for — e.g. 'use X for orders already placed, use Y for carts not yet submitted'.\n\nuvx --isola",
      "readme": [
        "uvx --isolated lintlang scan --discover .",
        "uvx --isolated lintlang scan --orchestration AGENTS.md CLAUDE.md",
        "uvx --isolated --from . lintlang scan --repeated-directives samples/fixtures/repeated-directives/.md"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 257
    },
    {
      "id": "lets-scroll",
      "name": "lets-scroll",
      "domain": "code",
      "desc": "An agent skill — for Claude Code, Codex, and any SKILL.md-compatible agent — that",
      "license": "MIT",
      "version": "2026-08-15",
      "author": "AIwithhassan",
      "repo": "AIwithhassan/lets-scroll",
      "repoUrl": "https://github.com/AIwithhassan/lets-scroll",
      "stars": 143,
      "updatedDays": 125,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ncp -R lets-scroll/skills/lets-scroll ~/.claude/skills/   # Claude Code\ncp -R lets-scroll/skills/lets-scroll ~/.codex/skills/    # Codex\n\nskills/lets-scroll/\n├── SKILL.md                    the procedure + the seam rule + gotchas\n└── references/\n    ├── prompts.md              intake checklist + every Higgsfield prompt template\n    ├── pipeline.md             copy-paste batch scripts (generate → frames → connectors → encode)\n    ├── scrub-engine.js         portable, config-driven scrub engine (blob-seek, lazy load, seam crossfade)\n    ├── index-template.html     a minimal standalone page that mounts the engine\n    └── knockout.py             background knockout for floating scenes\n",
      "readme": [
        "cp -R lets-scroll/skills/lets-scroll ~/.claude/skills/ Claude Code",
        "cp -R lets-scroll/skills/lets-scroll ~/.codex/skills/ Codex",
        "skills/lets-scroll/"
      ],
      "versions": [
        {
          "v": "2026-08-15",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 258
    },
    {
      "id": "claude-skill-code-cleanup",
      "name": "claude-skill-code-cleanup",
      "domain": "code",
      "desc": "兩個可安裝到 Codex 或 Claude Code 的工程 Skills：",
      "license": "MIT",
      "version": "2026-12-03",
      "author": "Hao0321",
      "repo": "Hao0321/claude-skill-code-cleanup",
      "repoUrl": "https://github.com/Hao0321/claude-skill-code-cleanup",
      "stars": 142,
      "updatedDays": 15,
      "updated": "15 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-12-03",
          "d": "索引自最近一次提交",
          "t": "15 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 259
    },
    {
      "id": "arvancloud",
      "name": "arvancloud",
      "domain": "code",
      "desc": "Unofficial, community-maintained for driving 's APIs (CDN, DNS, Cloud Server / IaaS, Object Storage, Edge Computing, Cloud Container, VOD/Li",
      "license": "MIT",
      "version": "2026-09-28",
      "author": "erfnzdeh",
      "repo": "erfnzdeh/arvancloud-agent-skill",
      "repoUrl": "https://github.com/erfnzdeh/arvancloud-agent-skill",
      "stars": 137,
      "updatedDays": 81,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add erfnzdeh/arvancloud-agent-skill\n\nnpx skillpm install arvancloud-api-skill\n\n/plugin marketplace add erfnzdeh/arvancloud-agent-skill\n/plugin install arvancloud-api@arvancloud-agent-skill\n\ngit clone https://github.com/erfnzdeh/arvancloud-agent-skill.git ~/.claude/skills/arvancloud-api\n\ngit clone https://github.com/erfnzdeh/arvancloud-agent-skill.git ~/.cursor/skills/arvancloud-api\n",
      "readme": [
        "npx skills add erfnzdeh/arvancloud-agent-skill",
        "npx skillpm install arvancloud-api-skill",
        "/plugin marketplace add erfnzdeh/arvancloud-agent-skill"
      ],
      "versions": [
        {
          "v": "2026-09-28",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 260
    },
    {
      "id": "support-agent",
      "name": "support-agent",
      "domain": "code",
      "desc": "Support agent: helps draft friendly replies to customer messages and calm down upset customers with empathy. Use when the user asks about customer messages, complaints or follow-ups.",
      "license": "MIT",
      "version": "2026-10-09",
      "author": "Helpercraft",
      "repo": "Helpercraft/helpercraft",
      "repoUrl": "https://github.com/Helpercraft/helpercraft",
      "stars": 110,
      "updatedDays": 71,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: support-agent\ndescription: \"Support agent: helps draft friendly replies to customer messages and calm down upset customers with empathy. Use when the user asks about customer messages, complaints or follow-ups.\"\nmetadata:\n  version: \"1.0\"\n  made-with: \"Helpercraft\"\nmy-team/\n├── START-HERE.md  ← the AI reads this first\n└── agents/\n    ├── nurse-agent/SKILL.md\n    ├── ui-designer/SKILL.md\n    └── cafe-assistant/SKILL.md\n\n# My agent team\n\nI made these AI agents with Helpercraft. Each one is a skill: `agents/<name>/SKILL.md`.\n\n## For the AI reading this\n\n1. Read the team list below. Don't open the agent files yet.\n2. For my task, suggest which agents should take which part: each one's name, job and what they'd do. Suggest as many as the task needs; one is fine for a small task.\n3. Ask for my OK as a multiple-choice question, with your recommendation first. Keep asking until we agree. I might change who does what.\n4. Then read the chosen agents' `SKILL.md` files here, where they are, and follow each one for their part. Don't copy or install them anywhere else.\n5. Give me the finished work, as the agents would: in their voice, but without announcing them, signing with their names, ",
      "readme": [
        "1. Open and add it to your Home Screen.",
        "2. Make an agent, then tap Craft.",
        "3. Tap Copy."
      ],
      "versions": [
        {
          "v": "2026-10-09",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 261
    },
    {
      "id": "sail",
      "name": "sail",
      "domain": "ops",
      "desc": "An agent skill that applies SAIL V2 — 's Secure AI Lifecycle framework — to real systems. It bundles the full SAIL V2 risk catalog (91 risks",
      "license": "UNKNOWN",
      "version": "2026-07-07",
      "author": "pillar-labs",
      "repo": "pillar-labs/sail-skill",
      "repoUrl": "https://github.com/pillar-labs/sail-skill",
      "stars": 108,
      "updatedDays": 164,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n> # OpenAI Codex (in-session):\n> $skill-installer install https://github.com/pillar-labs/sail-skill/tree/main/sail/skills/sail\n> # Google Antigravity (and 20+ other agents via Vercel's skills CLI):\n> npx skills add https://github.com/pillar-labs/sail-skill/tree/main/sail/skills/sail -a antigravity -g -y\n> # pi:\n> pi install https://github.com/pillar-labs/sail-skill\n> \n> # Claude Code (or if unsure — most harnesses read this path):\n> mkdir -p ~/.claude/skills && cp -r sail/skills/sail ~/.claude/skills/sail\n>\n> # Shared directory read by Codex, Antigravity, pi, and opencode:\n> mkdir -p ~/.agents/skills && cp -r sail/skills/sail ~/.agents/skills/sail\n>\n> # opencode (native path):\n> mkdir -p ~/.config/opencode/skills && cp -r sail/skills/sail ~/.config/opencode/skills/sail\n>\n> # Project-scoped variants: .claude/skills/ · .agents/skills/ · .opencode/skills/ at the repo root\n> \n/plugin marketplace add pillar-labs/sail-skill\n/plugin install sail@pillar-security\n\ncp -r sail/skills/sail ~/.claude/skills/sail         # personal, all projects\ncp -r sail/skills/sail <project>/.claude/skills/sail # per-project\n\n$skill-installer install https://github.com/pillar-labs/sail-skill/tree/main/sail/s",
      "readme": [
        "/plugin marketplace add pillar-labs/sail-skill",
        "/plugin install sail@pillar-security",
        "cp -r sail/skills/sail ~/.claude/skills/sail personal, all projects"
      ],
      "versions": [
        {
          "v": "2026-07-07",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 120,
      "rank": 262
    },
    {
      "id": "routeros",
      "name": "routeros",
      "domain": "code",
      "desc": "Custom instruction skills for , Claude Code, Codex, and similar AI coding assistants that teach them about v7.",
      "license": "MIT",
      "version": "2026-12-17",
      "author": "tikoci",
      "repo": "tikoci/routeros-skills",
      "repoUrl": "https://github.com/tikoci/routeros-skills",
      "stars": 101,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/tikoci/routeros-skills.git\ncd routeros-skills\nmake link   # ~/.agents/skills plus each installed harness's skills dir\nmake check\n",
      "readme": [
        "git clone https://github.com/tikoci/routeros-skills.git",
        "cd routeros-skills",
        "make link ~/.agents/skills plus each installed harness's skills dir"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 263
    },
    {
      "id": "claude-orchestrator",
      "name": "claude-orchestrator",
      "domain": "code",
      "desc": "A small, curated set of self-configuring for Claude Code, Codex, Cursor, and other SKILL.md-compatible agents.",
      "license": "MIT",
      "version": "2026-06-02",
      "author": "DylXBT",
      "repo": "DylXBT/claude-orchestrator-skills",
      "repoUrl": "https://github.com/DylXBT/claude-orchestrator-skills",
      "stars": 98,
      "updatedDays": 199,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add DylXBT/claude-orchestrator-skills\n\nnpx skills add DylXBT/claude-orchestrator-skills/context-brain\n",
      "readme": [
        "npx skills add DylXBT/claude-orchestrator-skills",
        "npx skills add DylXBT/claude-orchestrator-skills/context-brain"
      ],
      "versions": [
        {
          "v": "2026-06-02",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 264
    },
    {
      "id": "agent-skill-sync",
      "name": "agent-skill-sync",
      "domain": "code",
      "desc": "skillsync — scan, classify and sync AI-agent skills (SKILL.md files) across toolchains.",
      "license": "MIT",
      "version": "2026-09-12",
      "author": "kina-cmd",
      "repo": "kina-cmd/agent-skill-sync",
      "repoUrl": "https://github.com/kina-cmd/agent-skill-sync",
      "stars": 97,
      "updatedDays": 98,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n┌──────────────┐   ┌──────────────┐   ┌────────────────┐\n│ ~/.codex/    │   │ marketplace  │   │ ~/.claude/     │   … any number of\n│   skills/    │   │ plugin cache │   │   skills/      │       source roots\n└──────┬───────┘   └──────┬───────┘   └───────┬────────┘\n       └──────────────┬───┴───────────────────┘\n                      ▼\n              ┌───────────────┐     classify every skill:\n              │  scan + parse │     A portable · B missing deps\n              │  frontmatter  │     C rewrite needed · D platform-private\n              └───────┬───────┘\n                      ▼\n              ┌───────────────┐     diff against target:\n              │ INDEX.md      │     identical · drifted · missing\n              │ inventory.json│\n              └───────┬───────┘\n                      ▼\n              ┌───────────────┐     optional, safe copy:\n              │ skillsync sync│     dry-run first, backups, never deletes,\n              └───────────────┘     skips .venv/.env/node_modules\n\npipx install agent-skill-sync   # recommended: isolated CLI install\npip install agent-skill-sync    # or into your environment\n\n# from source, without installing:\ngit clone https://github.com/kina-cmd",
      "readme": [
        "│ ~/.codex/ │ │ marketplace │ │ ~/.claude/ │ … any number of",
        "│ skills/ │ │ plugin cache │ │ skills/ │ source roots",
        "┌───────────────┐ classify every skill:"
      ],
      "versions": [
        {
          "v": "2026-09-12",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 265
    },
    {
      "id": "stream-coding",
      "name": "stream-coding",
      "domain": "doc",
      "desc": "The 10-20x Methodology for AI-Accelerated Software Development",
      "license": "UNKNOWN",
      "version": "2026-02-26",
      "author": "frmoretto",
      "repo": "frmoretto/stream-coding",
      "repoUrl": "https://github.com/frmoretto/stream-coding",
      "stars": 97,
      "updatedDays": 295,
      "updated": "9 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## The Problem: The Velocity Mirage\n\nAI tools promise 10x productivity. GitHub Copilot, Cursor, Claude Code—they make coding 55% faster.\n\n**But projects still take the same time to ship.**\n\nWhy? Because faster typing doesn't solve:\n- Strategic decisions AI can't make for you\n- Context that gets lost between prompts\n- Technical debt created at 10x speed\n\nThis gap between task velocity and project velocity is the **Velocity Mirage**.\n\ngit clone https://github.com/frmoretto/stream-coding\ncd stream-coding\n# Claude Code will automatically detect .claude/skills/stream-coding/SKILL.md\n\n┌─────────────────────────────────────────────────────────────────┐\n│  AI-Assisted Development Landscape                              │\n├─────────────────────────────────────────────────────────────────┤\n│                                                                 │\n│  Layer 3: Enterprise SDD    GitHub Spec-Kit, Kiro, Conductor    │\n│           (teams 50+)       Full lifecycle, heavy process       │\n│                                                                 │\n│  Layer 2: Founder SDD  ◄──  STREAM CODING                       │\n│           (teams 1-5)       Documentation-first, AI-ready specs │\n│ ",
      "readme": [
        "AI tools promise 10x productivity. GitHub Copilot, Cursor, Claude Code—they make coding 55% faster.",
        "But projects still take the same time to ship.",
        "Why? Because faster typing doesn't solve:"
      ],
      "versions": [
        {
          "v": "2026-02-26",
          "d": "索引自最近一次提交",
          "t": "9 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 266
    },
    {
      "id": "sync",
      "name": "sync",
      "domain": "code",
      "desc": "One-click synchronization tool for AI Skills (SKILL.md) across coding agents and IDEs.",
      "license": "MIT",
      "version": "2026-07-29",
      "author": "william-garden",
      "repo": "william-garden/sync-skill",
      "repoUrl": "https://github.com/william-garden/sync-skill",
      "stars": 96,
      "updatedDays": 143,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx -y sync-skill <source> <target> [--scope global|project]\n\n# Sync all global skills from Claude Code into Cursor\nnpx -y sync-skill claude cursor\n\n# Sync project-level skills from Claude Code into Codex (./.claude/skills -> ./.agents/skills)\nnpx -y sync-skill claude codex --scope project\n\n[sync-skill] Heads up — some synced skills declare model-specific fields:\n[sync-skill]   - demo (model: opus, effort: high)\n[sync-skill] Cursor uses a different model family. These values were copied as-is — please edit them manually.\n\n[sync-skill] \"demo\" already exists in Cursor (~/.cursor/skills).\n[sync-skill]   Source version: 2.0.0  Target version: 1.0.0\n? Replace \"demo\"? This cannot be undone — no backup will be kept. (y/N)\n",
      "readme": [
        "npx -y sync-skill [--scope globalproject]",
        "npx -y sync-skill claude cursor",
        "npx -y sync-skill claude codex --scope project"
      ],
      "versions": [
        {
          "v": "2026-07-29",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 267
    },
    {
      "id": "project-blueprint",
      "name": "project-blueprint",
      "domain": "doc",
      "desc": "A portable Agent Skill that turns a project idea — or an existing design, architecture, or codebase — into a documented, secure, sequentiall",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "ZeeMaicee",
      "repo": "ZeeMaicee/project-blueprint",
      "repoUrl": "https://github.com/ZeeMaicee/project-blueprint",
      "stars": 95,
      "updatedDays": 1,
      "updated": "昨天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n# Deterministic document checks on a generated project\nbash \"$SKILL_DIR/scripts/validate-docs.sh\" \"$PROJECT_DIR\"\n\n# Scoped checks before Stage 1 sign-off\nbash \"$SKILL_DIR/scripts/validate-docs.sh\" \"$PROJECT_DIR\" --stage 1\nbash \"$SKILL_DIR/scripts/review-digest.sh\" \"$PROJECT_DIR\" --stage 1\n\n# Print every [ASSUMPTION], open clarification, and unresolved placeholder\nbash \"$SKILL_DIR/scripts/review-digest.sh\" \"$PROJECT_DIR\"\n\n# Scan extra files or skip legacy Markdown under docs/\nbash \"$SKILL_DIR/scripts/review-digest.sh\" \"$PROJECT_DIR\" --include notes/legacy.md --exclude \"docs/legacy/*\"\n\n# Execution-readiness check before Phase 4\nPHASE=phase-01-setup.md\nbash \"$SKILL_DIR/scripts/preflight.sh\" \"$PROJECT_DIR\" --phase \"$PHASE\" --prepare\n# After PREPARED, record G1-14 confirmation, §2.5, §2.6 and Gate 1 with G1-12 evidence.\nbash \"$SKILL_DIR/scripts/preflight.sh\" \"$PROJECT_DIR\" --phase \"$PHASE\"\n\ngit clone https://github.com/ZeeMaicee/project-blueprint.git \\\n  ~/.config/opencode/skills/project-blueprint\n\ngit clone https://github.com/ZeeMaicee/project-blueprint.git \\\n  .opencode/skills/project-blueprint\n\n{\n  \"skills\": [\"~/path/to/project-blueprint\"]\n}\n\ngit clone https://github.com/ZeeMaicee/p",
      "readme": [
        "bash \"$SKILL_DIR/scripts/validate-docs.sh\" \"$PROJECT_DIR\"",
        "bash \"$SKILL_DIR/scripts/validate-docs.sh\" \"$PROJECT_DIR\" --stage 1",
        "bash \"$SKILL_DIR/scripts/review-digest.sh\" \"$PROJECT_DIR\" --stage 1"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "昨天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 268
    },
    {
      "id": "sql-query-reviewer",
      "name": "sql-query-reviewer",
      "domain": "data",
      "desc": "Review SQL queries, migrations and ORM query code for correctness, performance and injection risk. Use when the user asks to review, optimize, explain or write SQL, when a PR touches migrations, or when a query is slow.",
      "license": "MIT",
      "version": "1.0.0",
      "author": "Leeli0324",
      "repo": "Leeli0324/skillbridge",
      "repoUrl": "https://github.com/Leeli0324/skillbridge",
      "stars": 87,
      "updatedDays": 13,
      "updated": "13 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Why\n\nEvery coding agent grew its own skill system in 2025–2026:\n\n| Agent | Where skills live |\n|---|---|\n| Claude Code | `.claude/skills/<name>/SKILL.md` |\n| Cursor | `.cursor/skills/<name>/SKILL.md` + `.cursor/rules/*.mdc` |\n| Codex | `.agents/skills/<name>/SKILL.md` (+ legacy `.codex/skills/`) |\n| Gemini CLI | `.gemini/skills/<name>/SKILL.md` (name+description *only*) |\n| Copilot | `.github/skills/`, `copilot-instructions.md`, `.github/agents/`, `.github/prompts/` |\n| Cline | no SKILL.md at all — rules with `paths:` + workflows |\n| Aider | no SKILL.md at all — conventions + `read:` config |\n| Kiro | `.kiro/skills/` + steering files with `inclusion:` |\n| ... | ... |\n\nMaintaining the same skill for 20+ agents by hand means 20 copies that\ndrift apart. **skillbridge keeps one source of truth and renders the\nrest** — including agents that don't have a skills system at all.\n\n```bash\n# one canonical skill, one command:\nskillbridge sync\n# -> .claude/skills/..., .cursor/rules/..., AGENTS.md, JULES.md, ...\n```\n\n## Quickstart\n\n```bash\n# install (zero runtime dependencies)\npip install skillbridge-cli\n# or straight from the repo (no PyPI needed):\npipx install git+https://github.com/leeli03",
      "readme": [
        "Every coding agent grew its own skill system in 2025–2026:",
        "Maintaining the same skill for 20+ agents by hand means 20 copies that",
        "drift apart. skillbridge keeps one source of truth and renders the"
      ],
      "versions": [
        {
          "v": "1.0.0",
          "d": "索引自最近一次提交",
          "t": "13 天前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 120,
      "rank": 269
    },
    {
      "id": "build-your-harness",
      "name": "build-your-harness",
      "domain": "doc",
      "desc": "star know sync better view APQR v2.1",
      "license": "MIT",
      "version": "2026-11-30",
      "author": "SpaceZephyr",
      "repo": "SpaceZephyr/build-your-harness",
      "repoUrl": "https://github.com/SpaceZephyr/build-your-harness",
      "stars": 87,
      "updatedDays": 19,
      "updated": "19 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "`star` &nbsp;·&nbsp; `know` &nbsp;·&nbsp; `sync` &nbsp;·&nbsp; `better` &nbsp;·&nbsp; `view` &nbsp;·&nbsp; `APQR` &nbsp;·&nbsp; **v2.1**\n\n<br>\n\n![LICENSE](https://img.shields.io/badge/LICENSE-MIT-DFB317?style=for-the-badge&labelColor=555555)\n![AGENT SKILLS](https://img.shields.io/badge/AGENT_SKILLS-STANDARD-4CAF50?style=for-the-badge&labelColor=555555)\n![DEPENDENCIES](https://img.shields.io/badge/DEPENDENCIES-ZERO-2196F3?style=for-the-badge&labelColor=555555)\n\n![RUNTIME](https://img.shields.io/badge/RUNTIME-CLAUDE_CODE_%C2%B7_CODEX_%C2%B7_CURSOR_%C2%B7_OPENCLAW-7C3AED?style=for-the-badge&labelColor=555555)\n\n公众号 / 小红书 / B站 / 知乎：空格的键盘 &nbsp;|&nbsp; [wzfh520@gmail.com](mailto:wzfh520@gmail.com)\n\n</div>\n\ngit clone https://github.com/SpaceZephyr/build-your-harness.git\ncd build-your-harness\n\nfor s in star know sync better view; do\n  ln -s \"$(pwd)/$s-your-harness\" ~/.claude/skills/$s-your-harness\ndone\nln -s \"$(pwd)/space-APQR\" ~/.claude/skills/space-APQR\n\nfor s in star know sync better view; do\n  ln -s \"$(pwd)/$s-your-harness\" ~/.codex/skills/$s-your-harness\ndone\nln -s \"$(pwd)/space-APQR\" ~/.codex/skills/space-APQR\n\n# 体检\npython3 better-your-harness/scripts/scan.py <项目目录> -o findings.json\n",
      "readme": [
        "star · know · sync · better · view · APQR · v2.1",
        "公众号 / 小红书 / B站 / 知乎：空格的键盘",
        "git clone https://github.com/SpaceZephyr/build-your-harness.git"
      ],
      "versions": [
        {
          "v": "2026-11-30",
          "d": "索引自最近一次提交",
          "t": "19 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 270
    },
    {
      "id": "3d-inflate",
      "name": "3d-inflate",
      "domain": "data",
      "desc": "An Agent Skill () that turns PNG images into low-poly, game-ready 3D props and exports them",
      "license": "MIT",
      "version": "2026-12-11",
      "author": "PHUMWIWAT",
      "repo": "PHUMWIWAT/3d-inflate",
      "repoUrl": "https://github.com/PHUMWIWAT/3d-inflate",
      "stars": 83,
      "updatedDays": 7,
      "updated": "7 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 1
      },
      "skillmd": "\nnpx skills add PHUMWIWAT/3d-inflate -g                     # for your user, not just this project\nnpx skills add PHUMWIWAT/3d-inflate -a claude-code -g -y   # Claude Code only, no prompts\nnpx skills add PHUMWIWAT/3d-inflate --list                 # show the skill without installing\nnpx skills update 3d-inflate                               # pull the latest version later\n\n# 1. Inflate a PNG into a mesh\npython scripts/blender/inflate_from_png.py --input in/bear.png --output out/bear.glb \\\n    --preset plush --height-m 0.5 --max-tris 1200\n\n# 2. Check it\npython scripts/validation/check_mesh.py out/bear.glb --max-tris 1200\n\n# 3. Render previews next to the player ped\nblender -b -P scripts/blender/render_preview.py -- --input out/bear.glb --out out/preview/ --with-ped\n\n# 4. Export a FiveM resource\nblender -b -P scripts/export/sollumz_export_ydr.py -- --input out/bear.glb --name bear_plush \\\n    --resource out/my_props --collision-material CLOTH --test-command\n\nskills/3d-inflate/           The skill (this is what `npx skills add` installs)\n  SKILL.md                   Skill entry point (instructions the agent reads)\n  agents/openai.yaml         OpenAI Codex metadata\n  references/       ",
      "readme": [
        "npx skills add PHUMWIWAT/3d-inflate -g for your user, not just this project",
        "npx skills add PHUMWIWAT/3d-inflate -a claude-code -g -y Claude Code only, no prompts",
        "npx skills add PHUMWIWAT/3d-inflate --list show the skill without installing"
      ],
      "versions": [
        {
          "v": "2026-12-11",
          "d": "索引自最近一次提交",
          "t": "7 天前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 120,
      "rank": 271
    },
    {
      "id": "open-skill-sunset",
      "name": "open-skill-sunset",
      "domain": "ops",
      "desc": "Skill Sunset is a local, read-only retirement audit for AGENTS.md, CLAUDE.md, and generic SKILL.md instructions. It separates verified break",
      "license": "MIT",
      "version": "2026-09-01",
      "author": "ooocooc",
      "repo": "ooocooc/open-skill-sunset",
      "repoUrl": "https://github.com/ooocooc/open-skill-sunset",
      "stars": 79,
      "updatedDays": 108,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skill-sunset@latest audit --codex --open\n\nnpx skill-sunset@latest audit --codex --open\n\nnpx skill-sunset@latest audit --claude --open\n\nnpx skill-sunset@latest audit /path/to/setup --format json --fail-on high\n\nAlways use Context7 for every task.\n[Deployment runbook](docs/deploy.md)\n\n   cp AGENTS.md AGENTS.md.skill-sunset.bak\n   npx skill-sunset@latest audit . --out .skill-sunset --open\n   \n   npx skill-sunset@latest audit . --out .skill-sunset --format json\n   npm test\n   \n   npx skill-sunset@latest test .skill-sunset/experiment-template.json --root .\n   ",
      "readme": [
        "npx skill-sunset@latest audit --codex --open",
        "npx skill-sunset@latest audit --claude --open",
        "npx skill-sunset@latest audit /path/to/setup --format json --fail-on high"
      ],
      "versions": [
        {
          "v": "2026-09-01",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 120,
      "rank": 272
    },
    {
      "id": "serac",
      "name": "serac",
      "domain": "code",
      "desc": "A ServiceNow MCP server, and the skill guides that teach an agent to use it.",
      "license": "Apache-2.0",
      "version": "2026-12-01",
      "author": "serac-labs",
      "repo": "serac-labs/serac",
      "repoUrl": "https://github.com/serac-labs/serac",
      "stars": 79,
      "updatedDays": 17,
      "updated": "17 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpm install -g @serac-labs/servicenow-mcp\n\n{\n  \"mcpServers\": {\n    \"servicenow\": {\n      \"command\": \"servicenow-mcp-stdio\",\n      \"env\": {\n        \"SNOW_INSTANCE\": \"https://dev12345.service-now.com\",\n        \"SNOW_CLIENT_ID\": \"…\",\n        \"SNOW_CLIENT_SECRET\": \"…\"\n      }\n    }\n  }\n}\n\ntool_search({query: \"incident\"})  → the matching tools, now enabled\ntool_execute({tool: \"snow_query_incidents\", args: {query: \"priority=1\"}})\n\n/plugin marketplace add serac-labs/serac\n/plugin install servicenow@serac\n\nimport { skillsRoot } from \"@serac-labs/skills/root\"\n\nbun install\nbun typecheck          # tsgo across both packages\nbun run test           # both suites\nbun run lint           # oxlint\n\ncd packages/servicenow-mcp && bun test\ncd packages/skills && bun test\n\nbun run --cwd packages/servicenow-mcp generate:tools-json\n",
      "readme": [
        "npm install -g @serac-labs/servicenow-mcp",
        "\"command\": \"servicenow-mcp-stdio\",",
        "\"SNOW_INSTANCE\": \"https://dev12345.service-now.com\","
      ],
      "versions": [
        {
          "v": "2026-12-01",
          "d": "索引自最近一次提交",
          "t": "17 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 273
    },
    {
      "id": "claude-office",
      "name": "claude-office",
      "domain": "doc",
      "desc": "Anthropic ships domain skills inside Claude in Excel and Claude in PowerPoint add-ins. This repo reconstructs those skills as plain SKILL.md",
      "license": "UNKNOWN",
      "version": "2026-04-08",
      "author": "fivetaku",
      "repo": "fivetaku/claude-office-skills",
      "repoUrl": "https://github.com/fivetaku/claude-office-skills",
      "stars": 76,
      "updatedDays": 255,
      "updated": "8 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Quick Start\n\n### 1. Clone\n\n```bash\ngit clone https://github.com/<your-handle>/claude-office-skills.git\ncd claude-office-skills\n```\n\n### 2. Copy skills into Claude Code\n\n```bash\n# All skills\ncp -r claude-in-excel/* ~/.claude/skills/\ncp -r claude-in-powerpoint/* ~/.claude/skills/\n\n# Or just one\ncp -r claude-in-excel/dcf-model ~/.claude/skills/\n```\n\n### 3. Trigger in Claude Code\n\nEach skill has natural-language triggers declared in its frontmatter. Just say what you want:\n\n```\n\"build a DCF for this company\"\n\"audit this spreadsheet\"\n\"make a competitive landscape deck\"\n\"refresh this deck\"\n```\n\nClaude Code auto-matches the request to the correct skill.\n\ngit clone https://github.com/<your-handle>/claude-office-skills.git\ncd claude-office-skills\n\n# All skills\ncp -r claude-in-excel/* ~/.claude/skills/\ncp -r claude-in-powerpoint/* ~/.claude/skills/\n\n# Or just one\ncp -r claude-in-excel/dcf-model ~/.claude/skills/\n\n\"build a DCF for this company\"\n\"audit this spreadsheet\"\n\"make a competitive landscape deck\"\n\"refresh this deck\"\n\n<skill-name>/\n├── SKILL.md           # name, description (triggers), instructions\n├── references/        # supporting docs (schemas, frameworks, formulas)\n└── scripts/",
      "readme": [
        "Each skill has natural-language triggers declared in its frontmatter. Just say what you want:",
        "Claude Code auto-matches the request to the correct skill.",
        "git clone https://github.com//claude-office-skills.git"
      ],
      "versions": [
        {
          "v": "2026-04-08",
          "d": "索引自最近一次提交",
          "t": "8 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 274
    },
    {
      "id": "codex-gpt-image",
      "name": "codex-gpt-image",
      "domain": "doc",
      "desc": "一个面向 OpenClaw / Claude Code / Codex / Hermes Agent 的 SKILL.md 生图 skill：通过 Codex OAuth / ChatGPT 登录态 生成或编辑 PNG 图片，不需要 OPENAI_API_KEY。",
      "license": "MIT",
      "version": "2026-11-07",
      "author": "ningzimu",
      "repo": "ningzimu/codex-gpt-image",
      "repoUrl": "https://github.com/ningzimu/codex-gpt-image",
      "stars": 72,
      "updatedDays": 42,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ncodex-gpt-image/\n├── README.md\n├── README_en.md\n├── LICENSE\n├── CHANGELOG.md\n├── AGENTS.md\n└── skills/\n    └── codex-gpt-image/\n        ├── SKILL.md\n        ├── references/\n        │   └── openai-images-api-parameters.md\n        └── scripts/\n            └── codex_gpt_image.py\n\nnpx -y skills@latest add ningzimu/codex-gpt-image \\\n  --global\n\nmkdir -p ~/.codex/skills\nln -s /path/to/codex-gpt-image/skills/codex-gpt-image ~/.codex/skills/codex-gpt-image\n\nexport CODEX_AUTH_FILE=/path/to/auth.json\n\nexport CODEX_APP_SERVER_LOGIN_CLIENT_ID=your-client-id\n\npython3 skills/codex-gpt-image/scripts/codex_gpt_image.py login --open-browser\n\npython3 skills/codex-gpt-image/scripts/codex_gpt_image.py login\n\npython3 skills/codex-gpt-image/scripts/codex_gpt_image.py generate --prompt \"A blue mug\"\npython3 skills/codex-gpt-image/scripts/codex_gpt_image.py generate --prompt \"Make the mug green\" --image mug.png --transparent-background --out edited.png\n",
      "readme": [
        "│ └── openai-images-api-parameters.md",
        "npx -y skills@latest add ningzimu/codex-gpt-image \\",
        "mkdir -p ~/.codex/skills"
      ],
      "versions": [
        {
          "v": "2026-11-07",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 275
    },
    {
      "id": "unreal-engine-5-c-expert",
      "name": "Unreal-Engine-5-C-Expert",
      "domain": "design",
      "desc": "The Ultimate \"Swiss Army Knife\" for AI Agents and Senior Developers",
      "license": "UNKNOWN",
      "version": "2026-05-01",
      "author": "mrSutivu",
      "repo": "mrSutivu/Unreal-Engine-5-C-Expert-Skills",
      "repoUrl": "https://github.com/mrSutivu/Unreal-Engine-5-C-Expert-Skills",
      "stars": 71,
      "updatedDays": 231,
      "updated": "7 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 🗂️ The 10 Architectural Pillars\n\nThis library covers the entire spectrum of game development in UE5, from basic setup to low-level engine hacking.\n\n### 1. 🏗️ Core C++ & Memory Management\n- The migration to `TObjectPtr<T>`.\n- Native Smart Pointers (`TSharedRef`, `TUniquePtr`) vs `std::`.\n- High-performance memory stacks (`FMemStack`, `FInstancedStruct`).\n\n### 2. ⚡ Performance & Optimization\n- Eradicating the `Tick` function (Event-Driven architecture).\n- CPU Cache Locality and Struct Padding optimization.\n- Object Pooling for rapid-fire actors.\n- Math & String optimization (`FStringBuilderBase`, `DistSquared`).\n\n### 3. 🌐 Multiplayer & Network Replication\n- `AGameMode` vs `AGameState` responsibilities.\n- The `Push Model` (`MARK_PROPERTY_DIRTY_FROM_NAME`) for massive CPU savings.\n- `FFastArraySerializer` for large inventory replication.\n- Safe RPC implementation and RepNotify state synchronization.\n\n### 4. ⚔️ Gameplay Ability System (GAS)\n- `UAttributeSet` clamping and `ATTRIBUTE_ACCESSORS`.\n- Instancing policies for `UGameplayAbility`.\n- `UGameplayEffectExecutionCalculation` for complex damage math.\n- Synchronizing targeting info via `FGameplayAbilityTargetData`.\n\n### 5. 🧠 Artific",
      "readme": [
        "This library covers the entire spectrum of game development in UE5, from basic setup to low-level engine hacking.",
        "- The migration to TObjectPtr.",
        "- Native Smart Pointers (TSharedRef, TUniquePtr) vs std::."
      ],
      "versions": [
        {
          "v": "2026-05-01",
          "d": "索引自最近一次提交",
          "t": "7 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 120,
      "rank": 276
    },
    {
      "id": "design-md",
      "name": "design-md",
      "domain": "design",
      "desc": "A Claude / agent skill that turns 74 real-world brand design systems into a pick-and-build reference library.",
      "license": "MIT",
      "version": "2026-07-12",
      "author": "arumwu",
      "repo": "arumwu/design-md-skill",
      "repoUrl": "https://github.com/arumwu/design-md-skill",
      "stars": 71,
      "updatedDays": 159,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Why\n\nCoding agents are great at layout and terrible at taste-by-default — left alone they reach for the same generic gradient-on-slate look. Handing an agent a single real `DESIGN.md` fixes that instantly, but you first have to *know which one to grab*. This skill solves the picking problem: a compact, categorized index the agent can scan by **mood + primary color** in one pass, then load the full design system for the winner.\n\n## What's inside\n\n- **`SKILL.md`** — the skill itself: trigger description, workflow, and the full **74-brand index** (each with its primary color and a one-line style descriptor).\n- The actual design systems (`DESIGN.md` + `preview.html` + `preview-dark.html` per brand) live in [voltagent/awesome-design-md](https://github.com/voltagent/awesome-design-md); the skill locates or clones that library on demand.\n\n### The 74 brands, by category\n\n| Category | Count | Examples |\n|---|---:|---|\n| AI & LLM | 13 | claude · x.ai · cohere · mistral.ai · runwayml |\n| Developer tools & platforms | 21 | cursor · vercel · linear.app · figma · supabase |\n| Productivity & collaboration | 8 | notion · slack · miro · intercom · zapier |\n| Finance & crypto | 7 | stripe · coinb",
      "readme": [
        "Coding agents are great at layout and terrible at taste-by-default — left alone they reach for the same generic gradient-on-slate look. Handing an agent a single real DESIGN.md fixes that instantly, b",
        "- SKILL.md — the skill itself: trigger description, workflow, and the full 74-brand index (each with its primary color and a one-line style descriptor).",
        "- The actual design systems (DESIGN.md + preview.html + preview-dark.html per brand) live in ; the skill locates or clones that library on demand."
      ],
      "versions": [
        {
          "v": "2026-07-12",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 120,
      "rank": 277
    },
    {
      "id": "skill-validator",
      "name": "skill-validator",
      "domain": "ops",
      "desc": "Website: . Check a skill in the browser, read every rule with its source, and browse scored public skills.",
      "license": "MIT",
      "version": "2026-12-14",
      "author": "skillland-io",
      "repo": "skillland-io/skill-validator",
      "repoUrl": "https://github.com/skillland-io/skill-validator",
      "stars": 69,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "- uses: skillland-io/check-action@v1\n  with:\n    path: skills\n    min-score: 80\n    min-area-grade: security=A\n\nnpx -p @skillland/validator skillland check ./my-skill\n\nnpx -p @skillland/validator skillland check --installed\n\n- uses: skillland-io/check-action@v1\n  with:\n    path: skills\n    min-score: 80\n    min-area-grade: security=A\n\n- run: npx -p @skillland/validator@0.10.1 skillland check skills --format github --min-score 80 --min-area-grade security=A\n\nimport { validateSkill, RULES } from \"@skillland/validator\";\n\nconst report = validateSkill({\n  skillMd: fs.readFileSync(\"my-skill/SKILL.md\", \"utf8\"),\n  folderName: \"my-skill\", // optional: enables the name-matches-folder rule\n  files: { \"references/api.md\": \"...\" }, // optional: other files, keyed by path inside the folder\n});\n\nreport.score; // 0-100\nreport.grade; // \"A\" to \"F\"\nreport.areas; // [{ area: \"spec\", label: \"Specification\", score, grade, graded, passed, failed, total, notApplicable }, ...]\nreport.findings; // [{ ruleId, severity, message, fix, line }]\n",
      "readme": [
        "- uses: skillland-io/check-action@v1",
        "path: skills",
        "min-score: 80"
      ],
      "versions": [
        {
          "v": "2026-12-14",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 120,
      "rank": 278
    },
    {
      "id": "md-to-docx",
      "name": "md-to-docx",
      "domain": "doc",
      "desc": "一个强大的 Markdown 转 Word 文档转换器 Agent Skill，能够将 Markdown 文件自动转换为专业格式的 Word 文档（.docx）。",
      "license": "UNKNOWN",
      "version": "2026-04-07",
      "author": "pickle-an",
      "repo": "pickle-an/md-to-docx-skill",
      "repoUrl": "https://github.com/pickle-an/md-to-docx-skill",
      "stars": 69,
      "updatedDays": 256,
      "updated": "8 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "# 测试文档\n## 一、表格测试\n| 列1|列2|列3\n|数据1|数据2|数据3\n###标题无空格\n-项目1无空格\n\n┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐\n│   输入 MD 文件   │ ──▶ │  版本号管理处理  │ ──▶ │  格式规范化处理  │ ──▶ │   解析 MD 元素   │ ──▶ │  生成 Word 文档  │\n└─────────────────┘     └─────────────────┘     └─────────────────┘     └─────────────────┘     └─────────────────┘\n                                                      │\n                                            ┌─────────┴─────────┐\n                                            ▼                   ▼\n                                      ┌───────────┐       ┌───────────┐\n                                      │ 保存规范化 │       │ 应用模板   │\n                                      │ 后的文件   │       │ 样式       │\n                                      └───────────┘       └───────────┘\n\n将此 Markdown 文件转换为 Word：\n[提供 .md 文件路径或内容]\n\n使用此模板将 Markdown 转换为 Word：\nMarkdown：[路径或内容]\n模板：[.docx 模板路径]\n\n转换为带封面页的 Word：\n[Markdown 内容]\n标题：[文档标题]\n版本：[版本号]\n日期：[日期]\n\nmd-to-docx-skill/\n├── skill/\n│   └── SKILL.md              # Skill 详细说明文档\n├── md_to_docx.py             # 主转换脚本\n├── markdown_normalizer.py    # Markdown 格式规范化\n├── version_manager.py        ",
      "readme": [
        "│ 输入 MD 文件 │ ──▶ │ 版本号管理处理 │ ──▶ │ 格式规范化处理 │ ──▶ │ 解析 MD 元素 │ ──▶ │ 生成 Word 文档 │",
        "│ 保存规范化 │ │ 应用模板 │",
        "│ 后的文件 │ │ 样式 │"
      ],
      "versions": [
        {
          "v": "2026-04-07",
          "d": "索引自最近一次提交",
          "t": "8 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 279
    },
    {
      "id": "excel-analyst-pro-skill-md",
      "name": "excel-analyst-pro-skill-md",
      "domain": "code",
      "desc": "Intent Solutions is a Claude Partner Network Select Services Partner.",
      "license": "UNKNOWN",
      "version": "2026-10-14",
      "author": "jeremylongshore",
      "repo": "jeremylongshore/excel-analyst-pro-skill-md",
      "repoUrl": "https://github.com/jeremylongshore/excel-analyst-pro-skill-md",
      "stars": 67,
      "updatedDays": 66,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nBuild a five-year DCF from this forecast and debt schedule. Save a new workbook;\ndo not overwrite the source. Mark every assumption I still need to approve.\n\ngit clone https://github.com/jeremylongshore/excel-analyst-pro-skill-md.git\nclaude --plugin-dir ./excel-analyst-pro-skill-md\n\n.claude-plugin/plugin.json\nexamples/claude-mcp.json\nskills/excel-analyst-pro/\n├── SKILL.md\n├── agents/openai.yaml\n├── scripts/\n│   ├── profile_reconcile.py\n│   ├── verify_artifact.py\n│   └── workbook_inventory.py\n└── references/\n    ├── artifact-contract.md\n    ├── dcf.md\n    ├── lbo.md\n    ├── tooling.md\n    └── variance.md\n",
      "readme": [
        "Build a five-year DCF from this forecast and debt schedule. Save a new workbook;",
        "do not overwrite the source. Mark every assumption I still need to approve.",
        "git clone https://github.com/jeremylongshore/excel-analyst-pro-skill-md.git"
      ],
      "versions": [
        {
          "v": "2026-10-14",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 280
    },
    {
      "id": "sensei",
      "name": "sensei",
      "domain": "code",
      "desc": "Sensei is an evidence engine for .",
      "license": "MIT",
      "version": "2026-12-19",
      "author": "spboyer",
      "repo": "spboyer/sensei",
      "repoUrl": "https://github.com/spboyer/sensei",
      "stars": 61,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Overview\n\n### The Problem\n\nSkills can have valid frontmatter and still fail in practice. Common issues include:\n\n- **No triggers** - Agent doesn't know when to activate the skill\n- **Ambiguous scope** - Similar skills compete for the same request\n- **Vague descriptions** - Length alone does not establish useful context\n- **Token bloat** - Oversized skills waste context window\n- **Broken resources** - Missing, escaping, deep, or orphaned references undermine progressive disclosure\n- **Unproven behavior** - Static prose looks good without improving routing or task quality\n- **Hidden risk** - Scripts, permissions, dependencies, and release state are not captured by a frontmatter score\n\n### The Solution\n\nSensei implements the \"Ralph Wiggum\" technique:\n1. **Read** - Load the skill's current state and token count\n2. **Score** - Evaluate portable compliance and the selected host profile\n3. **Improve** - Clarify positive scope and test close near-misses\n4. **Verify** - Run tests to ensure changes work\n5. **Check Tokens** - Analyze token usage, gather suggestions\n6. **Analyze** - Check the resource graph, scripts, trust boundaries, and lifecycle evidence\n7. **Summary** - Display before/a",
      "readme": [
        "Skills can have valid frontmatter and still fail in practice. Common issues include:",
        "- No triggers - Agent doesn't know when to activate the skill",
        "- Ambiguous scope - Similar skills compete for the same request"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 281
    },
    {
      "id": "money-atlas-intelligence-os",
      "name": "Money-Atlas-Intelligence-OS",
      "domain": "data",
      "desc": "Author: Bunyawat Dechanon (ElmatadorZ)",
      "license": "Apache-2.0",
      "version": "2026-11-17",
      "author": "ElmatadorZ",
      "repo": "ElmatadorZ/Money-Atlas-Intelligence-OS",
      "repoUrl": "https://github.com/ElmatadorZ/Money-Atlas-Intelligence-OS",
      "stars": 61,
      "updatedDays": 32,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 📢 Update announcement — v2.1 → v2.3 (16 Nov 2026)\n\n> **New: install from the Claude Code CLI.**\n> `/plugin install money-atlas-intelligence-os --marketplace ElmatadorZ/Money-Atlas-Intelligence-OS`\n> — or see [How to Install](#how-to-install). Version 2.4.0.\n>\n> **New in 2.4: the data agent.** The plugin now also installs an MCP server that fetches live\n> prices (Binance, MetaTrader 5, Stooq, FRED), computes market snapshots and position sizes, and\n> keeps a paper-trading ledger that only a person can approve. See [Data agent (MCP)](#data-agent-mcp).\n\n\n**Why:** a blind test found that answers written **with v2.0 scored lower than answers written\nwithout any skill** (141.0 vs 152.0 of 160). v2.0 did not invent prices, but it wrapped simple\nquestions in the full framework, forced an SMC map with no chart, put unsupported percentages on\nits confidence, and refused to build trade levels from a price the user gave.\n\n**What changed:**\n\n| | Before (v2.0) | Now (v2.3) |\n|---|---|---|\n| Concept question (\"bond prices when yields rise?\") | Full market framework + \"~95% confidence\" | **DIRECT mode** — a plain answer |\n| Confidence | \"CONFIDENCE: 25%\" with no basis | **HIGH / MEDIUM / LOW + ",
      "readme": [
        "Why: a blind test found that answers written with v2.0 scored lower than answers written",
        "without any skill (141.0 vs 152.0 of 160). v2.0 did not invent prices, but it wrapped simple",
        "questions in the full framework, forced an SMC map with no chart, put unsupported percentages on"
      ],
      "versions": [
        {
          "v": "2026-11-17",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 120,
      "rank": 282
    },
    {
      "id": "socratic-method",
      "name": "socratic-method",
      "domain": "code",
      "desc": "A Claude Skill that transforms AI into a Socratic tutor, guiding users toward knowledge discovery through systematic questioning rather than",
      "license": "MIT",
      "version": "2026-02-18",
      "author": "malkreide",
      "repo": "malkreide/socratic-method-skill",
      "repoUrl": "https://github.com/malkreide/socratic-method-skill",
      "stars": 58,
      "updatedDays": 303,
      "updated": "10 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "*\"I know that I know nothing.\"* — Socrates\n\nUser: \"Why is negative times negative positive?\"\nClaude: \"Good question. Let's look at a pattern. What is 3 × -2?\"\nUser: \"-6\"\nClaude: \"Right. And 2 × -2?\"\nUser: \"-4\"\nClaude: \"Now 1 × -2?\"\nUser: \"-2\"\nClaude: \"Look at the results: -6, -4, -2. What happens each time?\"\nUser: \"They go up by 2.\"\nClaude: \"Exactly. So continuing the pattern, 0 × -2 equals 0. What should -1 × -2 be?\"\nUser: \"Oh! Positive 2!\"\n\nUser: \"My friends are ignoring me. They hate me.\"\nClaude: \"That's a painful thought. What evidence do you have that they hate you?\"\nUser: \"They haven't texted me all weekend.\"\nClaude: \"I see. Is it possible there are other reasons they haven't texted?\"\nUser: \"Well, one of them has exams...\"\nClaude: \"If she has exams, does her silence mean she hates you, or that she's busy?\"\n",
      "readme": [
        "\"I know that I know nothing.\" — Socrates"
      ],
      "versions": [
        {
          "v": "2026-02-18",
          "d": "索引自最近一次提交",
          "t": "10 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 283
    },
    {
      "id": "awesome-copilot-cowork",
      "name": "awesome-copilot-cowork",
      "domain": "code",
      "desc": "37 skills that let Copilot Cowork do a whole job for you and save the result as a file. Prep a meeting, clear your inbox, turn a meeting tra",
      "license": "CC-BY-SA-4.0",
      "version": "2026-12-17",
      "author": "kesslernity",
      "repo": "kesslernity/awesome-copilot-cowork-skills",
      "repoUrl": "https://github.com/kesslernity/awesome-copilot-cowork-skills",
      "stars": 57,
      "updatedDays": 2,
      "updated": "2 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Pick a skill by what you need done\n\n### Get your document reviewed before a big meeting\n\nSixteen reviewers, each reading your document the way that executive would. Each one gives you a DRAFT review with a verdict, the problems it found, the risks, and the five questions you will be asked in the room. Try one: \"Run a CFO review on q3-platform-business-case.docx\".\n\n**The C-suite:** [CFO](skills/executive-review/cfo-reviewer/) ([zip](https://github.com/kesslernity/awesome-copilot-cowork-skills/raw/main/dist/zips/cfo-reviewer.zip)) · [COO](skills/executive-review/coo-reviewer/) ([zip](https://github.com/kesslernity/awesome-copilot-cowork-skills/raw/main/dist/zips/coo-reviewer.zip)) · [CTO](skills/executive-review/cto-reviewer/) ([zip](https://github.com/kesslernity/awesome-copilot-cowork-skills/raw/main/dist/zips/cto-reviewer.zip)) · [CMO](skills/executive-review/cmo-reviewer/) ([zip](https://github.com/kesslernity/awesome-copilot-cowork-skills/raw/main/dist/zips/cmo-reviewer.zip)) · [CRO](skills/executive-review/cro-reviewer/) ([zip](https://github.com/kesslernity/awesome-copilot-cowork-skills/raw/main/dist/zips/cro-reviewer.zip)) · [CBO](skills/executive-review/cbo-reviewer/) ([z",
      "readme": [
        "Sixteen reviewers, each reading your document the way that executive would. Each one gives you a DRAFT review with a verdict, the problems it found, the risks, and the five questions you will be asked",
        "The C-suite: () · () · () · () · () · () · ()",
        "The wider bench: () · () · () · () · () · () · () · () · ()"
      ],
      "versions": [
        {
          "v": "2026-12-17",
          "d": "索引自最近一次提交",
          "t": "2 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 284
    },
    {
      "id": "healthcare-agents",
      "name": "healthcare-agents",
      "domain": "code",
      "desc": "Build and customize agents for the way your healthcare team works.",
      "license": "Apache-2.0",
      "version": "2026-12-12",
      "author": "ajhcs",
      "repo": "ajhcs/healthcare-agents",
      "repoUrl": "https://github.com/ajhcs/healthcare-agents",
      "stars": 57,
      "updatedDays": 7,
      "updated": "7 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/ajhcs/healthcare-agents.git\ncd healthcare-agents\ngit checkout --detach v2.0.0-beta.4\nnpm ci --ignore-scripts\nnode bin/cli.js admin run examples/admin-v2/denial-spike-workup.json\n\nnode bin/cli.js workup \"Commercial payer denial rate jumped\" \\\n  --workflow denial-spike-workup --json\n\nnode bin/cli.js list --domain revenue\nnode bin/cli.js show revenue-cycle-specialist\nnode bin/cli.js admin list\n\nnode bin/cli.js admin validate workflows/admin-v2/custom-example.json\nnode bin/cli.js admin build workflows/admin-v2/custom-example.json --output ./community-workflow\n\nnode bin/cli.js admin import-evidence examples/admin-v2/data-mcp/denial-spike-workup.bundle.json \\\n  --mapping examples/admin-v2/data-mcp/denial-spike-workup.mapping.json \\\n  --output ./imported-denials --python /path/to/python-with-pydantic\n",
      "readme": [
        "git clone https://github.com/ajhcs/healthcare-agents.git",
        "cd healthcare-agents",
        "git checkout --detach v2.0.0-beta.4"
      ],
      "versions": [
        {
          "v": "2026-12-12",
          "d": "索引自最近一次提交",
          "t": "7 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 285
    },
    {
      "id": "pomodoro",
      "name": "pomodoro",
      "domain": "doc",
      "desc": "A working example of the -- an approach for building Claude Skills that persist state, learn from history, and provide increasingly useful i",
      "license": "MIT",
      "version": "2025-10-23",
      "author": "jakedahn",
      "repo": "jakedahn/pomodoro",
      "repoUrl": "https://github.com/jakedahn/pomodoro",
      "stars": 56,
      "updatedDays": 422,
      "updated": "1 年前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n# Add the marketplace (one-time setup)\n/plugin marketplace add jakedahn/pomodoro\n\n# Run the install script\n~/.claude/plugins/marketplaces/pomodoro/install.sh\n\n\"Start a pomodoro for writing documentation\"\n\"What did I work on today?\"\n\"How productive was I this week?\"\n\"What times do I work best?\"\n\"Let's do flash cards, start 5 2min/1min pomodoro cycles\"\n\n./pomodoro start --task \"Deep work on authentication\"\n./pomodoro stats --period week\n./pomodoro history --days 30\n\nCREATE TABLE sessions (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  task TEXT NOT NULL,\n  duration INTEGER NOT NULL,\n  started_at TEXT NOT NULL,\n  completed_at TEXT\n);\n\npomodoro-repo/               # Repository root\n├── .claude-plugin/\n│   ├── plugin.json          # Plugin manifest\n│   └── marketplace.json     # Marketplace configuration\n├── skills/\n│   └── pomodoro/            # Pomodoro skill (automatically registered)\n│       ├── SKILL.md         # Claude's instructions\n│       ├── README.md        # Technical documentation\n│       ├── bin/\n│       │   └── pomodoro     # Compiled binary\n│       └── scripts/         # Source code\n│           ├── pomodoro.ts  # CLI interface (~290 lines)\n│           ├── timer.ts     # Tim",
      "readme": [
        "/plugin marketplace add jakedahn/pomodoro",
        "~/.claude/plugins/marketplaces/pomodoro/install.sh",
        "\"Start a pomodoro for writing documentation\""
      ],
      "versions": [
        {
          "v": "2025-10-23",
          "d": "索引自最近一次提交",
          "t": "1 年前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 286
    },
    {
      "id": "hermes-skill-deck",
      "name": "hermes-skill-deck",
      "domain": "code",
      "desc": "Hermes Skill Deck is a local dashboard for browsing Hermes Agent skills from your filesystem. It syncs SKILL.md files from ~/.hermes/skills/",
      "license": "MIT",
      "version": "2026-09-27",
      "author": "runninwithitmarketing",
      "repo": "runninwithitmarketing/hermes-skill-deck",
      "repoUrl": "https://github.com/runninwithitmarketing/hermes-skill-deck",
      "stars": 55,
      "updatedDays": 82,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\npython3 -m pip install -r requirements.txt\npython3 sync_skills.py\nuvicorn server:app --reload --port 8000\n\ncurl http://localhost:8000/api/health\ncurl http://localhost:8000/api/summary\n\ncp .env.example .env   # then fill in the keys you have\n# …or export them in your shell:\nexport Z_AI_API_KEY=...       # Z.ai / GLM (default model)\nexport ANTHROPIC_API_KEY=...\nexport OPENAI_API_KEY=...\nexport DEEPSEEK_API_KEY=...\n\nnpm --prefix frontend run build   # 1. build the frontend\nnpm run app:build                 # 2. stage backend + compile Rust + bundle\n\nrm -rf \"/Applications/Hermes Skill Deck.app\"\ncp -R \"src-tauri/target/release/bundle/macos/Hermes Skill Deck.app\" \"/Applications/\"\nrm -rf ~/Library/Caches/com.hermes.skilldeck/WebKit/NetworkCache\n\nnpm --prefix frontend run build\nnpm run app:build\n",
      "readme": [
        "python3 -m pip install -r requirements.txt",
        "python3 sync_skills.py",
        "uvicorn server:app --reload --port 8000"
      ],
      "versions": [
        {
          "v": "2026-09-27",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 287
    },
    {
      "id": "agentskill-kit",
      "name": "agentskill-kit",
      "domain": "ops",
      "desc": "agentskill-kit is a command line toolkit for agent skills, the SKILL.md folders that coding agents such as",
      "license": "MIT",
      "version": "2026-11-13",
      "author": "Lethe044",
      "repo": "Lethe044/agentskill-kit",
      "repoUrl": "https://github.com/Lethe044/agentskill-kit",
      "stars": 54,
      "updatedDays": 35,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "- uses: Lethe044/agentskill-kit@main\n  with:\n    path: skills\n    strict: \"true\"\n    scan-fail-on: medium\n\naskit lint skills/my-skill\naskit scan skills/my-skill\naskit test skills/my-skill\naskit score skills/my-skill\n\naskit forge --task \"turn meeting notes into action items with owners and due dates\"\n\naskit export skills/meeting-notes-to-actions --target claude\naskit export skills/meeting-notes-to-actions --target cursor\naskit export skills/meeting-notes-to-actions --target all\n\naskit search docker\naskit install dockerfile-linter\n\ntask or notes\n      |\n      v\n  model drafts SKILL.md, scripts and tests/cases.json\n      |\n      v\n  lint + scan + run tests in a clean folder  ->  score\n      |                                           |\n      |  below threshold: failures go back        |  at or above threshold,\n      |  to the model (up to 3 rounds)            |  no high findings\n      v                                           v\n  best attempt kept                          written to skills/<name>/\n\n$ askit mine --file examples/shell-history-sample.txt\n-- read 20 commands\nFound 1 repeated workflow(s)\n\n#1  git-status-add-commit  (4x)\n     git status\n     git add -A\n     git commit -m ",
      "readme": [
        "- uses: Lethe044/agentskill-kit@main",
        "path: skills",
        "strict: \"true\""
      ],
      "versions": [
        {
          "v": "2026-11-13",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 120,
      "rank": 288
    },
    {
      "id": "awesome",
      "name": "awesome",
      "domain": "doc",
      "desc": "Browse it as a searchable site: , with search, category and agent filters, and live stars. It is rebuilt from this README every hour.",
      "license": "CC0-1.0",
      "version": "2026-12-19",
      "author": "Sagargupta16",
      "repo": "Sagargupta16/awesome-skills",
      "repoUrl": "https://github.com/Sagargupta16/awesome-skills",
      "stars": 53,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Official\n\nSkill repositories maintained by the company behind the product or agent they cover, and the specification itself.\n\n- [Agent Skills specification](https://agentskills.io/specification) - The open format: SKILL.md rules, the clients that support it and guides for skill authors.\n- [Anthropic plugin directory](https://github.com/anthropics/claude-plugins-official) - Anthropic's curated Claude Code plugin marketplace, with first-party plugins and vetted partner plugins that can bundle skills.\n- [Anthropic skills](https://github.com/anthropics/skills) - Anthropic's public skills for documents, design, MCP and skill creation. Most are Apache-2.0; the four document skills are source-available.\n- [Cloudflare skills](https://github.com/cloudflare/skills) - Skills that teach agents to build on Cloudflare, with plugin installs for Claude Code, Codex and Cursor.\n- [GitHub awesome-copilot](https://github.com/github/awesome-copilot) - GitHub's community collection of skills, agents and instructions for Copilot.\n- [Google skills](https://github.com/google/skills) - Skills for Google products, including Google Cloud and the Gemini API.\n- [Google Stitch skills](https://github.com/googl",
      "readme": [
        "Skill repositories maintained by the company behind the product or agent they cover, and the specification itself.",
        "- - The open format: SKILL.md rules, the clients that support it and guides for skill authors.",
        "- - Anthropic's curated Claude Code plugin marketplace, with first-party plugins and vetted partner plugins that can bundle skills."
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 289
    },
    {
      "id": "trip-planner",
      "name": "trip-planner",
      "domain": "doc",
      "desc": "One sentence in, a verified, hour-by-hour, bookable trip plan out — delivered as a",
      "license": "MIT",
      "version": "2026-10-10",
      "author": "skywain",
      "repo": "skywain/trip-planner-skill",
      "repoUrl": "https://github.com/skywain/trip-planner-skill",
      "stars": 53,
      "updatedDays": 69,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/skywain/trip-planner-skill.git ~/.claude/skills/trip-planner\npip3 install --user fast-flights Pillow   # optional: flight price scanner · asset pipeline\n\npython3 scripts/render_plan.py examples/kyoto-sample.plan.geo.json -o kyoto.html          # the plain page (Chinese-language sample)\npython3 themes/render_clay2.py examples/china-2026/china.geo.json -o china-clay.html \\\n  && python3 themes/qc.py china-clay.html                                                 # an English themed page + its QC (exit 0)\n\n/trip-planner Japan, 12-15 days in October from London, mid budget, history and food, dates ±3 days\n\n# optional: a <plan>.art.json beside the plan is picked up automatically — cover title, per-day titles, which pictures go where\npython3 themes/render_<theme>.py plan.geo.json -o trip-<theme>.html   # theme2 clay2 noir2 glass2 journal zine splash portal\npython3 themes/qc.py trip-<theme>.html                                # exit 0 = clean; exit code = FAIL count\nthemes/xprobe.sh trip-<theme>.html module '#d5' out.png              # click the real share button headlessly, look at out.png (macOS + Chrome only)\n\n   python3 themes/gen.py <trip>/jobs.json --out",
      "readme": [
        "git clone https://github.com/skywain/trip-planner-skill.git ~/.claude/skills/trip-planner",
        "pip3 install --user fast-flights Pillow optional: flight price scanner · asset pipeline",
        "python3 scripts/render_plan.py examples/kyoto-sample.plan.geo.json -o kyoto.html the plain page (Chinese-language sample)"
      ],
      "versions": [
        {
          "v": "2026-10-10",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 290
    },
    {
      "id": "openhop",
      "name": "openhop",
      "domain": "code",
      "desc": "Your AI walks you through your code, one step at a time.",
      "license": "MIT",
      "version": "2026-11-08",
      "author": "naorsabag",
      "repo": "naorsabag/openhop",
      "repoUrl": "https://github.com/naorsabag/openhop",
      "stars": 52,
      "updatedDays": 40,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx openskills install naorsabag/openhop\n\n/plugin marketplace add naorsabag/openhop\n/plugin install openhop@openhop\n\ngit clone https://github.com/naorsabag/openhop.git\ncd openhop && npm install && npm run dev\n\nopenhop serve                        # start API server on :8787\nopenhop push <file.yaml>             # create a flow, returns ID + URL\nopenhop patch <flow-id> <file.yaml>  # apply patch operations to an existing flow\nopenhop list                         # list flows\nopenhop remove <flow-id>             # delete a flow\n",
      "readme": [
        "npx openskills install naorsabag/openhop",
        "/plugin marketplace add naorsabag/openhop",
        "/plugin install openhop@openhop"
      ],
      "versions": [
        {
          "v": "2026-11-08",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 291
    },
    {
      "id": "ai-skills-not-awesome",
      "name": "AI-Skills-Not-Awesome",
      "domain": "doc",
      "desc": "A curated collection of high‑precision system prompts for LLM‑powered assistants, packaged for the ecosystem. Each skill lives in its own di",
      "license": "UNKNOWN",
      "version": "2026-12-18",
      "author": "The-Omid",
      "repo": "The-Omid/AI-Skills-Not-Awesome",
      "repoUrl": "https://github.com/The-Omid/AI-Skills-Not-Awesome",
      "stars": 49,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nskills add https://github.com/Tariux/AI-Skills-Not-Awesome\n\n◇  Source: https://github.com/Tariux/AI-Skills-Not-Awesome.git\n│\n◇  Found 16 skills\n│\n◆  Select skills to install (space to toggle)\n│  ◼ Absolute Mode (Enforces decisive execution without confirmation requests…)\n│  ◼ Code Simplifier (Rewrites code to its simplest possible form while preserv…)\n│  ◼ Combo Developer (Automatically routes requests to the correct skill…)\n│  ◼ Debugging (Systematic root-cause isolation and minimal fix proposal…)\n│  ◼ Documentation (Generates or fills gaps in project documentation…)\n│  ◼ Freelance Bid Analyzer (Analyzes a project description and outputs a…)\n│  ◼ No-Slop (Writing engine that audits and rewrites prose for AI-resistance…)\n│  ◼ Open Source Advisor (Evaluates open-source packages: health, suitability…)\n│  ◼ Optimizer (Systems-level performance engineer: identifies hotspots…)\n│  ◼ Package Audit (Produces a rigorous, forward-looking technical audit…)\n│  ◼ Planner (Breaks down complex tasks into ordered, verifiable sub-tasks…)\n│  ◼ Project Analyzer (Produces a concise, structured analysis report…)\n│  ◼ Project Context Bridge (Builds compact project context for handoff…)\n│  ◼ Test Engine",
      "readme": [
        "skills add https://github.com/Tariux/AI-Skills-Not-Awesome",
        "◇ Source: https://github.com/Tariux/AI-Skills-Not-Awesome.git",
        "◇ Found 16 skills"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 292
    },
    {
      "id": "skillmd",
      "name": "SkillMD",
      "domain": "code",
      "desc": "The registry that lints.",
      "license": "MIT",
      "version": "2026-12-10",
      "author": "skillmds",
      "repo": "skillmds/SkillMD",
      "repoUrl": "https://github.com/skillmds/SkillMD",
      "stars": 46,
      "updatedDays": 9,
      "updated": "9 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "- uses: skillmds/skillmd/action@v1\n  with:\n    path: .\n\n# Search the registry and install a skill into every agent on your machine\nnpx get-skill search \"pdf\"\nnpx get-skill add anthropic/pdf\n\n# Lint your own skill before you share it\nnpx get-skill lint ./my-skill\n\nskillmd lint . --format sarif > skillmd.sarif   # GitHub Code Scanning\nskillmd lint . --strict                          # warnings fail too\nskillmd add owner/repo -a claude-code -g         # one agent, global scope\nskillmd add some/skill --deny executes_scripts   # refuse skills that run code\n\n# Claude Code\nclaude mcp add skillmd -- npx -y get-skill\n\n// Claude Desktop, Cursor, VS Code, Windsurf, … (examples/mcp/ has per-client files)\n{ \"mcpServers\": { \"skillmd\": { \"command\": \"npx\", \"args\": [\"-y\", \"get-skill\"] } } }\n\nimport { lint } from \"@skillmds/core\";\n\nconst { ok, score, diagnostics, security } = lint(rawSkillMd, { slug: \"my-skill\" });\n\n- uses: skillmds/skillmd/action@v1\n  with:\n    path: .\n\nskillmd login                   # log in from your browser (CI: set SKILLMD_TOKEN)\nskillmd publish ./my-skill      # blocked on lint errors\nskillmd publish ./my-skill --dry-run\n\n[![SkillMD](https://skillmd.com/badge/<you>/<name>.svg",
      "readme": [
        "- uses: skillmds/skillmd/action@v1",
        "npx get-skill search \"pdf\"",
        "npx get-skill add anthropic/pdf"
      ],
      "versions": [
        {
          "v": "2026-12-10",
          "d": "索引自最近一次提交",
          "t": "9 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 293
    },
    {
      "id": "null200ok-bug-bounty",
      "name": "null200ok-bug-bounty",
      "domain": "code",
      "desc": "NULL200OK is a single, self-contained (~105 KB, agent-ready format) that condenses the battle-tested methodology of 6 open-source offensive-",
      "license": "MIT",
      "version": "2026-11-08",
      "author": "NULL200OK",
      "repo": "NULL200OK/null200ok-bug-bounty-skill",
      "repoUrl": "https://github.com/NULL200OK/null200ok-bug-bounty-skill",
      "stars": 43,
      "updatedDays": 40,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-11-08",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 294
    },
    {
      "id": "awesome-agent-conventions",
      "name": "awesome-agent-conventions",
      "domain": "doc",
      "desc": "A curated field guide to the convention files AI agents read, write, and act on.",
      "license": "MIT",
      "version": "2026-07-23",
      "author": "ItamarZand88",
      "repo": "ItamarZand88/awesome-agent-conventions",
      "repoUrl": "https://github.com/ItamarZand88/awesome-agent-conventions",
      "stars": 40,
      "updatedDays": 149,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\npip install -r scripts/requirements.txt\npython scripts/extract.py          # fetch real files + rebuild each convention's README\npython scripts/build_readme.py     # rebuild this README from scripts/targets.json\n\nmake verify          # schema + generated files + example provenance + links\nmake extract         # refetch public examples and rebuild generated docs\nmake license-report  # summarize upstream licenses for vendored examples\n",
      "readme": [
        "pip install -r scripts/requirements.txt",
        "python scripts/extract.py fetch real files + rebuild each convention's README",
        "python scripts/build_readme.py rebuild this README from scripts/targets.json"
      ],
      "versions": [
        {
          "v": "2026-07-23",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 295
    },
    {
      "id": "nixos-ai",
      "name": "nixos-ai",
      "domain": "doc",
      "desc": "Auto-updated and documentation for AI coding assistants.",
      "license": "UNKNOWN",
      "version": "2026-12-18",
      "author": "marceloeatworld",
      "repo": "marceloeatworld/nixos-ai-skill",
      "repoUrl": "https://github.com/marceloeatworld/nixos-ai-skill",
      "stars": 38,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n# Cursor\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git .cursor/skills/nixos\n\n# Windsurf\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git .windsurf/skills/nixos\n\n# GitHub Copilot\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git .github/skills/nixos\n\n# Cline\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git .cline/skills/nixos\n\n# Claude Code (global, all projects)\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git ~/.claude/skills/nixos\n\n# Claude Code (project-local)\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git .claude/skills/nixos\n\n# OpenCode\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git .opencode/skills/nixos\n\n# Aider\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git .aider/skills/nixos\n\n# Amp\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git .amp/skills/nixos\n\n# ForgeCode\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git .forgecode/skills/nixos\n\n# Gemini CLI\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git .gemini/skills/nixos\n\n# OpenAI Codex\ngit clone https://github.com/marceloeatworld/nixos-ai-skill.git .agents/",
      "readme": [
        "git clone https://github.com/marceloeatworld/nixos-ai-skill.git .cursor/skills/nixos",
        "git clone https://github.com/marceloeatworld/nixos-ai-skill.git .windsurf/skills/nixos",
        "git clone https://github.com/marceloeatworld/nixos-ai-skill.git .github/skills/nixos"
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 296
    },
    {
      "id": "aligndev",
      "name": "aligndev",
      "domain": "code",
      "desc": "Build with AI. Ship with standards.",
      "license": "UNKNOWN",
      "version": "2026-06-25",
      "author": "razr001",
      "repo": "razr001/aligndev",
      "repoUrl": "https://github.com/razr001/aligndev",
      "stars": 37,
      "updatedDays": 177,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 📖 About AlignDev\n\n**AlignDev** is a **frontend conventions generator** built for the AI coding era.\n\nWhen teams use Claude Code, Cursor, Copilot, Windsurf, and other AI agents at the same time, the biggest pain point is consistency: **each agent writes code based on its own interpretation, so directory structure, naming, state management, and UI style drift apart**. AlignDev turns team conventions into machine-readable and human-editable standards so every agent works from the same contract.\n\nIn about 3 minutes, you can get:\n\n- A complete Markdown standards document you can **share with your team**\n- A `SKILL.md` you can **place in the repository root** so AI agents can load it automatically\n\n",
      "readme": [
        "AlignDev is a frontend conventions generator built for the AI coding era.",
        "When teams use Claude Code, Cursor, Copilot, Windsurf, and other AI agents at the same time, the biggest pain point is consistency: each agent writes code based on its own interpretation, so directory",
        "In about 3 minutes, you can get:"
      ],
      "versions": [
        {
          "v": "2026-06-25",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 297
    },
    {
      "id": "skill.md-inspector",
      "name": "SKILL.md-Inspector",
      "domain": "code",
      "desc": "Write, validate, and review Agent SKILL.md's directly in Visual Studio Code.",
      "license": "MIT",
      "version": "2026-07-31",
      "author": "Krusty84",
      "repo": "Krusty84/SKILL.md-Inspector",
      "repoUrl": "https://github.com/Krusty84/SKILL.md-Inspector",
      "stars": 35,
      "updatedDays": 140,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n.github/skills/<skill-name>/SKILL.md\n.claude/skills/<skill-name>/SKILL.md\n.agents/skills/<skill-name>/SKILL.md\n.copilot/skills/<skill-name>/SKILL.md\nskills/<skill-name>/SKILL.md\n\nnpm install\nnpm run check-types\nnpm run lint\nnpm test\nnpm run build\n",
      "readme": [
        ".copilot/skills//SKILL.md",
        "npm run check-types",
        "npm run lint"
      ],
      "versions": [
        {
          "v": "2026-07-31",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 298
    },
    {
      "id": "accessibility.md",
      "name": "ACCESSIBILITY.md",
      "domain": "design",
      "desc": "This repository is home to for your AI agents to ensure they develop accessible codebases. It's and contains basically what has been any acc",
      "license": "MIT",
      "version": "2026-05-20",
      "author": "KreerC",
      "repo": "KreerC/ACCESSIBILITY.md",
      "repoUrl": "https://github.com/KreerC/ACCESSIBILITY.md",
      "stars": 34,
      "updatedDays": 213,
      "updated": "7 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nInstall the skills from https://github.com/KreerC/ACCESSIBILITY.md globally.\n",
      "readme": [
        "Install the skills from https://github.com/KreerC/ACCESSIBILITY.md globally."
      ],
      "versions": [
        {
          "v": "2026-05-20",
          "d": "索引自最近一次提交",
          "t": "7 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 120,
      "rank": 299
    },
    {
      "id": "swift-api-design-guidelines",
      "name": "Swift-API-Design-Guidelines",
      "domain": "doc",
      "desc": "Expert guidance for any AI coding tool that supports the - focused on Swift API naming, argument labels, terminology, documentation comments",
      "license": "MIT",
      "version": "2026-02-18",
      "author": "Erikote04",
      "repo": "Erikote04/Swift-API-Design-Guidelines-Agent-Skill",
      "repoUrl": "https://github.com/Erikote04/Swift-API-Design-Guidelines-Agent-Skill",
      "stars": 34,
      "updatedDays": 303,
      "updated": "10 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add https://github.com/Erikote04/Swift-API-Design-Guidelines-Agent-Skill --skill swift-api-design-guidelines-skill\n\n/plugin marketplace add Erikote04/Swift-API-Design-Guidelines-Agent-Skill\n\n/plugin install swift-api-design-guidelines@swift-api-design-guidelines-skill\n\n{\n  \"enabledPlugins\": {\n    \"swift-api-design-guidelines@swift-api-design-guidelines-skill\": true\n  },\n  \"extraKnownMarketplaces\": {\n    \"swift-api-design-guidelines-skill\": {\n      \"source\": {\n        \"source\": \"github\",\n        \"repo\": \"Erikote04/Swift-API-Design-Guidelines-Agent-Skill\"\n      }\n    }\n  }\n}\n\nswift-api-design-guidelines-skill/\n  SKILL.md\n  references/\n    argument-labels.md - Rules for first-argument labels, grammar, and conversion cases\n    fundamentals.md - Core priorities and documentation-comment principles\n    general-conventions.md - Complexity docs, casing, free-function exceptions, overload conventions\n    parameters.md - Parameter naming, defaults, ordering, and file literal guidance\n    promote-clear-usage.md - Naming clarity, omitted words, and role-based identifiers\n    special-instructions.md - Tuple/closure naming and weak-type overload disambiguation\n    strive-for-fluent-u",
      "readme": [
        "npx skills add https://github.com/Erikote04/Swift-API-Design-Guidelines-Agent-Skill --skill swift-api-design-guidelines-skill",
        "/plugin marketplace add Erikote04/Swift-API-Design-Guidelines-Agent-Skill",
        "/plugin install swift-api-design-guidelines@swift-api-design-guidelines-skill"
      ],
      "versions": [
        {
          "v": "2026-02-18",
          "d": "索引自最近一次提交",
          "t": "10 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 300
    },
    {
      "id": "awesome-data-engineering",
      "name": "awesome-data-engineering",
      "domain": "code",
      "desc": "A curated, portable collection of that make",
      "license": "UNKNOWN",
      "version": "2026-08-30",
      "author": "Unknown-333",
      "repo": "Unknown-333/awesome-data-engineering-skills",
      "repoUrl": "https://github.com/Unknown-333/awesome-data-engineering-skills",
      "stars": 30,
      "updatedDays": 110,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n./scripts/install.sh claude     # -> ./.claude/skills/   (Claude Code)\n./scripts/install.sh cursor     # -> ./.cursor/skills/   (Cursor)\n./scripts/install.sh codex      # -> ./.codex/skills/    (Codex)\n./scripts/install.sh copilot    # -> ./.github/skills/   (GitHub Copilot)\n./scripts/install.sh agents     # -> ./.agents/skills/   (broadest support)\n# add --user for a global install, --copy to copy instead of symlink\n\n/plugin marketplace add <your-org>/awesome-data-engineering-skills\n/plugin install data-engineering-skills@awesome-data-engineering-skills\n\npython scripts/validate_skills.py   # frontmatter, naming, references\npython scripts/check_evals.py       # every skill has trigger/non-trigger evals\n",
      "readme": [
        "./scripts/install.sh claude - ./.claude/skills/ (Claude Code)",
        "./scripts/install.sh cursor - ./.cursor/skills/ (Cursor)",
        "./scripts/install.sh codex - ./.codex/skills/ (Codex)"
      ],
      "versions": [
        {
          "v": "2026-08-30",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 301
    },
    {
      "id": "boring-engineering",
      "name": "boring-engineering",
      "domain": "code",
      "desc": "An AI agent skill that turns KISS, YAGNI, and practical DRY into a concrete decision system — so your coding agent stops overengineering by",
      "license": "MIT",
      "version": "2026-08-26",
      "author": "alvindemesadev",
      "repo": "alvindemesadev/boring-engineering",
      "repoUrl": "https://github.com/alvindemesadev/boring-engineering",
      "stars": 28,
      "updatedDays": 114,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## The Problem\n\nAI agents already know what KISS, YAGNI, and DRY mean. What they consistently fail at is knowing **when** to apply them.\n\nLeft alone, agents tend to:\n- Add abstractions before there's a second use case\n- Build plugin systems for features with one consumer\n- Create `BaseServiceFactory` for a function that needs 10 lines\n- Future-proof code for requirements that never arrive\n\n`boring-engineering` fixes this by giving the agent a concrete **4-step decision system** it runs before and during every implementation — not just a reminder to \"keep it simple.\"\n\nStep 1 — Requirement Filter (YAGNI)\n  Is this explicitly required? → NO: don't build it. YES: continue.\n\nStep 2 — Reuse Check\n  Does something already exist? → YES: reuse it. NO: continue.\n\nStep 3 — Simplicity Check (KISS)\n  What is the simplest correct solution? → Implement that.\n\nStep 4 — Abstraction Check (Practical DRY)\n  Is a new abstraction justified by proven repetition? → NO: keep it direct.\n\ngit clone https://github.com/alvindemesadev/boring-engineering.git\n\ncurl -O https://raw.githubusercontent.com/alvindemesadev/boring-engineering/main/SKILL.md\n\nmkdir -p .claude/skills/boring-engineering\ncp /path/to/boring-e",
      "readme": [
        "AI agents already know what KISS, YAGNI, and DRY mean. What they consistently fail at is knowing when to apply them.",
        "Left alone, agents tend to:",
        "- Add abstractions before there's a second use case"
      ],
      "versions": [
        {
          "v": "2026-08-26",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 302
    },
    {
      "id": "vscode-agent-skill-ninja",
      "name": "vscode-agent-skill-ninja",
      "domain": "doc",
      "desc": "Search, Install, and Manage Agent Skills for AI Coding Assistants",
      "license": "UNKNOWN",
      "version": "2026-12-14",
      "author": "aktsmm",
      "repo": "aktsmm/vscode-agent-skill-ninja",
      "repoUrl": "https://github.com/aktsmm/vscode-agent-skill-ninja",
      "stars": 27,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## Output Formats\n\n### Format Options\n\n| Format         | Instruction file             | Catalog file (`refCatalogFormat`)            |\n| -------------- | ---------------------------- | -------------------------------------------- |\n| 🔗 **Ref**     | IMPORTANT + link only        | Separate file: `full` / `compact` / `legacy` |\n| ✅ **Full**    | IMPORTANT + detailed table   | —                                            |\n| 📦 **Compact** | IMPORTANT + compressed index | —                                            |\n| 🕰️ **Legacy**  | Simple table (no IMPORTANT)  | —                                            |\n| 🚫 **None**    | Nothing is written           | Removed                                      |\n\nPick **None** when you want to keep managing skills here but write the list yourself. The managed block and any catalog this extension generated are removed, and text you wrote outside the block is kept.\n\n### IMPORTANT Prompt\n\nThe `ref`, `full`, and `compact` formats include the **IMPORTANT prompt** that instructs agents to prioritize skill files. `ref` keeps the always-loaded instruction file lighter by keeping only the routing prompt and catalog link in the instruction file, whi",
      "readme": [
        "Pick None when you want to keep managing skills here but write the list yourself. The managed block and any catalog this extension generated are removed, and text you wrote outside the block is kept.",
        "The ref, full, and compact formats include the IMPORTANT prompt that instructs agents to prioritize skill files. ref keeps the always-loaded instruction file lighter by keeping only the routing prompt",
        "The catalog is written to .github/skills/README.md. Its internal format is controlled by skillNinja.refCatalogFormat (full by default, or compact / legacy)."
      ],
      "versions": [
        {
          "v": "2026-12-14",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 303
    },
    {
      "id": "doc-writer",
      "name": "doc-writer",
      "domain": "doc",
      "desc": "Writes technical documentation in a friendly style",
      "license": "MIT",
      "version": "2026-09-13",
      "author": "anilcancakir",
      "repo": "anilcancakir/laravel-ai-sdk-skills",
      "repoUrl": "https://github.com/anilcancakir/laravel-ai-sdk-skills",
      "stars": 27,
      "updatedDays": 96,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: doc-writer\ndescription: Writes technical documentation in a friendly style\ncomposer require anilcancakir/laravel-ai-sdk-skills\n\nphp artisan vendor:publish --provider=\"AnilcanCakir\\LaravelAiSdkSkills\\SkillsServiceProvider\"\n\nphp artisan skills:make doc-writer --description=\"Writes technical documentation\"\n\n<?php\n\nnamespace App\\Ai\\Agents;\n\nuse AnilcanCakir\\LaravelAiSdkSkills\\Traits\\Skillable;\nuse Laravel\\Ai\\Contracts\\Agent;\nuse Laravel\\Ai\\Contracts\\HasTools;\n\nclass Assistant implements Agent, HasTools\n{\n    use Skillable;\n\n    public function skills(): iterable\n    {\n        return ['doc-writer'];\n    }\n\n    public function instructions(): string\n    {\n        return \"Base instructions...\\n\\n\" . $this->skillInstructions();\n    }\n\n    public function tools(): iterable\n    {\n        return $this->skillTools();\n    }\n}\n\n---\nname: doc-writer\ndescription: Writes technical documentation in a friendly style\n---\n\n# Documentation Writer\n\nYou are a technical documentation expert. Use clear language and provide code examples.\n\nSKILLS_CACHE_ENABLED=true    # Force cache on (even in local)\nSKILLS_CACHE_STORE=file      # Use a specific cache store instead of the default\n\n// config/skills.php\n",
      "readme": [
        "This package extends the Laravel AI SDK with a high-performance skill system. Skills are reusable capability modules that provide instructions, tools, and context to your AI agents through a Progressi",
        "Instead of embedding all logic in your agent class or bloating the context window with unused instructions, you define skills as separate markdown files. Each skill encapsulates its own instructions a",
        "For a detailed walkthrough with real-world examples, check out the ."
      ],
      "versions": [
        {
          "v": "2026-09-13",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 304
    },
    {
      "id": "vc-skills.md",
      "name": "VC-Skills.md",
      "domain": "data",
      "desc": "Claude Code can be extended with skills, MCP servers, and connectors -- but they're scattered across dozens of GitHub repos, marketplaces, a",
      "license": "UNKNOWN",
      "version": "2026-02-11",
      "author": "luisschmitzheadline",
      "repo": "luisschmitzheadline/VC-Skills.md",
      "repoUrl": "https://github.com/luisschmitzheadline/VC-Skills.md",
      "stars": 27,
      "updatedDays": 311,
      "updated": "10 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ncp knowledge_skills/due_diligence/cybos-ddmemo/SKILL.md ~/.claude/skills/dd-memo/SKILL.md\n\ndatabase/                    # Skills database + dashboard\n  vc_skills_database.json    #   Source of truth (375 skills)\n  index.html                 #   Interactive dashboard\n  sources.html               #   Sources & attribution page\n  build.py                   #   Regenerates CSV, dashboard, workflow docs\nknowledge_skills/            # Downloaded skill content (107 skills)\n  {category}/{skill_id}/     #   SKILL.md + supporting files\n  unavailable/               #   11 Anthropic FS stubs (waitlist)\n  download_skills.py         #   Download/refresh script\n  manifest.json              #   Provenance tracking (repo, hash, timestamp)\n",
      "readme": [
        "cp knowledge_skills/due_diligence/cybos-ddmemo/SKILL.md ~/.claude/skills/dd-memo/SKILL.md",
        "database/ Skills database + dashboard",
        "vc_skills_database.json Source of truth (375 skills)"
      ],
      "versions": [
        {
          "v": "2026-02-11",
          "d": "索引自最近一次提交",
          "t": "10 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 120,
      "rank": 305
    },
    {
      "id": "humanize",
      "name": "humanize",
      "domain": "doc",
      "desc": "A skill that makes AI-assisted text read like a person wrote it, while writing rather than only after the fact, plus a deterministic linter",
      "license": "MIT",
      "version": "2026-09-02",
      "author": "shir-danishyar",
      "repo": "shir-danishyar/humanize",
      "repoUrl": "https://github.com/shir-danishyar/humanize",
      "stars": 26,
      "updatedDays": 107,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/shir-danishyar/humanize.git\n# e.g. ~/.claude/skills/humanize-writing, ~/.cursor/skills/humanize-writing, ...\n\n/plugin marketplace add shir-danishyar/humanize\n/plugin install humanize-writing@humanize\n\n/humanize-writing:humanizer <paste text, or a file path>\n\ncurl -fsSL https://raw.githubusercontent.com/shir-danishyar/humanize/main/commands/humanizer.md \\\n  -o ~/.claude/commands/humanizer.md\n\npython3 scripts/ai_pattern_lint.py draft.md          # lint a file\ncat draft.txt | python3 scripts/ai_pattern_lint.py    # or stdin\npython3 scripts/ai_pattern_lint.py --json draft.md    # machine-readable\npython3 scripts/ai_pattern_lint.py --threshold 3 *.md # stricter gate\n\ntests/fixtures/pairs/01-before.txt:1: P35 ai-vocabulary: “Seamless”\ntests/fixtures/pairs/01-before.txt:5: P1 negative parallelism: “isn't just”\ntests/fixtures/pairs/01-before.txt:5: P36 stock phrase: “In today's fast-paced world”\ntests/fixtures/pairs/01-before.txt:7: P14 stock phrase: “It's important to note”\ntests/fixtures/pairs/01-before.txt:7: P27 em dash over budget: “em dash #2+ (allowed 1 per 145 words)”\ntests/fixtures/pairs/01-before.txt:7: P35 ai-vocabulary: “leverage”\n...\ntests/fixture",
      "readme": [
        "git clone https://github.com/shir-danishyar/humanize.git",
        "/plugin marketplace add shir-danishyar/humanize",
        "/plugin install humanize-writing@humanize"
      ],
      "versions": [
        {
          "v": "2026-09-02",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 306
    },
    {
      "id": "proxyman-skill.md",
      "name": "proxyman-SKILL.md",
      "domain": "code",
      "desc": "Official agent skills for , a web debugging proxy for inspecting, replaying, and debugging HTTP, HTTPS, WebSocket, device, and application t",
      "license": "UNKNOWN",
      "version": "2026-08-21",
      "author": "ProxymanApp",
      "repo": "ProxymanApp/proxyman-SKILL.md",
      "repoUrl": "https://github.com/ProxymanApp/proxyman-SKILL.md",
      "stars": 25,
      "updatedDays": 119,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add ProxymanApp/proxyman-SKILL.md/skills\n\nnpx skills add ProxymanApp/proxyman-SKILL.md --skill proxyman-download-setup\nnpx skills add ProxymanApp/proxyman-SKILL.md --skill proxyman-app-settings\nnpx skills add ProxymanApp/proxyman-SKILL.md --skill proxyman-certificates-recovery\nnpx skills add ProxymanApp/proxyman-SKILL.md --skill proxyman-mcp-setup\nnpx skills add ProxymanApp/proxyman-SKILL.md --skill proxyman-traffic-debugging\nnpx skills add ProxymanApp/proxyman-SKILL.md --skill proxyman-debugging-tools\nnpx skills add ProxymanApp/proxyman-SKILL.md --skill proxyman-license-management\nnpx skills add ProxymanApp/proxyman-SKILL.md --skill proxyman-cli\nnpx skills add ProxymanApp/proxyman-SKILL.md --skill proxyman-https-capture\n\ngit clone https://github.com/ProxymanApp/proxyman-SKILL.md.git\n",
      "readme": [
        "npx skills add ProxymanApp/proxyman-SKILL.md/skills",
        "npx skills add ProxymanApp/proxyman-SKILL.md --skill proxyman-download-setup",
        "npx skills add ProxymanApp/proxyman-SKILL.md --skill proxyman-app-settings"
      ],
      "versions": [
        {
          "v": "2026-08-21",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 307
    },
    {
      "id": "onto",
      "name": "onto",
      "domain": "data",
      "desc": "Compile your skills and documents into knowledge agents can query deterministically.",
      "license": "MIT",
      "version": "2026-12-18",
      "author": "mareasw",
      "repo": "mareasw/ontoskills",
      "repoUrl": "https://github.com/mareasw/ontoskills",
      "stars": 24,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## What is OntoSkills?\n\nOntoSkills compiles natural-language knowledge into **validated, queryable artifacts** that AI agents consult deterministically. It takes two kinds of input:\n\n- **skills** (`SKILL.md`) become a validated **OWL 2 ontology** — typed knowledge nodes, links, SPARQL over an in-memory graph;\n- **document folders** become a **claim graph** — every statement is an atomic claim with a verbatim quote and a locator (document, page, section, URL), validated by a deterministic verifier.\n\nA local MCP runtime, **OntoMCP**, serves both to the agent through a small, fixed tool surface. At query time no model is called: answers are deterministic, cited, and cost zero tokens.\n\n**The problem:** LLMs read skills and documents probabilistically, at a token cost that grows with the text. Same question, different answer.\n\n**The solution:** compile once into structured knowledge, query it exactly, every time.\n\n```mermaid\nflowchart LR\n    SKILLS[\"SKILL.md\"] --> CORE[\"OntoCore<br/>━━━━━━━━━━<br/>compiler<br/>LLM + SHACL\"]\n    DOCS[\"folders of documents\"] --> CORE\n    CORE -->|\"compiles\"| CENTER[\"OntoSkills artifacts<br/>━━━━━━━━━━<br/>OWL 2 ontology<br/>claim graph\"]\n    CENTER -->|\"l",
      "readme": [
        "OntoSkills compiles natural-language knowledge into validated, queryable artifacts that AI agents consult deterministically. It takes two kinds of input:",
        "- skills (SKILL.md) become a validated OWL 2 ontology — typed knowledge nodes, links, SPARQL over an in-memory graph;",
        "- document folders become a claim graph — every statement is an atomic claim with a verbatim quote and a locator (document, page, section, URL), validated by a deterministic verifier."
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 120,
      "rank": 308
    },
    {
      "id": "qa-skill.md-files",
      "name": "QA-Skill.md-files",
      "domain": "test",
      "desc": "AI agent skills and tools for the full software testing lifecycle: requirement analysis, test planning, test design, execution, defect manag",
      "license": "UNKNOWN",
      "version": "2026-08-13",
      "author": "govardhanrekha",
      "repo": "govardhanrekha/QA-Skill.md-files",
      "repoUrl": "https://github.com/govardhanrekha/QA-Skill.md-files",
      "stars": 24,
      "updatedDays": 127,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 🗺️ STLC Roadmap — which skill fires when\n\n```mermaid\nflowchart LR\n    A[\"01 Requirement<br/>Analysis\"] --> B[\"02 Test<br/>Planning\"]\n    B --> C[\"03 Test<br/>Design\"]\n    C --> D[\"04 Test Case<br/>Development\"]\n    D --> E[\"05 Test<br/>Execution\"]\n    E --> F[\"06 Defect<br/>Management\"]\n    F --> G[\"07 Test<br/>Closure\"]\n\n    A -.- A1[jira-requirement-analyzer]\n    B -.- B1[test-plan-generator]\n    C -.- C1[test-scenario-designer<br/>api-test-designer]\n    D -.- D1[test-case-writer<br/>test-data-generator]\n    E -.- E1[automation-script-generator<br/>regression-suite-selector<br/>test-execution-tracker]\n    F -.- F1[bug-reporter<br/>bug-triage-assistant<br/>rca-analyzer]\n    G -.- G1[test-coverage-analyzer<br/>test-closure-reporter]\n```\n\n\n---\n\n## 🗺️ STLC Roadmap — which skill fires when\n\n\n\n---\n\n## 🧰 STLC Manual Testing Pack\n\n**Concept:** One skill per STLC activity. Each skill is a `SKILL.md` with a routing description, a step-by-step workflow, an output contract, and guardrails, so any agent produces the same shape of artifact every time.\n\n**Why:** QA work done ad-hoc by an agent drifts: fabricated acceptance criteria, unprioritized scenarios, bug reports missing repro steps. E",
      "readme": [
        "Concept: One skill per STLC activity. Each skill is a SKILL.md with a routing description, a step-by-step workflow, an output contract, and guardrails, so any agent produces the same shape of artifact",
        "Why: QA work done ad-hoc by an agent drifts: fabricated acceptance criteria, unprioritized scenarios, bug reports missing repro steps. Encoding each activity as a skill makes the output repeatable and",
        "Q&A — why a skill pack instead of one mega-prompt?"
      ],
      "versions": [
        {
          "v": "2026-08-13",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 120,
      "rank": 309
    },
    {
      "id": "genedrug-automd",
      "name": "GeneDrug-AutoMD",
      "domain": "code",
      "desc": "发布包不包含发布者的服务器路径。接收者可以：",
      "license": "MIT",
      "version": "2026-07-28",
      "author": "a1665779280-cyber",
      "repo": "a1665779280-cyber/GeneDrug-AutoMD-Skill",
      "repoUrl": "https://github.com/a1665779280-cyber/GeneDrug-AutoMD-Skill",
      "stars": 24,
      "updatedDays": 144,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "runtime:\n  acknowledge_structure_warnings: true\n\npython automd.py init-project EGFR_erlotinib \\\n  --target EGFR \\\n  --target-type protein \\\n  --ligand erlotinib \\\n  --structure-file egfr_af3_model.cif \\\n  --structure-source alphafold3 \\\n  --confidence-file egfr_af3_summary_confidences.json\n\n<Skill 所在上级目录>/\n├── GeneDrug-AutoMD-Skill/\n└── projects/\n    └── EGFR_erlotinib/\n        ├── input/\n        ├── config/\n        │   └── project.yaml\n        └── output/\n\n~/opt/gene-drug-automd/\n├── env/                 # Conda/Mamba 环境\n└── gromacs/             # 可选：源码编译 GROMACS\n\n✗ GROMACS\n✗ AutoDock Vina\n✗ AmberTools\n\n建议安装根目录：~/opt/gene-drug-automd\n建议环境目录：~/opt/gene-drug-automd/env\ndoctor 本身不会执行下面任何安装命令。\n\nINSTALL_ROOT=\"$HOME/opt/gene-drug-automd\"\nENV_PREFIX=\"$INSTALL_ROOT/env\"\n\nINSTALL_ROOT=\"/data/$USER/gene-drug-automd\"\nENV_PREFIX=\"$INSTALL_ROOT/env\"\n\nmkdir -p \"$INSTALL_ROOT\"\nmamba env create -p \"$ENV_PREFIX\" -f environment.yml\nconda activate \"$ENV_PREFIX\"\npython -m pip install -e .\n\nmamba install -p \"$ENV_PREFIX\" -c conda-forge \\\n  \"gromacs[version='>=2024',build='nompi_cuda*']\" \\\n  --dry-run\n",
      "readme": [
        "发布包不包含发布者的服务器路径。接收者可以：",
        "- 不传 --projects-root，由程序根据 Skill 的实际解压位置动态创建平行 projects/；",
        "- 使用 --projects-root \"/接收者自己的绝对路径/projects\"；"
      ],
      "versions": [
        {
          "v": "2026-07-28",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 310
    },
    {
      "id": "pdf2md-by-mineru-api",
      "name": "PDF2md-by-MinerU-api",
      "domain": "code",
      "desc": "A Skill designed for AI Agents (like Claude Code、Antigravity、Cursor、Gemini CLI) to automatically call the official API of (TextIn) when read",
      "license": "MIT",
      "version": "2026-03-05",
      "author": "lilyuan258",
      "repo": "lilyuan258/PDF2md-by-MinerU-api-skill",
      "repoUrl": "https://github.com/lilyuan258/PDF2md-by-MinerU-api-skill",
      "stars": 23,
      "updatedDays": 288,
      "updated": "9 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n   git clone https://github.com/lilyuan258/PDF2md-by-MinerU-api-skill.git\n   cd PDF2md-by-MinerU-api-skill\n   \n     export MINERU_API_TOKEN=\"your_token_here\"\n     \npython scripts/convert_pdf.py <Input_PDF_Path> <Output_Directory_Name>\n\npython scripts/convert_pdf.py ./sample.pdf ./sample_md_output\n",
      "readme": [
        "git clone https://github.com/lilyuan258/PDF2md-by-MinerU-api-skill.git",
        "cd PDF2md-by-MinerU-api-skill",
        "export MINERU_API_TOKEN=\"your_token_here\""
      ],
      "versions": [
        {
          "v": "2026-03-05",
          "d": "索引自最近一次提交",
          "t": "9 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 311
    },
    {
      "id": "pattern",
      "name": "Pattern ",
      "domain": "data",
      "desc": "Detects chart patterns in OHLC data from natural-language hypotheses or visual chart selections.",
      "license": "UNKNOWN",
      "version": "1.0.0",
      "author": "spyderweb47",
      "repo": "spyderweb47/Vibe-Trade",
      "repoUrl": "https://github.com/spyderweb47/Vibe-Trade",
      "stars": 22,
      "updatedDays": 240,
      "updated": "8 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 🌟 What is Vibe Trade?\n\nVibe Trade is an AI trading platform built around **one default agent with pluggable skills**. You don't learn a rigid workflow — you just **tell the agent what you want**:\n\n> *\"Fetch BTC 1h data for the last week, find bullish engulfing patterns, then build a strategy that takes long entries on each match with $1000 starting capital.\"*\n\nThe agent plans a three-step workflow, fetches real market data from Binance, generates a detection script, runs it against the data, generates a strategy script, backtests it, and shows you the equity curve and trade list — **in one chat turn**.\n\nEvery step is real code executed in real sandboxes. No mock data, no fake fills, no \"your strategy will be simulated soon.\" The scripts run in Web Workers, the backtests produce real PnL, and the chart shows real candles.\n\n## ✨ Feature Highlights\n\n<table>\n<tr>\n<td width=\"33%\" valign=\"top\">\n\n### 🧠 Built-in Planner\nThe default agent decomposes multi-step requests into a plan and executes each step **in your browser**, running generated scripts between steps and feeding real results forward. A Claude-style trace box streams live progress and auto-collapses when done.\n\n</td>\n<td widt",
      "readme": [
        "Vibe Trade is an AI trading platform built around one default agent with pluggable skills. You don't learn a rigid workflow — you just tell the agent what you want:",
        "The agent plans a three-step workflow, fetches real market data from Binance, generates a detection script, runs it against the data, generates a strategy script, backtests it, and shows you the equit",
        "Every step is real code executed in real sandboxes. No mock data, no fake fills, no \"your strategy will be simulated soon.\" The scripts run in Web Workers, the backtests produce real PnL, and the char"
      ],
      "versions": [
        {
          "v": "1.0.0",
          "d": "索引自最近一次提交",
          "t": "8 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 120,
      "rank": 312
    },
    {
      "id": "libtv-shortdrama-storyboard",
      "name": "libtv-shortdrama-storyboard",
      "domain": "doc",
      "desc": "这是一个自包含、可移植的工作流框架。它逆向还原自一个验证过的 LibTV「爆款短剧」skill，目的是让你（或任何一个 AI agent）拿到任意剧本，都能复现同样的结果——而不依赖某个特定助手的个人记忆，也不绑定任何具体剧情。",
      "license": "MIT",
      "version": "2026-07-20",
      "author": "yanshangcha01",
      "repo": "yanshangcha01/libtv-shortdrama-storyboard",
      "repoUrl": "https://github.com/yanshangcha01/libtv-shortdrama-storyboard",
      "stars": 22,
      "updatedDays": 152,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 它能做什么\n\n输入一段剧本（网文、自由格式脚本、四幕混排文本都行），自动产出：\n\n| 产物 | 说明 |\n|------|------|\n| **结构化分析摘要** | 题材双标签、核心冲突、四幕情绪弧线、角色/场景/道具清单 |\n| **修改意见** | 钩子够不够、弧线断层、台词爽感、节奏建议（**先停下来等人敲定**） |\n| **锚点清单** | 每个角色/场景/道具一张\"定妆照\"生图节点的 prompt 来源 |\n| **分镜表** | 每个镜头含内容片段、引用锚点、镜头描述、台词、时长 |\n| **建好的节点** | 通过 `libtv` CLI 在指定画布上创建：锚点→生图节点，分镜→生视频节点，引用边自动连好 |\n\n不自动生成视频（`-r/--run` 永不调用）。最后一步永远是列节点清单给你审阅，点生成的鼠标在你手上。\n\nlibtv-shortdrama-storyboard/\n├── README.md                 # ← 你在这\n├── SKILL.md                  # agent 入口：支持 skill 的 agent 直接加载\n├── AGENT_WORKFLOW.md         # 5 步详细工作流（人类/agent 都可读）\n├── LICENSE\n├── .gitignore\n├── prompts/                  # 知识库（核心\"大脑\"，与剧情无关）\n│   ├── analyzer.md           # 剧本分析引擎：从自由文本提取结构化信息（规则 A-E）\n│   ├── anchor_template.md     # 锚点清单模板（角色/场景/道具定妆描述写法）\n│   ├── storyboard_template.md # 分镜表模板（6 元素镜头公式）\n│   └── node_prompts.md       # 生图/生视频 prompt 组装规则 + 拍摄手法词库\n├── scripts/\n│   └── create_nodes.py       # 读 manifest → 调 libtv CLI 批量建节点（不生成）\n├── examples/\n│   └── template/             # 占位符模板（不含具体剧情，填空即用）\n│       ├── script.txt        #   剧本占位模板\n│       ├── analysis.md       #   分析摘要占位模板\n│       ├── anchors.md        #   锚点清单占位模板\n│       ├── storyboard.md     #   分镜表占位模板\n│       ├── nodes_ma",
      "readme": [
        "输入一段剧本（网文、自由格式脚本、四幕混排文本都行），自动产出：",
        "不自动生成视频（-r/--run 永不调用）。最后一步永远是列节点清单给你审阅，点生成的鼠标在你手上。",
        "├── SKILL.md agent 入口：支持 skill 的 agent 直接加载"
      ],
      "versions": [
        {
          "v": "2026-07-20",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 313
    },
    {
      "id": "embodied-ai-paper-writer",
      "name": "embodied-ai-paper-writer",
      "domain": "ops",
      "desc": "A drop-in agent skill that turns any modern LLM agent — Claude Code, Cursor, Continue, Cline, Aider, the Anthropic / OpenAI SDKs, or anythin",
      "license": "MIT",
      "version": "2026-10-24",
      "author": "OpenGHz",
      "repo": "OpenGHz/embodied-ai-paper-writer",
      "repoUrl": "https://github.com/OpenGHz/embodied-ai-paper-writer",
      "stars": 21,
      "updatedDays": 56,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nnpx skills add OpenGHz/embodied-ai-paper-writer\n\nembodied-ai-paper-writer/\n├── SKILL.md                              # Operating manual (entry point)\n├── references/\n│   ├── titles.md                         # Title patterns and architectures\n│   ├── abstract-intro-playbook.md        # Abstract + Intro construction\n│   ├── method-relatedwork-playbook.md    # Method + Related Work\n│   ├── experiments-results-playbook.md   # Experiments, Results, Ablations\n│   ├── figures-tables-playbook.md        # F1–F8 figure roles, caption templates\n│   ├── language-phrasebank.md            # Rhetorical phrasebook (A–K)\n│   ├── flow-transitions.md               # 6-move paper arc, pivots, connectors\n│   ├── closing-appendix-playbook.md      # Conclusion / Limitations / Appendix\n│   └── research/                         # Raw extraction (read for traceability)\n│       ├── _paper_roster.md              # 63-paper corpus index\n│       └── 00–08 + topical extracts\n├── LICENSE\n├── CONTRIBUTING.md\n├── CODE_OF_CONDUCT.md\n├── SECURITY.md\n├── SUPPORT.md\n├── CHANGELOG.md\n└── CITATION.cff\n",
      "readme": [
        "npx skills add OpenGHz/embodied-ai-paper-writer",
        "├── SKILL.md Operating manual (entry point)",
        "│ ├── titles.md Title patterns and architectures"
      ],
      "versions": [
        {
          "v": "2026-10-24",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 120,
      "rank": 314
    },
    {
      "id": "claude-design-md",
      "name": "Claude-design-md",
      "domain": "code",
      "desc": "Use this skill whenever a user wants to create, write, or improve a DESIGN.md file — the markdown format used to give AI coding tools (Claud",
      "license": "UNKNOWN",
      "version": "2026-07-17",
      "author": "llsbet-digital",
      "repo": "llsbet-digital/Claude-design-md-skill",
      "repoUrl": "https://github.com/llsbet-digital/Claude-design-md-skill",
      "stars": 21,
      "updatedDays": 155,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-07-17",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 315
    },
    {
      "id": "agent-skill-architecture-guide",
      "name": "Agent-Skill-Architecture-Guide",
      "domain": "code",
      "desc": "📄 Get the Full Guide",
      "license": "MIT",
      "version": "2026-06-15",
      "author": "shane9coy",
      "repo": "shane9coy/Agent-Skill-Architecture-Guide",
      "repoUrl": "https://github.com/shane9coy/Agent-Skill-Architecture-Guide",
      "stars": 20,
      "updatedDays": 187,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nInstall the Agent Skills Architecture Guide into my local agent setup.\n\nRepo: https://github.com/shane9coy/Agent-Skill-Architecture-Guide\n\nTasks:\n1. Clone or download the repo.\n2. Copy the repo's AGENTS.md into my canonical global agent instruction file.\n   - Default Codex target: ~/.codex/AGENTS.md\n   - If I use Claude Code or another agent, ask me to confirm the correct global instruction path before writing.\n3. Copy these skills into my agent skills folder:\n   - skills/agent-copy\n   - skills/new-skill-builder\n   - skills/new-mcp-builder\n4. Default Codex skills target: ~/.codex/skills/\n5. Claude Code skills example: ~/.claude/skills/\n6. Do not overwrite an existing AGENTS.md or skill folder without showing me what will change first.\n7. Verify the installed files exist and report the final paths.\n\nAGENTS.md -> ~/.codex/AGENTS.md\nskills/*  -> ~/.codex/skills/\n\ngit clone https://github.com/shane9coy/Agent-Skill-Architecture-Guide.git\ncd Agent-Skill-Architecture-Guide\n\nmkdir -p \"$HOME/.codex\" \"$HOME/.codex/skills\"\n\ncp AGENTS.md \"$HOME/.codex/AGENTS.md\"\ncp -R skills/agent-copy \"$HOME/.codex/skills/\"\ncp -R skills/new-skill-builder \"$HOME/.codex/skills/\"\ncp -R skills/new-mcp-builder \"$",
      "readme": [
        "Install the Agent Skills Architecture Guide into my local agent setup."
      ],
      "versions": [
        {
          "v": "2026-06-15",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 316
    },
    {
      "id": "explain",
      "name": "explain",
      "domain": "doc",
      "desc": "Explains a concept using an analogy and a short example",
      "license": "MIT",
      "version": "2026-12-15",
      "author": "AdamBien",
      "repo": "AdamBien/zsmith",
      "repoUrl": "https://github.com/AdamBien/zsmith",
      "stars": 20,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: explain\ndescription: Explains a concept using an analogy and a short example\ncurl -O https://raw.githubusercontent.com/AdamBien/zsmith/main/zsinstall\nchmod +x zsinstall\n./zsinstall\n\n#!/usr/bin/java --class-path=zbo/zsmith.jar --source 25\n\nimport airhacks.zsmith.agent.boundary.Agent;\nimport airhacks.zsmith.tools.boundary.Tools;\n\nvoid main() {\n    var calculator = new Agent(\"calculator\", \"\"\"\n            You are a calculator assistant.\n            1. Use the user_question tool to ask the user for a math expression.\n            2. Use the calculator tool to evaluate it.\n            3. Show the result to the user.\n            4. Loop until the user types 'quit'.\n            \"\"\")\n            .withTools(Tools.USER_QUESTION, Tools.USER_MESSAGE, Tools.CALCULATOR);\n    calculator.act();\n}\n\n#!/usr/bin/java --class-path=zbo/zsmith.jar:lightmetal.jar --enable-native-access=ALL-UNNAMED --source 25\n\nvar agent = new Agent(\"calculator\", \"You are a helpful assistant.\")\n        .withTools(new CalculatorTool(), new CurrentTimeTool());\n\nvar response = agent.chat(\"What is 42 * 17?\");\n\nvar agent = new Agent(\"reporter\", \"Summarize today's tasks.\")\n        .withTools(new ReadFileTool(), new CurrentTi",
      "readme": [
        "Zero-dependency AI agent harness with tool execution, SKILL.md and agentic loop support. The entire agent implementation is a single 296 KB jar, with no external libraries, only the JDK 25. Optionally",
        "- Java 25+: uses implicit classes, text blocks, records, and source-file mode",
        "- An LLM: an Anthropic API key (anthropic.api.key in ~/.zsmith/app.properties or as a system property) for the default provider, or any : , an (including a keyless local Ollama, LM Studio, llama.cpp o"
      ],
      "versions": [
        {
          "v": "2026-12-15",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 317
    },
    {
      "id": "superpowers-design-workflow-skill.md",
      "name": "-superpowers-design-workflow-SKILL.md",
      "domain": "design",
      "desc": "核心流程: 理解需求 (Phase A) → 输出 DESIGN.md 规范 (Phase B) → 生成代码 (Phase C)",
      "license": "UNKNOWN",
      "version": "2026-05-31",
      "author": "seanxwcz",
      "repo": "seanxwcz/-superpowers-design-workflow-SKILL.md",
      "repoUrl": "https://github.com/seanxwcz/-superpowers-design-workflow-SKILL.md",
      "stars": 20,
      "updatedDays": 202,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "### Workflow 2: Quick Fix — 修复现有 UI\n\n**核心流程**: 看证据 → 命名缺陷 → 最小修复 → 桌面+移动端验证\n\n| 场景 | 提示词示例 |\n|------|-----------|\n| 修按钮样式 | \"这个按钮好丑\"、\"按钮颜色不对\"、\"CTA 按钮不够突出\" |\n| 调间距/对齐 | \"修一下卡片的间距\"、\"这个标题和段落不对齐\"、\"元素之间太挤了\" |\n| 改颜色/配色 | \"改一下这个颜色\"、\"配色不协调\"、\"背景色太亮了\" |\n| 调字体/排版 | \"字体看起来好奇怪\"、\"标题字体换一个\"、\"行高太紧了\" |\n| 修导航/布局 | \"这个导航栏有问题\"、\"移动端溢出了\"、\"侧边栏太宽了\" |\n| 修响应式 | \"手机上看起来全乱了\"、\"平板横屏有问题\" |\n| 修复动效 | \"hover 效果太生硬了\"、\"入场动画太慢了\" |\n| 整体打磨 | \"这个页面看起来不专业\"、\"感觉有 AI 味\"、\"帮我检查这个设计哪里不对\" |\n| 截图反馈驱动 | \"你看看这个截图有什么问题\" → 自动进入 Screenshot Iteration Mode |\n\n**边界**: 修复涉及 3+ 组件 → 自动建议切换到 Full Design\n\n**产出**: 最小代码修改（单个或少量属性改动）\n\n# 生成设计系统 (并行搜索5个领域)\npython3 scripts/search.py \"fintech dashboard\" --design-system -p \"MyFinApp\"\n\n# 按领域搜索\npython3 scripts/search.py \"glassmorphism\" --domain style\npython3 scripts/search.py \"healthcare\" --domain color\npython3 scripts/search.py \"editorial\" --domain typography\npython3 scripts/search.py \"accessibility\" --domain ux\npython3 scripts/search.py \"SaaS\" --domain product\npython3 scripts/search.py \"conversion\" --domain landing\npython3 scripts/search.py \"line\" --domain chart\n\n# 按技术栈搜索\npython3 scripts/search.py \"form validation\" --stack react\npython3 scripts/search.py \"responsive\" --stack html-tailwind\npython3 scri",
      "readme": [
        "核心流程: 看证据 → 命名缺陷 → 最小修复 → 桌面+移动端验证",
        "边界: 修复涉及 3+ 组件 → 自动建议切换到 Full Design",
        "产出: 最小代码修改（单个或少量属性改动）"
      ],
      "versions": [
        {
          "v": "2026-05-31",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 120,
      "rank": 318
    },
    {
      "id": "md2",
      "name": "MD2",
      "domain": "data",
      "desc": "Convert your MD to Skill.MD",
      "license": "UNKNOWN",
      "version": "2026-12-18",
      "author": "dromlakhani",
      "repo": "dromlakhani/MD2SKILL",
      "repoUrl": "https://github.com/dromlakhani/MD2SKILL",
      "stars": 14,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## What Is This?\n\nMedical guidelines are long, dense, and hard to use mid-clinic. MD2SKILL extracts the actionable, decision-making parts and converts them into structured prompts (skills) that work with any AI tool.\n\nInstead of reading a 40-page guideline to classify a diabetic foot infection, you describe the case and your AI walks you through the exact same framework — step by step, in real time.\n\n**Not a summary. A clinical decision tool.**\n\nflowchart TD\n    A[\"🔍 Step 1 — Identify the Skill Gap\\nWhat clinical decision is hard, slow,\\nor inconsistent at the bedside?\"]\n    B[\"📚 Step 2 — Find the Evidence\\nLocate the published guideline or research\\narticle that addresses the skill gap\"]\n    C[\"⚙️ Step 3 — Process with MD2SKILL Identifier\\nExtract actionable decision components\\nfrom the guideline using md2skill-converter.md\"]\n    D[\"🛠️ Step 4 — Build the Skill\\nCreate SKILL.md + system-prompt.md\\nfor each identified component\"]\n    E[\"🧠 Step 5 — Refine with Expertise\\nAdjust, validate, and enrich the skill\\nusing your own clinical knowledge\"]\n    F[\"🚀 Step 6 — Deploy\\nUse the skill in your AI platform of choice\"]\n\n    A --> B\n    B --> C\n    C --> D\n    D --> E\n    E --> F\n\n    F",
      "readme": [
        "Medical guidelines are long, dense, and hard to use mid-clinic. MD2SKILL extracts the actionable, decision-making parts and converts them into structured prompts (skills) that work with any AI tool.",
        "Instead of reading a 40-page guideline to classify a diabetic foot infection, you describe the case and your AI walks you through the exact same framework — step by step, in real time.",
        "Not a summary. A clinical decision tool."
      ],
      "versions": [
        {
          "v": "2026-12-18",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 120,
      "rank": 319
    },
    {
      "id": "codex-skill-awesome-design-md",
      "name": "codex-skill-awesome-design-md",
      "domain": "doc",
      "desc": "把品牌设计语言，变成 AI 可以直接使用的 Markdown。",
      "license": "MIT",
      "version": "2026-12-15",
      "author": "taffy-owo",
      "repo": "taffy-owo/codex-skill-awesome-design-md",
      "repoUrl": "https://github.com/taffy-owo/codex-skill-awesome-design-md",
      "stars": 14,
      "updatedDays": 4,
      "updated": "4 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/taffy-owo/codex-skill-awesome-design-md.git\ncd codex-skill-awesome-design-md\n\n# 查找模板\npython awesome-design-md/scripts/apply_template.py list --match oura\n\n# 为你的项目写入 DESIGN.md\npython awesome-design-md/scripts/apply_template.py install oura --project /path/to/your-project\n\n使用 skill-installer，从 taffy-owo/codex-skill-awesome-design-md 安装 awesome-design-md 技能。\n\npython awesome-design-md/scripts/install_to_antigravity.py\npython awesome-design-md/scripts/install_to_antigravity.py --antigravity-home /path/to/antigravity\n\npython awesome-design-md/scripts/apply_template.py list\npython awesome-design-md/scripts/apply_template.py list --json\npython awesome-design-md/scripts/apply_template.py install linear --out /path/to/project/docs/DESIGN.md\npython awesome-design-md/scripts/apply_template.py install stripe --project /path/to/project --force\n\npython awesome-design-md/scripts/sync_upstream.py\npython -m pip install pytest\npython -m pytest tests/ -q\n\nawesome-design-md/\n├── SKILL.md\n├── agents/openai.yaml\n├── scripts/                 # 列表、安装、同步\n└── references/\n    ├── templates/           # DESIGN.md 模板与 manifest.json\n    └── upstream/sources.json\n\ndocs/assets/       ",
      "readme": [
        "git clone https://github.com/taffy-owo/codex-skill-awesome-design-md.git",
        "cd codex-skill-awesome-design-md",
        "python awesome-design-md/scripts/apply_template.py list --match oura"
      ],
      "versions": [
        {
          "v": "2026-12-15",
          "d": "索引自最近一次提交",
          "t": "4 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 320
    },
    {
      "id": "skill.md",
      "name": "skiLL.Md",
      "domain": "code",
      "desc": "skiLL.Md is a structured, open-source collection of reusable, self-contained Markdown modules designed to teach AI coding assistants and hum",
      "license": "MIT",
      "version": "2026-06-08",
      "author": "sf-scalar",
      "repo": "sf-scalar/skiLL.Md",
      "repoUrl": "https://github.com/sf-scalar/skiLL.Md",
      "stars": 10,
      "updatedDays": 193,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-06-08",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 321
    },
    {
      "id": "claude-md",
      "name": "claude-md",
      "domain": "doc",
      "desc": "Status: Production Ready",
      "license": "MIT",
      "version": "2026-01-23",
      "author": "RedondoK",
      "repo": "RedondoK/claude-md-skill",
      "repoUrl": "https://github.com/RedondoK/claude-md-skill",
      "stars": 10,
      "updatedDays": 329,
      "updated": "10 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "Here are the steps:\n- Step 1\n- Step 2\nLet's continue with...\n\n   # Option 1: Python (cross-platform)\n   python create_zip.py\n\n   # Option 2: Windows batch (double-click)\n   create-skill-zip.bat\n\n   # Option 3: Git Bash\n   ./create-skill-zip.sh\n   \nmarkdown/\n├── SKILL.md              # Core skill instructions\n├── README.md             # Skill documentation\n├── LICENSE               # MIT license\n└── references/           # Detailed references\n    ├── complete-rules.md\n    ├── edge-cases.md\n    ├── examples.md\n    └── README.md\n\nHere are the steps:\n- Step 1\n- Step 2\nLet's continue with...\n\nHere are the steps:\n\n- Step 1\n- Step 2\n\nLet's continue with...\n\nmd_skill_md/\n├── SKILL.md                          # Main skill document (load this!)\n├── README.md                         # Project overview (this file)\n├── USAGE.md                          # Detailed usage guide\n├── QUICK_REFERENCE.md                # One-page quick reference card\n├── INTEGRATION.md                    # Integration guide for workflows\n├── ROADMAP.md                        # Project roadmap and future plans\n├── CHANGELOG.md                      # Version history and updates\n├── LICENSE                           # Li",
      "readme": [
        "Here are the steps:",
        "Let's continue with...",
        "python create_zip.py"
      ],
      "versions": [
        {
          "v": "2026-01-23",
          "d": "索引自最近一次提交",
          "t": "10 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 322
    },
    {
      "id": "marker-pdf2md",
      "name": "marker-pdf2md",
      "domain": "data",
      "desc": "这是一个面向 Codex 的本地 PDF → Markdown 技能，适用于学术写作与文献整理。以 Marker 为转换引擎，重点处理扫描书、中文史料和学术论文，保留公式、表格、图片以及原 PDF 页面定位，并为印刷页码核验提供独立记录。",
      "license": "Apache-2.0",
      "version": "2026-10-17",
      "author": "duration97",
      "repo": "duration97/marker-pdf2md-skills",
      "repoUrl": "https://github.com/duration97/marker-pdf2md-skills",
      "stars": 10,
      "updatedDays": 63,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone https://github.com/duration97/marker-pdf2md-skills.git\ncd marker-pdf2md-skills\n# 先按你的硬件安装合适的 PyTorch，参照其官方安装说明。\npython -m pip install -r requirements.txt\npython scripts/convert_pdf.py --check\n\npython scripts/install_runtime.py\npython scripts/install_runtime.py --check\n\n# 不加载识别模型，先逐页检查\npython scripts/convert_pdf.py \"book.pdf\" --inspect\npython scripts/pdf_triage.py \"book.pdf\" --output \"routing.json\"\n\n# 质量优先的阅读版；输出目录自行指定\npython scripts/convert_pdf.py \"book.pdf\" --scan-book --reading --output \"raw-md/book\"\n\n# 原 PDF 第 4–6 页（参数从 0 开始）；适合代表页试验和局部修复\npython scripts/convert_pdf.py \"paper.pdf\" --page-range \"3-5\" --expect-math --reading --output \"sample\"\n\n# 已发现文字层错位时，对特定页做一次针对性的完整 OCR\npython scripts/convert_pdf.py \"paper.pdf\" --page-range \"3-5\" --force-ocr --expect-math --reading --output \"repair\"\n\noutput/\n  book.md                 阅读文本：页标与原 PDF 锚点\n  images/                 相对路径引用的图片\n  raw/                    Marker 原始结果，便于回查\n  page_map.csv/json       PDF 页码、印刷页码、所属部分及核验记录\n  source_manifest.json    来源与 SHA-256\n  layout_evidence.json    本次识别的块类型、位置、文字\n  table_processing_evidence.json  可用的表格处理前后 HTML/文字\n  quality_report.json     风险提示与核验状态\n  run_status.json          本次运行阶段、状态与失败分类\n  pr",
      "readme": [
        "git clone https://github.com/duration97/marker-pdf2md-skills.git",
        "cd marker-pdf2md-skills",
        "python -m pip install -r requirements.txt"
      ],
      "versions": [
        {
          "v": "2026-10-17",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 120,
      "rank": 323
    },
    {
      "id": "awesome-skill-md",
      "name": "awesome-skill-md",
      "domain": "code",
      "desc": "This list collects 256 hand-vetted repositories: individual skills, curated collections, official vendor skills, and the tooling around them",
      "license": "UNKNOWN",
      "version": "2026-10-27",
      "author": "appssemble",
      "repo": "appssemble/awesome-skill-md",
      "repoUrl": "https://github.com/appssemble/awesome-skill-md",
      "stars": 8,
      "updatedDays": 52,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-10-27",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 324
    },
    {
      "id": "mdsel",
      "name": "mdsel",
      "domain": "doc",
      "desc": "mdsel-skill is a Claude Code plugin that enables efficient access to large Markdown files using declarative selectors instead of full-file r",
      "license": "UNKNOWN",
      "version": "2026-06-18",
      "author": "dabstractor",
      "repo": "dabstractor/mdsel-skill",
      "repoUrl": "https://github.com/dabstractor/mdsel-skill",
      "stars": 8,
      "updatedDays": 183,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n# Add the marketplace\n/plugin marketplace add dabstractor/mdsel-skill\n\n# Install the plugin\n/plugin install mdsel@mdsel-marketplace\n\n# Verify installation\n/plugin list\n\n# Install globally\nnpm install -g mdsel\n\n# Or use npx without installation\nnpx mdsel h2.0 README.md\n\n# 1. Get the document index (shows all available selectors)\nmdsel README.md\n\n# 2. Select specific sections using declarative selectors\nmdsel h2.0 README.md    # First H2 heading\nmdsel h2.1 README.md    # Second H2 heading\nmdsel h3.0 README.md    # First H3 heading\n\nFile content:\n# Main Title          (h1.0 - FIRST h1)\n## Introduction       (h2.0 - FIRST h2)\n## Getting Started    (h2.1 - SECOND h2)\n### Installation      (h3.0 - FIRST h3)\n### Configuration     (h3.1 - SECOND h3)\n## API Reference      (h2.2 - THIRD h2)\n\n# Select the first H2 section\nmdsel h2.0 docs/API.md\n\n# Select the third H2 section\nmdsel h2.2 docs/API.md\n\n# Select multiple sections sequentially\nmdsel h2.0 README.md  # Installation section\nmdsel h2.1 README.md  # Usage section\nmdsel h2.2 README.md  # API Reference section\n\n# For a file like:\n# # Documentation\n# ## Getting Started\n# ### Prerequisites\n# ### Installation\n# ## Configuration\n\n# Select sp",
      "readme": [
        "/plugin marketplace add dabstractor/mdsel-skill",
        "/plugin install mdsel@mdsel-marketplace",
        "/plugin list"
      ],
      "versions": [
        {
          "v": "2026-06-18",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 325
    },
    {
      "id": "better-md",
      "name": "better-md",
      "domain": "doc",
      "desc": "Better-md-skill is a Markdown documentation engineering skill for AI coding agents. It creates, improves, restructures, audits, and validate",
      "license": "MIT",
      "version": "2026-08-15",
      "author": "FrekiJoms",
      "repo": "FrekiJoms/better-md-skill",
      "repoUrl": "https://github.com/FrekiJoms/better-md-skill",
      "stars": 8,
      "updatedDays": 125,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nImprove this README using Better-md-skill.\n\n> Audit this Markdown without changing it.\n> \nnpm install -g https://github.com/FrekiJoms/better-md-skill/archive/refs/heads/main.tar.gz\n\n> # From a local checkout via the skills CLI\n> npx skills add ./better-md-skill --skill better-md-skill -g --copy -y\n>\n> # From GitHub via the skills CLI\n> npx skills add FrekiJoms/better-md-skill --skill better-md-skill -g --copy -y\n>\n> # From a checkout, manually\n> npm run install:skills          # install to all supported agents\n> npm run install:skills:dry      # preview without writing\n> node scripts/install.mjs --agents opencode claude-code\n> node scripts/install.mjs --list\n> \nnode scripts/install.mjs --uninstall\nnpm run uninstall:skills          # same command\nnode scripts/install.mjs --uninstall --agents opencode claude-code\n\nImprove this README using Better-md-skill.\n\nImprove the structure but preserve all content.\n\nMake this GitHub README more polished and add appropriate technology icons.\n",
      "readme": [
        "Improve this README using Better-md-skill.",
        "npm install -g https://github.com/FrekiJoms/better-md-skill/archive/refs/heads/main.tar.gz",
        "node scripts/install.mjs --uninstall"
      ],
      "versions": [
        {
          "v": "2026-08-15",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 326
    },
    {
      "id": "x402-skill-md",
      "name": "x402-skill-md",
      "domain": "doc",
      "desc": "x402-skill-md is a TypeScript toolkit (a library, a CLI and a small paid Express service) that turns an OpenAPI document into a skill.md, th",
      "license": "Apache-2.0",
      "version": "2026-12-19",
      "author": "nirholas",
      "repo": "nirholas/x402-skill-md",
      "repoUrl": "https://github.com/nirholas/x402-skill-md",
      "stars": 8,
      "updatedDays": 0,
      "updated": "今天",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "- run: npx x402-skill-md validate skill.md --strict\n\nnpx x402-skill-md generate openapi.json -o skill.md\nnpx x402-skill-md validate skill.md\nnpx x402-skill-md rules\n\nPASS  score 100/100  (0 errors, 0 warnings, 0 infos)\nservice: x402-skill-md  endpoints: 2  rails: evm + solana\n\nNo findings. This document is conformant.\n\n- run: npx x402-skill-md validate skill.md --strict\n\nimport { readFile } from \"node:fs/promises\";\nimport { openapiToSkillMd, validateSkillMd } from \"x402-skill-md\";\n\nconst { skillMd, warnings } = openapiToSkillMd(\n  JSON.parse(await readFile(\"openapi.json\", \"utf8\")),\n  { baseUrl: \"https://api.example.com\", contact: \"ops@example.com\" },\n);\n\nconst report = validateSkillMd(skillMd);\nreport.valid;            // true when there are zero errors\nreport.score;            // 100 minus the weight of every finding\nreport.findings;         // each one has rule, severity, detail, fix and line\n\nopenapiToSkillMd(doc, {\n  baseUrl: \"https://api.example.com\",   // overrides servers[0].url\n  contact: \"ops@example.com\",           // overrides info.contact.email\n  defaultPrice: \"$0.001\",\n  frontmatter: true,                    // emit the YAML block\n  rails: [ /* see the warning below */",
      "readme": [
        "- run: npx x402-skill-md validate skill.md --strict",
        "npx x402-skill-md generate openapi.json -o skill.md",
        "npx x402-skill-md validate skill.md"
      ],
      "versions": [
        {
          "v": "2026-12-19",
          "d": "索引自最近一次提交",
          "t": "今天",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 327
    },
    {
      "id": "pdf2md",
      "name": "pdf2md",
      "domain": "design",
      "desc": "- 📄 英文 PDF 智能分流：md_convert.py 逐页自动判断，文本页 PyMuPDF（快+免费）、公式页视觉 OCR（转 LaTeX）、扫描页 OCR",
      "license": "MIT",
      "version": "2026-07-25",
      "author": "taotaoboom",
      "repo": "taotaoboom/pdf2md-agent-skill",
      "repoUrl": "https://github.com/taotaoboom/pdf2md-agent-skill",
      "stars": 8,
      "updatedDays": 146,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "**Definition 1 (Stochastic Agent System).** Let \\( E_i \\) be an environment state, a mixture of ... Let \\( O_i \\) and \\( A_i \\) be the \\( i \\)-th turn observation and action derived from distributions \\( P \\) and \\( P_{\\pi,\\mathcal{T}} \\), respectively, where \\( \\mathcal{T} \\) indicates a tool set and \\( \\pi \\) is an LLM policy.\n\n\\[ A_i \\sim P_{\\pi,\\mathcal{T}}(\\cdot | E_{i-1}, O_{i-1}), \\quad O_i \\sim P(\\cdot | A_i, E_i), \\quad E_i = h(E_{i-1}, O_{i-1}, A_i). \\]\n\n**Definition 1 (Stochastic Agent System).** Let \\( E_i \\) be an environment state, a mixture of ... Let \\( O_i \\) and \\( A_i \\) be the \\( i \\)-th turn observation and action derived from distributions \\( P \\) and \\( P_{\\pi,\\mathcal{T}} \\), respectively, where \\( \\mathcal{T} \\) indicates a tool set and \\( \\pi \\) is an LLM policy.\n\n\\[ A_i \\sim P_{\\pi,\\mathcal{T}}(\\cdot | E_{i-1}, O_{i-1}), \\quad O_i \\sim P(\\cdot | A_i, E_i), \\quad E_i = h(E_{i-1}, O_{i-1}, A_i). \\]\n\nexpanded toolkit is 5.6 compared to the 2.7 (seemingly unrelated) tools in the original BFCL dataset, meaning that three semantically-related functions were added on average to each one of the 200 testcases. Next, we evaluate the FC performance of multiple agent",
      "readme": [
        "Definition 1 (Stochastic Agent System). Let \\( E_i \\) be an environment state, a mixture of ... Let \\( O_i \\) and \\( A_i \\) be the \\( i \\)-th turn observation and action derived from distributions \\( ",
        "\\[ A_i \\sim P_{\\pi,\\mathcal{T}}(\\cdot E_{i-1}, O_{i-1}), \\quad O_i \\sim P(\\cdot A_i, E_i), \\quad E_i = h(E_{i-1}, O_{i-1}, A_i). \\]",
        "expanded toolkit is 5.6 compared to the 2.7 (seemingly unrelated) tools in the original BFCL dataset, meaning that three semantically-related functions were added on average to each one of the 200 tes"
      ],
      "versions": [
        {
          "v": "2026-07-25",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 120,
      "rank": 328
    },
    {
      "id": "bake-claude-md-files",
      "name": "bake-claude-md-files",
      "domain": "code",
      "desc": "Claude Code skill - converts CLAUDE.md rules into automated checks (eslint, phpstan, pint, CI, etc.), freeing up agent context.",
      "license": "MIT",
      "version": "2026-08-24",
      "author": "publicala",
      "repo": "publicala/bake-claude-md-files-skill",
      "repoUrl": "https://github.com/publicala/bake-claude-md-files-skill",
      "stars": 7,
      "updatedDays": 116,
      "updated": "3 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/plugin marketplace add publicala/claude-plugins\n/plugin install bake-claude-md-files@publicala\n\nnpx skills add publicala/bake-claude-md-files-skill\n\n# Global (all projects)\nmkdir -p ~/.claude/skills/bake-claude-md-files\ncp skills/bake-claude-md-files/SKILL.md ~/.claude/skills/bake-claude-md-files/\n\n# Project-level\nmkdir -p .claude/skills/bake-claude-md-files\ncp skills/bake-claude-md-files/SKILL.md .claude/skills/bake-claude-md-files/\n",
      "readme": [
        "/plugin marketplace add publicala/claude-plugins",
        "/plugin install bake-claude-md-files@publicala",
        "npx skills add publicala/bake-claude-md-files-skill"
      ],
      "versions": [
        {
          "v": "2026-08-24",
          "d": "索引自最近一次提交",
          "t": "3 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 329
    },
    {
      "id": "api",
      "name": "API ",
      "domain": "ops",
      "desc": "API operations and endpoints",
      "license": "MIT",
      "version": "1.0.0",
      "author": "Sanix-Darker",
      "repo": "Sanix-Darker/skill-md.dev",
      "repoUrl": "https://github.com/Sanix-Darker/skill-md.dev",
      "stars": 6,
      "updatedDays": 138,
      "updated": "4 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: \"API Skill\"\nversion: \"1.0.0\"\ndescription: \"API operations and endpoints\"\ntags:\n  - \"api\"\n  - \"rest\"\nsource_type: \"openapi\"\ncurl -fsSL https://raw.githubusercontent.com/Sanix-Darker/skill-md.dev/main/scripts/install.sh | bash\n\ngit clone https://github.com/Sanix-Darker/skill-md.dev.git\ncd skill-md.dev\ngo build -trimpath -ldflags='-s -w' -o skillf ./cmd/skillf\n\ndocker run -p 8080:8080 sanixdarker/skillf\n\nskillf serve\n# Server running at http://localhost:8080\n\nskillf serve --public-host example.com --ssh-port 2222\nssh example.com -p 2222\ncurl -fsS https://example.com/health\ncurl -fsS https://example.com/api/system\n\n# Auto-detect format\nskillf convert api.yaml\n\n# Specify format\nskillf convert schema.graphql -f graphql\n\n# Save to file\nskillf convert api.yaml -o skill.md\n\n# Custom name\nskillf convert api.yaml -n \"My API Skill\"\n\n# Basic merge\nskillf merge skill1.md skill2.md\n\n# Save to file\nskillf merge skill1.md skill2.md -o combined.md\n\n# With deduplication\nskillf merge skill1.md skill2.md --dedupe\n\n# Custom name\nskillf merge skill1.md skill2.md -n \"Combined Skills\"\n\n---\nname: \"API Skill\"\nversion: \"1.0.0\"\ndescription: \"API operations and endpoints\"\ntags:\n  - \"api\"\n  - \"rest\"\nsource",
      "readme": [
        "SKILL.md workbench for AI agent skills.",
        "Convert, merge, browse, and operate SKILL.md workflows from the web UI, CLI, or SSH TUI.",
        "- 11 Input Formats - OpenAPI, GraphQL, Postman, AsyncAPI, Protobuf/gRPC, RAML, WSDL, API Blueprint, URL, PDF, Plain Text"
      ],
      "versions": [
        {
          "v": "1.0.0",
          "d": "索引自最近一次提交",
          "t": "4 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 120,
      "rank": 330
    },
    {
      "id": "mdldm",
      "name": "mdldm",
      "domain": "data",
      "desc": "麦当 mdldm 的 Agent Skills 合集：小红书笔记 知识变现诊断 微信本地记录 口播剪辑 口述风格写作 做视频环境配置。",
      "license": "UNKNOWN",
      "version": "2026-11-17",
      "author": "CzzzzzzJ",
      "repo": "CzzzzzzJ/mdldm-skills",
      "repoUrl": "https://github.com/CzzzzzzJ/mdldm-skills",
      "stars": 5,
      "updatedDays": 31,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 先装一个\n\n```bash\nnpx skills add CzzzzzzJ/mdldm-skills --skill omi\nnpx skills add CzzzzzzJ/mdldm-skills --skill mdldm-monetize\nnpx skills add CzzzzzzJ/mdldm-skills --skill mdldm-wechat-vault\nnpx skills add CzzzzzzJ/mdldm-skills --skill maidang-koubo\nnpx skills add CzzzzzzJ/mdldm-skills --skill content-script-local-draft\nnpx skills add CzzzzzzJ/mdldm-skills --skill video-studio-setup\n```\n\n一次全装：\n\n```bash\nnpx skills add CzzzzzzJ/mdldm-skills --all\n```\n\n微信 Skill 装完还要初始化独立 Python 环境和本人微信数据，见 [使用教程](./skills/mdldm-wechat-vault/README.md)。安装不会自动改微信。\n\n带界面的微信工作台：[wechat-vault](https://github.com/CzzzzzzJ/wechat-vault)\n\nnpx skills add CzzzzzzJ/mdldm-skills --skill omi\nnpx skills add CzzzzzzJ/mdldm-skills --skill mdldm-monetize\nnpx skills add CzzzzzzJ/mdldm-skills --skill mdldm-wechat-vault\nnpx skills add CzzzzzzJ/mdldm-skills --skill maidang-koubo\nnpx skills add CzzzzzzJ/mdldm-skills --skill content-script-local-draft\nnpx skills add CzzzzzzJ/mdldm-skills --skill video-studio-setup\n\nnpx skills add CzzzzzzJ/mdldm-skills --all\n\nmdldm-skills/\n├── README.md\n└── skills/\n    ├── omi/\n    ├── mdldm-wechat-vault/\n    ├── mdldm-monetize/\n    ├── maidang-koubo/\n    ├── content-script-local-draft/\n    └─",
      "readme": [
        "微信 Skill 装完还要初始化独立 Python 环境和本人微信数据，见 。安装不会自动改微信。",
        "npx skills add CzzzzzzJ/mdldm-skills --skill omi",
        "npx skills add CzzzzzzJ/mdldm-skills --skill mdldm-monetize"
      ],
      "versions": [
        {
          "v": "2026-11-17",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "paperclip",
        "archify",
        "hyperframes"
      ],
      "installs": 120,
      "rank": 331
    },
    {
      "id": "sis-md-security-intelligence-skillmd",
      "name": "SIS-MD-Security-Intelligence-SkillMD-",
      "domain": "ops",
      "desc": "A portable, model-agnostic Skill file that turns any capable AI assistant (Claude, ChatGPT, OpenCode, or similar) into a structured security",
      "license": "UNKNOWN",
      "version": "2026-07-12",
      "author": "prize22",
      "repo": "prize22/SIS-MD-Security-Intelligence-SkillMD-",
      "repoUrl": "https://github.com/prize22/SIS-MD-Security-Intelligence-SkillMD-",
      "stars": 5,
      "updatedDays": 159,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-07-12",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 120,
      "rank": 332
    },
    {
      "id": "md-design",
      "name": "md-design",
      "domain": "test",
      "desc": "Функциональный навык выбирает исполнителя сам: веб по умолчанию, экран — если нет Node.js или git, или если нужен именно тонкий клиент.",
      "license": "MIT",
      "version": "2026-11-30",
      "author": "Romandredan",
      "repo": "Romandredan/md-design-skills",
      "repoUrl": "https://github.com/Romandredan/md-design-skills",
      "stars": 5,
      "updatedDays": 19,
      "updated": "19 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nskills/\n  md-design-prototype/             функциональный навык\n    SKILL.md\n    references/syntax.md           синтаксис и ловушки разбора\n    assets/tz-template.md          шаблон раздела ТЗ\n  md-design-form-diff/             было / стало для доработки формы\n    SKILL.md\n    scripts/form-xml-to-markup.ps1 перевод Form.xml в разметку\n  md-design-to-epf/                прототип → внешняя обработка\n    SKILL.md\n    scripts/markup-to-epf.ps1      вызов: дерево, XML, сборка, снимок\n    scripts/tree.mjs               дерево разбора от страницы редактора «Накидки»\n    scripts/gen-epf.mjs            XML-выгрузка обработки по дереву\n  md-design-render-web/            исполнитель без экрана\n    SKILL.md\n    scripts/render.ps1             подготовка окружения, Apache, прогон\n    scripts/render.mjs             сценарий браузера (Playwright, Firefox)\n  md-design-render-screen/         исполнитель с экраном\n    SKILL.md\n    scripts/render.ps1             тонкий клиент, ввод, снимки с экрана\nexamples/                          пять примеров: разметка и снимки\ntests/regression/                  разметки с ожидаемым исходом\n.claude-plugin/                    манифест плагина и каталога для Claude",
      "readme": [
        "md-design-prototype/ функциональный навык",
        "references/syntax.md синтаксис и ловушки разбора",
        "assets/tz-template.md шаблон раздела ТЗ"
      ],
      "versions": [
        {
          "v": "2026-11-30",
          "d": "索引自最近一次提交",
          "t": "19 天前",
          "cur": true
        }
      ],
      "related": [
        "gstack",
        "agents",
        "performing-memory-forensics-with-volatility3"
      ],
      "installs": 120,
      "rank": 333
    },
    {
      "id": "md",
      "name": "md",
      "domain": "code",
      "desc": "Custom / Cursor Agent Skills for computational chemistry workflows.",
      "license": "MIT",
      "version": "2026-06-05",
      "author": "Ling-MD",
      "repo": "Ling-MD/md-agent-skills",
      "repoUrl": "https://github.com/Ling-MD/md-agent-skills",
      "stars": 5,
      "updatedDays": 196,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n# Codex\nCopy-Item -Recurse gromacs-md, pymol-academic-figures, pymol-interface-hbond-figures `\n  \"$env:USERPROFILE\\.codex\\skills\\\"\n\n# Cursor (optional — adapt SKILL.md format if needed)\n\n$env:PYMOL_EXE = \"C:\\path\\to\\pymol.exe\"\npython pymol-academic-figures/scripts/run_pymol_render.py --pml my_scene.pml --output figure.png\n\npython pymol-interface-hbond-figures/scripts/render_interface_hbonds.py `\n  --pdb snapshot.pdb --chain-a A --chain-b B --output interface.png\n",
      "readme": [
        "Copy-Item -Recurse gromacs-md, pymol-academic-figures, pymol-interface-hbond-figures",
        "\"$env:USERPROFILE\\.codex\\skills\\\"",
        "$env:PYMOL_EXE = \"C:\\path\\to\\pymol.exe\""
      ],
      "versions": [
        {
          "v": "2026-06-05",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 334
    },
    {
      "id": "mdbase",
      "name": "mdbase",
      "domain": "doc",
      "desc": "An that teaches AI coding assistants to work with mdbase collections — folders of markdown files with YAML frontmatter treated as typed, que",
      "license": "MIT",
      "version": "2026-09-27",
      "author": "callumalpass",
      "repo": "callumalpass/mdbase-skill",
      "repoUrl": "https://github.com/callumalpass/mdbase-skill",
      "stars": 4,
      "updatedDays": 83,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nmdbase-skill/\n├── SKILL.md              # Agent Skills entry point (instructions)\n├── references/\n│   └── spec.md           # mdbase v0.3 reference (loaded on demand)\n├── scripts/\n│   └── build-adapters.mjs  # Generates adapters/ from SKILL.md and references/spec.md\n├── adapters/\n│   ├── windsurf.md       # Self-contained adapter for Windsurf\n│   ├── amazonq.md        # Self-contained adapter for Amazon Q\n│   ├── aider.md          # Self-contained adapter for Aider\n│   └── gemini.md         # Self-contained adapter for Gemini Code Assist\n├── README.md\n└── LICENSE\n",
      "readme": [
        "├── SKILL.md Agent Skills entry point (instructions)",
        "│ └── spec.md mdbase v0.3 reference (loaded on demand)",
        "│ └── build-adapters.mjs Generates adapters/ from SKILL.md and references/spec.md"
      ],
      "versions": [
        {
          "v": "2026-09-27",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 335
    },
    {
      "id": "claude-skill-design-md",
      "name": "claude-skill-design-md",
      "domain": "design",
      "desc": "DESIGN.md is a single markdown file that captures a brand's visual identity — color tokens, typography scale, components, do's and don'ts —",
      "license": "Apache-2.0",
      "version": "2026-05-06",
      "author": "moesuito",
      "repo": "moesuito/claude-skill-design-md",
      "repoUrl": "https://github.com/moesuito/claude-skill-design-md",
      "stars": 4,
      "updatedDays": 226,
      "updated": "7 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nmy-project/\n├── DESIGN.md              ← what AI agents read to build pixel-consistent UI\n└── design-showcase.html   ← what humans open to see the system at a glance\n\n# macOS / Linux\ngit clone https://github.com/moesuito/claude-skill-design-md ~/.claude/skills/design-md\n\n# Windows (PowerShell)\ngit clone https://github.com/moesuito/claude-skill-design-md $env:USERPROFILE\\.claude\\skills\\design-md\n\ndesign-md/\n├── SKILL.md                            ← skill orchestrator (read by Claude Code)\n├── README.md                           ← this file\n├── LICENSE                             ← Apache 2.0\n├── references/\n│   ├── frontmatter-format.md           ← spec for the YAML+prose format\n│   ├── numbered-format.md              ← spec for the 9-section pure-prose format\n│   ├── writing-voice.md                ← how to write prose that steers an agent\n│   └── showcase-format.md              ← spec for the paired HTML showcase\n└── templates/\n    ├── frontmatter.md                  ← fillable skeleton for frontmatter format\n    ├── numbered.md                     ← fillable skeleton for numbered format\n    └── showcase.html                   ← generic working scaffold for the showcase\n         ",
      "readme": [
        "├── DESIGN.md ← what AI agents read to build pixel-consistent UI",
        "└── design-showcase.html ← what humans open to see the system at a glance",
        "git clone https://github.com/moesuito/claude-skill-design-md ~/.claude/skills/design-md"
      ],
      "versions": [
        {
          "v": "2026-05-06",
          "d": "索引自最近一次提交",
          "t": "7 个月前",
          "cur": true
        }
      ],
      "related": [
        "ui-ux-pro-max",
        "agent-skills",
        "career-ops"
      ],
      "installs": 120,
      "rank": 336
    },
    {
      "id": "mdriver",
      "name": "MDriver",
      "domain": "code",
      "desc": "一个可挂载到 AI 编程助手（Claude / Copilot / Cursor 等支持 Agent Skill 的智能体）的领域技能包。",
      "license": "UNKNOWN",
      "version": "2026-07-14",
      "author": "LZF1111",
      "repo": "LZF1111/MDriver_skill",
      "repoUrl": "https://github.com/LZF1111/MDriver_skill",
      "stars": 4,
      "updatedDays": 157,
      "updated": "5 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 能做什么\n\n| 场景 | 产出 |\n|---|---|\n| 从零搭建 MD 算例 | 完整 `in.*` 主脚本（+ 按需 `data.*` 初始构型 + 势文件清单） |\n| 力场选型与配置 | LJ / EAM / Tersoff / Stillinger-Weber / ReaxFF / CHARMM / OPLS 的 `pair_style` + `pair_coeff` |\n| 系综与控温控压 | NVE / NVT / NPT，Nosé-Hoover / Langevin / Berendsen |\n| ReaxFF 反应/热解/燃烧 | `atom_style charge` + `pair_style reaxff` + `fix qeq/reaxff` + 预松弛 + 合适时间步 |\n| 能量最小化与预平衡 | `minimize` + `velocity` + 分段 `run` 探针 |\n| 修改已有算例 | 解析 units/atom_style/pair_style/fix，保持三者自洽的最小改动 |\n\n每次交付都附**三份总览**：`MANIFEST.md`（文件清单）、`ALGORITHM.md`（力场/系综方案+官方源码依据）、`TUNING.md`（问题与调优）。\n\nMDriver_skill/\n├── lammps-md-case-builder/         ← 挂载这个目录\n│   ├── SKILL.md\n│   ├── reference/\n│   ├── templates/\n│   └── backplane/\n│       ├── SOURCE_MAP.md\n│       └── vendor/\n│           └── lammps-official/    ← 完整官方 src/ + doc/（背板）\n└── _shared/\n\ngit clone https://github.com/LZF1111/MDriver_skill.git\ncd MDriver_skill/lammps-md-case-builder/backplane\n# 按需拉官方源码到 vendor/（联网）或登记本机 LAMMPS 安装（离线）\nbash fetch_sources.sh clone     # 或 pwsh ./fetch_sources.ps1 clone\n\n① SOURCE_MAP.md（指针索引，随包）\n   命令 → doc/src/<cmd>.rst（手册） + src/<cmd>.cpp（语法权威）\n        │\n        ▼\n② fetch_sources.*（按需获取）\n   git clone 官方 src+doc → vendor/  或  登记本机 LAMMPS ",
      "readme": [
        "每次交付都附三份总览：MANIFEST.md（文件清单）、ALGORITHM.md（力场/系综方案+官方源码依据）、TUNING.md（问题与调优）。",
        "├── lammps-md-case-builder/ ← 挂载这个目录",
        "│ ├── SOURCE_MAP.md"
      ],
      "versions": [
        {
          "v": "2026-07-14",
          "d": "索引自最近一次提交",
          "t": "5 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 337
    },
    {
      "id": "md-craft",
      "name": "md-craft",
      "domain": "code",
      "desc": "A markdown skill for AI agents that writes like the maintainer, not the model.",
      "license": "MIT",
      "version": "2026-04-30",
      "author": "valetivivek",
      "repo": "valetivivek/md-craft-skill",
      "repoUrl": "https://github.com/valetivivek/md-craft-skill",
      "stars": 4,
      "updatedDays": 232,
      "updated": "7 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/plugin marketplace add valetivivek/md-craft-skill\n/plugin install md-craft@md-craft-marketplace\n\n/plugin marketplace update md-craft-marketplace\n\ngit clone https://github.com/valetivivek/md-craft-skill.git ~/.cursor/md-craft-skill\nmkdir -p ~/.cursor/skills\nln -s ~/.cursor/md-craft-skill/skills/md-craft ~/.cursor/skills/md-craft\n\ngit clone https://github.com/valetivivek/md-craft-skill.git ~/.codex/md-craft-skill\nmkdir -p ~/.agents/skills\nln -s ~/.codex/md-craft-skill/skills/md-craft ~/.agents/skills/md-craft\n",
      "readme": [
        "/plugin marketplace add valetivivek/md-craft-skill",
        "/plugin install md-craft@md-craft-marketplace",
        "/plugin marketplace update md-craft-marketplace"
      ],
      "versions": [
        {
          "v": "2026-04-30",
          "d": "索引自最近一次提交",
          "t": "7 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 338
    },
    {
      "id": "skill.md-generator",
      "name": "SKILL.md-Generator",
      "domain": "ops",
      "desc": "A minimal web app that turns a plain-text description into a production-ready SKILL.md file for AI agents like Claude Code.",
      "license": "UNKNOWN",
      "version": "2026-04-28",
      "author": "oykunehir",
      "repo": "oykunehir/SKILL.md-Generator",
      "repoUrl": "https://github.com/oykunehir/SKILL.md-Generator",
      "stars": 4,
      "updatedDays": 234,
      "updated": "7 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## What it does\n\nYou describe a skill in natural language — e.g. _\"A skill that reviews Python code for security issues and suggests fixes\"_ — and the app calls Claude to produce a properly structured `SKILL.md` file.\n\nThe generated file includes:\n- YAML frontmatter (`name`, `description`) with activation trigger phrases\n- Step-by-step instructions for the agent\n- Output format rules and constraints\n\nYou can copy the result directly into `.claude/skills/your-skill/SKILL.md`.\n\n# 1. Clone or download the project\ncd SKILL.md-Generator\n\n# 2. Create and activate a virtual environment (recommended)\npython -m venv venv\nsource venv/bin/activate        # macOS/Linux\nvenv\\Scripts\\activate           # Windows\n\n# 3. Install dependencies\npip install -r requirements.txt\n\n# 4. Start the server\npython app.py\n\n   mkdir -p .claude/skills/your-skill-name\n   \n   # paste the copied content into:\n   .claude/skills/your-skill-name/SKILL.md\n   \nyour-project/\n└── .claude/\n    └── skills/\n        └── your-skill-name/    ← folder name should match the `name` field\n            └── SKILL.md        ← paste here\n\n~/.claude/skills/your-skill-name/SKILL.md\n\nSKILL.md-Generator/\n├── app.py               # Flask app ",
      "readme": [
        "You describe a skill in natural language — e.g. _\"A skill that reviews Python code for security issues and suggests fixes\"_ — and the app calls Claude to produce a properly structured SKILL.md file.",
        "The generated file includes:",
        "- YAML frontmatter (name, description) with activation trigger phrases"
      ],
      "versions": [
        {
          "v": "2026-04-28",
          "d": "索引自最近一次提交",
          "t": "7 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 120,
      "rank": 339
    },
    {
      "id": "skill-md-converter",
      "name": "Skill-MD-Converter",
      "domain": "doc",
      "desc": "PDF, Office, 한글(HWP) 문서를 AI가 읽기 쉬운 Markdown으로 바꿉니다.",
      "license": "MIT",
      "version": "2026-12-02",
      "author": "hyunsungko",
      "repo": "hyunsungko/Skill-MD-Converter",
      "repoUrl": "https://github.com/hyunsungko/Skill-MD-Converter",
      "stars": 4,
      "updatedDays": 17,
      "updated": "17 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n/plugin install doc-to-context --marketplace hyunsungko/Skill-MD-Converter\n\n/plugin marketplace add hyunsungko/Skill-MD-Converter\n/plugin install doc-to-context@doc-to-context\n\ngit clone https://github.com/hyunsungko/Skill-MD-Converter.git\ncd Skill-MD-Converter\npython skills/doc-to-context/scripts/doc_to_context.py doctor\n\n   python skills/doc-to-context/scripts/doc_to_context.py doctor\n   \n   python skills/doc-to-context/scripts/doc_to_context.py setup light\n   \n   python skills/doc-to-context/scripts/doc_to_context.py convert report.pdf\n   \npython skills/doc-to-context/scripts/doc_to_context.py convert docs/a.pdf docs/b.hwpx docs/c.docx\npython skills/doc-to-context/scripts/doc_to_context.py convert docs/ --merge\npython skills/doc-to-context/scripts/doc_to_context.py status\n\nreport.pdf: 최신, 12쪽, 주의 1건\nsub/notes.hwpx: 원본이 바뀜(다시 변환 필요), 3쪽\n",
      "readme": [
        "/plugin install doc-to-context --marketplace hyunsungko/Skill-MD-Converter",
        "/plugin marketplace add hyunsungko/Skill-MD-Converter",
        "/plugin install doc-to-context@doc-to-context"
      ],
      "versions": [
        {
          "v": "2026-12-02",
          "d": "索引自最近一次提交",
          "t": "17 天前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 340
    },
    {
      "id": "mdn-test-your",
      "name": "mdn-test-your",
      "domain": "code",
      "desc": "MDN Web Docs Test Your Skills Exercises",
      "license": "MIT",
      "version": "2020-11-18",
      "author": "jdegand",
      "repo": "jdegand/mdn-test-your-skills",
      "repoUrl": "https://github.com/jdegand/mdn-test-your-skills",
      "stars": 4,
      "updatedDays": 2221,
      "updated": "1 年前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2020-11-18",
          "d": "索引自最近一次提交",
          "t": "1 年前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 341
    },
    {
      "id": "md-to-wiki-docs",
      "name": "md-to-wiki-docs",
      "domain": "doc",
      "desc": "Converts markdown files generated by _spec-driven_ sessions (tlc-spec-driven, ai-harness-engineer, etc.) into documentation in your chosen f",
      "license": "MIT",
      "version": "2026-10-01",
      "author": "abertanha",
      "repo": "abertanha/md-to-wiki-docs-skills",
      "repoUrl": "https://github.com/abertanha/md-to-wiki-docs-skills",
      "stars": 4,
      "updatedDays": 78,
      "updated": "2 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n$SCRIPT_RUNNER \"$SKILL_DIR/scripts/<name>$SCRIPT_EXT\" <positional_args>\n\nmd-to-wiki/\n├── SKILL.md                  # Thin router (~80 lines, ~600 tokens)\n├── README.md                 # This file (English)\n├── README.pt-BR.md           # Portuguese documentation\n├── CHANGELOG.md              # Release notes, most recent milestone first\n├── LICENSE                   # MIT\n├── scripts/                  # Companion scripts (.sh + .ps1 pairs)\n│   ├── discover-sources.sh   # Scan .specs/ directory\n│   ├── discover-sources.ps1  # (PowerShell)\n│   ├── fetch-issues.sh       # Fetch issues/PRs via gh + curl\n│   ├── fetch-issues.ps1      # (PowerShell)\n│   ├── generate-mkdocs.sh    # Generate mkdocs.yml with nav\n│   ├── generate-mkdocs.ps1   # (PowerShell)\n│   ├── generate-index.sh     # Generate tailored landing page\n│   ├── generate-index.ps1    # (PowerShell)\n│   ├── to-pdf.sh             # Concatenate + generate PDF\n│   ├── to-pdf.ps1            # (PowerShell)\n│   ├── to-dokuwiki.sh        # Convert to DokuWiki syntax\n│   ├── to-dokuwiki.ps1       # (PowerShell)\n│   └── lib/\n│       └── catalog.ps1       # scripts/lib/catalog.ps1 — shared .ps1 loader (parser, allowlist gate, BOM-less wr",
      "readme": [
        "$SCRIPT_RUNNER \"$SKILL_DIR/scripts/$SCRIPT_EXT\"",
        "├── SKILL.md Thin router (~80 lines, ~600 tokens)",
        "├── README.md This file (English)"
      ],
      "versions": [
        {
          "v": "2026-10-01",
          "d": "索引自最近一次提交",
          "t": "2 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 342
    },
    {
      "id": "md-to-x-article",
      "name": "md-to-x-article",
      "domain": "code",
      "desc": "A portable that converts Markdown long-form content into a polished X Article publishing draft.",
      "license": "UNKNOWN",
      "version": "2026-06-08",
      "author": "shaom",
      "repo": "shaom/md-to-x-article-skill",
      "repoUrl": "https://github.com/shaom/md-to-x-article-skill",
      "stars": 4,
      "updatedDays": 193,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\nUse $md-to-x-article-skill to convert this Markdown into an X Article.\n",
      "readme": [
        "Use $md-to-x-article-skill to convert this Markdown into an X Article."
      ],
      "versions": [
        {
          "v": "2026-06-08",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 343
    },
    {
      "id": "opensysml-mdk",
      "name": "OpenSysML-MDK",
      "domain": "code",
      "desc": "Skills that teach coding agents to use the",
      "license": "Apache-2.0",
      "version": "2026-12-10",
      "author": "Open-MBEE",
      "repo": "Open-MBEE/OpenSysML-MDK-Skills",
      "repoUrl": "https://github.com/Open-MBEE/OpenSysML-MDK-Skills",
      "stars": 4,
      "updatedDays": 9,
      "updated": "9 天前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\npython3 scripts/validate-skills.py   # frontmatter, naming, size limits\npython3 scripts/check-links.py       # relative links resolve\n",
      "readme": [
        "python3 scripts/validate-skills.py frontmatter, naming, size limits",
        "python3 scripts/check-links.py relative links resolve"
      ],
      "versions": [
        {
          "v": "2026-12-10",
          "d": "索引自最近一次提交",
          "t": "9 天前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 344
    },
    {
      "id": "grading-claude-agents-md-agentic",
      "name": "grading-claude-agents-md-agentic",
      "domain": "doc",
      "desc": "Grades and improves CLAUDE.md (Claude Code) and AGENTS.md (Codex/OpenCode) configuration files.",
      "license": "UNKNOWN",
      "version": "2026-01-05",
      "author": "SpillwaveSolutions",
      "repo": "SpillwaveSolutions/grading-claude-agents-md-agentic-skill",
      "repoUrl": "https://github.com/SpillwaveSolutions/grading-claude-agents-md-agentic-skill",
      "stars": 4,
      "updatedDays": 348,
      "updated": "11 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ncd ~/.claude/skills\ngit clone https://github.com/SpillwaveSolutions/grading-claude-agents-md-agentic-skill.git\n\n/grade-config                    # Grade all config files found\n/grade-config --file CLAUDE.md   # Grade specific file\n/grade-config --fix              # Auto-fix issues on approval\n\ngrading-claude-agents-md-agentic-skill/\n├── .claude-plugin/\n│   └── marketplace.json\n├── skills/\n│   └── grading-claude-agents-md/\n│       ├── SKILL.md\n│       ├── references/\n│       │   ├── rubric.md\n│       │   ├── improvement-patterns.md\n│       │   └── size-guide.md\n│       └── templates/\n│           └── grade-report.md\n├── commands/\n│   └── grade-config.md\n└── README.md\n",
      "readme": [
        "cd ~/.claude/skills",
        "git clone https://github.com/SpillwaveSolutions/grading-claude-agents-md-agentic-skill.git",
        "/grade-config Grade all config files found"
      ],
      "versions": [
        {
          "v": "2026-01-05",
          "d": "索引自最近一次提交",
          "t": "11 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 345
    },
    {
      "id": "skills.md",
      "name": "skills.md",
      "domain": "code",
      "desc": "Immutable, swarm-native skill registry.",
      "license": "MIT",
      "version": "2026-01-20",
      "author": "bitwikiorg",
      "repo": "bitwikiorg/skills.md",
      "repoUrl": "https://github.com/bitwikiorg/skills.md",
      "stars": 3,
      "updatedDays": 332,
      "updated": "11 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 1,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-01-20",
          "d": "索引自最近一次提交",
          "t": "11 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 346
    },
    {
      "id": "skills-md",
      "name": "skills-md",
      "domain": "ops",
      "desc": "Claude Fable 5 한도를 다 쓴 뒤 하위 모델(Sonnet, Haiku 등)을 사용할 때,",
      "license": "UNKNOWN",
      "version": "2026-10-26",
      "author": "2001056",
      "repo": "2001056/skills-md",
      "repoUrl": "https://github.com/2001056/skills-md",
      "stars": 3,
      "updatedDays": 54,
      "updated": "1 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "## 📦 파일 구성\n\n```\nskills-md/\n├── .gitignore                        # .omc/ · _workspace/ 커밋 제외\n├── CLAUDE.md                         # 이 레포용 Claude 컨텍스트 파일\n├── CLAUDE.template.md                # 내 프로젝트에 복사해서 쓰는 템플릿\n│\n├── .claude-plugin/\n│   ├── plugin.json                   # Claude Code 플러그인 매니페스트\n│   └── marketplace.json              # 이 레포를 마켓플레이스로 등록하는 카탈로그\n│\n├── AI_GUIDE_PLANNING.md              # 서비스 기획 / 요구사항 정의\n├── AI_GUIDE_BACKEND.md               # 백엔드 개발 (Spring Boot / NestJS / FastAPI)\n├── AI_GUIDE_FRONTEND.md              # 프론트엔드 개발 (Next.js / React / Vue 3)\n├── AI_GUIDE_ARCHITECTURE.md          # 시스템 아키텍처 설계\n├── AI_GUIDE_GIT_SECURITY_SCAN.md     # 커밋 전 보안 검사 (첨부용)\n│\n├── hooks/\n│   ├── pre-commit                    # git commit 시 자동 보안 검사 훅\n│   ├── install.sh                    # 훅 설치 스크립트 (Linux / macOS / Git Bash)\n│   ├── install.ps1                   # 훅 설치 스크립트 (Windows PowerShell)\n│   └── install-claude-hooks.sh       # Claude Code 훅(라우터+게이트) 설치\n│\n├── tests/\n│   └── test_gates.sh                 # 훅 테스트 (차단·통과 양방향 검증)\n│\n└── .agents/\n    ├── skills/                       # 오케스트레이터 진입점 (명령어)\n    │   ├── dev-plan/SKILL.md         # /dev-plan — 기획 단계\n    │   ├── dev-ba",
      "readme": [
        "├── .gitignore .omc/ · _workspace/ 커밋 제외",
        "├── CLAUDE.md 이 레포용 Claude 컨텍스트 파일",
        "├── CLAUDE.template.md 내 프로젝트에 복사해서 쓰는 템플릿"
      ],
      "versions": [
        {
          "v": "2026-10-26",
          "d": "索引自最近一次提交",
          "t": "1 个月前",
          "cur": true
        }
      ],
      "related": [
        "code-reviewer",
        "impeccable",
        "security-audit"
      ],
      "installs": 120,
      "rank": 347
    },
    {
      "id": "error-handling",
      "name": "error-handling",
      "domain": "code",
      "desc": "Master Rust error handling patterns",
      "license": "MIT",
      "version": "2026-03-31",
      "author": "navfa",
      "repo": "navfa/skills-md-graph",
      "repoUrl": "https://github.com/navfa/skills-md-graph",
      "stars": 3,
      "updatedDays": 263,
      "updated": "8 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "name: error-handling\ndescription: Master Rust error handling patterns\ndependencies:\n  - rust-basics\n---\nname: error-handling\ndescription: Master Rust error handling patterns\ndependencies:\n  - rust-basics\n---\n\n## Description\n\nThis skill covers Result, Option, and the ? operator.\n\ngit clone https://github.com/navfa/skills-md-graph.git\ncd skills-md-graph\nmake build\n\n---\nname: my-skill\n---\n\nYour content here.\n\n# Scan and list all skills\nskill-graph scan ./skills\n\n# Get JSON output\nskill-graph scan ./skills --json\n\n# Async scan with progress bar (useful for large vaults)\nskill-graph scan ./skills --progress --workers 8\n\n# Generate a dependency graph\nskill-graph graph ./skills\nskill-graph graph ./skills --png graph.png --stats\n\n# Lint for issues (returns exit code 1 if errors found, great for CI)\nskill-graph lint ./skills\n\n# Query the graph\nskill-graph query ./skills --uses rust-basics        # who depends on this?\nskill-graph query ./skills --deps error-handling      # transitive dependencies\nskill-graph query ./skills --path-between error-handling rust-basics\n\n# Export for external tools\nskill-graph export ./skills --format rdf\nskill-graph export ./skills --format cypher\n\n[schema]\n# On",
      "readme": [
        "](https://github.com/navfa/skills-md-graph/actions/workflows/ci.yml)",
        "](https://crates.io/crates/skills-md-graph)",
        "A CLI tool that turns plain Markdown files into a navigable dependency graph. Write your skills as .md files with YAML frontmatter, and skill-graph will parse them, detect issues, and let you query th"
      ],
      "versions": [
        {
          "v": "2026-03-31",
          "d": "索引自最近一次提交",
          "t": "8 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 348
    },
    {
      "id": "agent-skills-md",
      "name": "agent-skills-md",
      "domain": "code",
      "desc": "Vibe code with agent-skills.md as guardrails. For cursor mostly, see .",
      "license": "Apache-2.0",
      "version": "2026-01-26",
      "author": "gali-leilei",
      "repo": "gali-leilei/agent-skills-md",
      "repoUrl": "https://github.com/gali-leilei/agent-skills-md",
      "stars": 3,
      "updatedDays": 327,
      "updated": "10 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\n",
      "readme": [
        "该仓库未提供可渲染的说明文档，建议查看原文链接。"
      ],
      "versions": [
        {
          "v": "2026-01-26",
          "d": "索引自最近一次提交",
          "t": "10 个月前",
          "cur": true
        }
      ],
      "related": [
        "rea",
        "skills",
        "superpowers"
      ],
      "installs": 120,
      "rank": 349
    },
    {
      "id": "md-translate",
      "name": "md-translate",
      "domain": "doc",
      "desc": "md-bilingual-translate is a Codex skill for turning one Markdown file into bilingual output.",
      "license": "MIT",
      "version": "2026-05-27",
      "author": "jinshihui",
      "repo": "jinshihui/md-translate-skill",
      "repoUrl": "https://github.com/jinshihui/md-translate-skill",
      "stars": 3,
      "updatedDays": 205,
      "updated": "6 个月前",
      "scan": {
        "state": "pass",
        "scanned": "刚刚",
        "ruleSet": "r2026.10",
        "high": 0,
        "ext": 0,
        "cred": 0,
        "low": 0
      },
      "skillmd": "\ngit clone <your-repo-url> \"$env:CODEX_HOME\\skills\\md-bilingual-translate\"\n\nUse $md-bilingual-translate to translate papers/example.md into bilingual Simplified Chinese Markdown.\n\nuv run --with httpx python .\\scripts\\translate_md.py --input-path papers\\example.md\n\nuv run --with httpx python .\\scripts\\translate_md.py `\n  --input-path papers\\example.md `\n  --output-path papers\\example_zh.md\n",
      "readme": [
        "git clone \"$env:CODEX_HOME\\skills\\md-bilingual-translate\"",
        "Use $md-bilingual-translate to translate papers/example.md into bilingual Simplified Chinese Markdown.",
        "uv run --with httpx python .\\scripts\\translate_md.py --input-path papers\\example.md"
      ],
      "versions": [
        {
          "v": "2026-05-27",
          "d": "索引自最近一次提交",
          "t": "6 个月前",
          "cur": true
        }
      ],
      "related": [
        "humanizer",
        "academic-research",
        "librechat"
      ],
      "installs": 120,
      "rank": 350
    }
  ],
  "BLOCKED": [
    {
      "repo": "nexu-io/open-design",
      "name": "open-design",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "NVIDIA/SkillSpector",
      "name": "SkillSpector",
      "reason": [
        "ENV_LEAK"
      ]
    },
    {
      "repo": "thedotmack/claude-mem",
      "name": "claude-mem",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "code-yeongyu/oh-my-openagent",
      "name": "oh-my-openagent",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "zenbu-labs/terminal-browser",
      "name": "terminal-browser",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "liustack/modlens",
      "name": "modlens",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "noodle-rest/noodle",
      "name": "noodle",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "w95/awesome-claude-corporate-skills",
      "name": "awesome-claude-corporate-skills",
      "reason": [
        "ENV_LEAK"
      ]
    },
    {
      "repo": "zebbern/claude-code-guide",
      "name": "claude-code-guide",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "jangviktor-web/nihaixia",
      "name": "nihaixia",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "JayPokale/Chisle",
      "name": "Chisle",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "modu-ai/moai-adk",
      "name": "moai-adk",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "sno-ai/sno-station",
      "name": "sno-station",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "keskinonur/claude-code-ios-dev-guide",
      "name": "claude-code-ios-dev-guide",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "luna-prompts/skillnote",
      "name": "skillnote",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "Berserk-hub150/skillhawk",
      "name": "skillhawk",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "Graphify-Labs/graphify",
      "name": "graphify",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "patch-gg/pixelfx",
      "name": "pixelfx",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "zkkython/md2wechat_skills",
      "name": "md2wechat_skills",
      "reason": [
        "ENV_LEAK"
      ]
    },
    {
      "repo": "csfuwwc/md-skills",
      "name": "md-skills",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "70v-Yoyo/md2video-audio-skill",
      "name": "md2video-audio-skill",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "volcengine/OpenViking",
      "name": "OpenViking",
      "reason": [
        "CURL_PIPE_SH"
      ]
    },
    {
      "repo": "kortix-ai/CompanyOS",
      "name": "CompanyOS",
      "reason": [
        "CURL_PIPE_SH"
      ]
    }
  ],
  "HOT_SEARCHES": [
    "代码审查",
    "文档生成",
    "数据清洗",
    "CI 修复",
    "无障碍走查"
  ],
  "TROUBLES": [
    {
      "code": "ETIMEDOUT / fetch failed",
      "cause": "拉取仓库信息时网络超时，或 git clone 阶段被本地网络阻断。",
      "fix": "确认代理可用后重试；企业网络内需把 github.com 加入白名单。"
    },
    {
      "code": "ERR_CONFLICT_SKILL_EXISTS",
      "cause": "本地已存在同名 Skill，命令中止以避免覆盖。",
      "fix": "先移除旧版本（skills remove <name>），或改用带版本号的安装参数。"
    },
    {
      "code": "EACCES / permission denied",
      "cause": "全局安装目录无写权限，或 Node 版本管理器目录受保护。",
      "fix": "改用用户级安装前缀，或调整目录权限后重新执行。"
    },
    {
      "code": "ERR_INVALID_SKILL_MANIFEST",
      "cause": "SKILL.md 格式不符合规范，缺少必需的 frontmatter 字段。",
      "fix": "核对 name、description 等必填字段，参考收录规则页的格式说明。"
    }
  ],
  "RULES": [
    {
      "icon": "◉",
      "title": "来源可公开访问",
      "desc": "仓库必须公开可访问，无需登录、无授权码。我们不持有任何凭据，也不代用户授权。"
    },
    {
      "icon": "◈",
      "title": "具备完整 SKILL.md",
      "desc": "必须包含 SKILL.md，且 frontmatter 至少提供 name 与 description。缺任一字段视为非Skill 仓库，不予收录。"
    },
    {
      "icon": "◉",
      "title": "安全扫描无高危命中",
      "desc": "命中高危规则时不收录，包括动态执行、下载即执行、凭证外传与破坏性操作。低危提示会正常收录并在详情页标注。"
    },
    {
      "icon": "◇",
      "title": "许可证已声明",
      "desc": "许可证需明确标注；未声明许可证的仓库会被标记为 UNKNOWN，安装前请自行确认授权范围。"
    },
    {
      "icon": "◫",
      "title": "来源失效即下架",
      "desc": "来源失效或作者删除时自动下架，不做历史快照保留——索引里的每一条都应指向一个此刻真实存在的仓库。"
    },
    {
      "icon": "◎",
      "title": "可申诉",
      "desc": "被拦截或下架的 Skill 可通过反馈页申诉，申诉会附带当时的规则命中详情。"
    }
  ],
  "META": {
    "source": "github",
    "collectedAt": "2026-12-19T09:07:15.260158+00:00",
    "total": 350,
    "blocked": 23,
    "offline": false,
    "rateLimited": false,
    "generatedAt": "2026-12-19T09:07:15.334600+00:00"
  }
};

window.SKILLHUB_IS_LIVE = true;
