import { Agent, Category } from './types';

export const CATEGORIES: Category[] = [
  {
    slug: 'business',
    name: 'Business Automation',
    description: 'Sleek autonomous workflows for customer support, CRM, and task orchestration.',
    iconName: 'Briefcase',
    agentCount: 4,
    glowColor: 'cyan',
  },
  {
    slug: 'content',
    name: 'Content Creation',
    description: 'Production-ready agents for writing blogs, crafting copy, and generating multi-platform threads.',
    iconName: 'PenTool',
    agentCount: 3,
    glowColor: 'pink',
  },
  {
    slug: 'education',
    name: 'Education & Study',
    description: 'Personalized interactive tutors, study aid builders, and comprehensive quiz generators.',
    iconName: 'GraduationCap',
    agentCount: 3,
    glowColor: 'purple',
  },
  {
    slug: 'development',
    name: 'Software Development',
    description: 'Intelligent code evaluators, testing environments, and API schema auto-generators.',
    iconName: 'Code',
    agentCount: 4,
    glowColor: 'blue',
  },
  {
    slug: 'research',
    name: 'Research & Analysis',
    description: 'Advanced logical parsers for parsing legal docs, summarizing PDFs, and distilling market data.',
    iconName: 'PieChart',
    agentCount: 3,
    glowColor: 'emerald',
  },
  {
    slug: 'marketing',
    name: 'Marketing & SEO',
    description: 'Growth agents optimized for high-conversion copy, dynamic campaigns, and keyword dominance.',
    iconName: 'TrendingUp',
    agentCount: 3,
    glowColor: 'amber',
  },
];

export const AGENTS: Agent[] = [
  {
    id: 'data-analyst',
    name: 'Data Analyst Agent',
    tagline: 'Analyze tabular streams and compile high-impact diagnostic reports',
    category: 'Research & Analysis',
    categorySlug: 'research',
    description: 'An advanced data processing system designed to ingest raw CSV metrics, automatically audit outliers, and render visual analytics charts with statistical reports.',
    detailedOverview: 'The Data Analyst Agent is a modular automation template built specifically on top of LangChain and Pandas. It connects to SQL servers or CSV sources, extracts historical data, parses standard anomalies, and outputs optimized markdown documents highlighting correlation clusters and structural insights. Ideal for companies needing on-demand corporate diagnostics without publishing sensitive operational data on public third-party services.',
    price: 49,
    rating: 4.8,
    reviewCount: 124,
    iconName: 'PieChart',
    iconColor: 'purple',
    tags: ['Data Science', 'Pandas', 'LangChain', 'CSV Parser'],
    features: [
      'Automated outlier and anomaly detection based on z-score thresholds',
      'Instant markdown-formatted descriptive statistcal analyses',
      'Dynamic distribution profiling with correlation matrix exports',
      'Native code translation for clean copy-pasting directly into Jupyter Notebooks',
    ],
    techStack: ['Python 3.11', 'Pandas', 'LangChain', 'Matplotlib', 'Gemini API'],
    fileStructure: [
      {
        name: 'data_analyst_agent',
        type: 'folder',
        children: [
          { name: 'agent.py', type: 'file', content: '# Core Agent loop initialized with Gemini client\nimport pandas as pd\nimport google.generativeai as genai\n\nclass DataAnalystAgent:\n    def __init__(self, api_key):\n        self.client = genai.GenerativeModel("gemini-1.5-flash")\n...' },
          { name: 'parser.py', type: 'file', content: 'def clean_outliers(df):\n    # Remove columns with constant values and clip outliers\n    return df.describe()' },
          { name: 'requirements.txt', type: 'file', content: 'google-generativeai>=0.4.0\npandas>=2.1.0\nnumpy>=1.24.0' },
          { name: 'README.md', type: 'file', content: '# Data Analyst Agent Setup\n1. Append GEMINI_API_KEY to .env\n2. Exec `pip install -r requirements.txt`' },
        ]
      }
    ],
    reviews: [
      { id: 'r1', user: 'Sarah Jenkins', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80', rating: 5, text: 'Cut down our analytics cycle from 4 hours to almost instant! The Jupyter notebook code generated works flawlessly.', date: '2026-05-14' },
      { id: 'r2', user: 'Alex Rivers', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80', rating: 4.5, text: 'Clean Python codebase, extremely easy to customize. Highly recommended for parsing custom telemetry packets!', date: '2026-04-29' }
    ],
    demoPlayground: {
      inputLabel: 'Paste CSV snippet or table summaries:',
      placeholder: 'Month,Sales,AdSpend\nJan,12000,1200\nFeb,15000,1500\nMar,11000,2000\n...',
      defaultInput: 'Quarter,StoreA_Revenue,StoreB_Revenue,PromoSpend\nQ1,45000,32000,2500\nQ2,52000,38000,4000\nQ3,48000,41000,5000\nQ4,65000,49000,1500',
      steps: [
        'Ingesting raw structural stream mapping...',
        'Auditing outlier values (PromoSpend ratio calculated)...',
        'Comparing StoreA vs StoreB performance variance...',
        'Compiling comprehensive diagnostic markdown insights...',
      ],
      simulatedOutput: '### 📊 Data Diagnostic Executive Summary\n\n**Key Findings:**\n- **Total Revenue:** Q4 marks a severe revenue peak of **$114,000** compiled across both segments.\n- **Trend Analysis:** Store B demonstrates a linear compound growth rate (+53% overall), whereas Store A demonstrates Q3 stagnation.\n- **Promotion Efficiency (ROI):** Ad spend efficiency peaked in Q4 (PromoSpend was only 1.3% of cumulative revenue) showing extreme organic leverage.\n\n```python\n# Recommended Pandas script to plot store comparison\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndata = {\n    "Quarter": ["Q1", "Q2", "Q3", "Q4"],\n    "StoreA": [45000, 52000, 48000, 65000],\n    "StoreB": [32000, 38000, 41000, 49000]\n}\ndf = pd.DataFrame(data)\ndf.plot(x="Quarter", kind="bar")\nplt.ylabel("Revenue ($)")\nplt.title("Segment Comparison")\nplt.show()\n```'
    }
  },
  {
    id: 'content-writer',
    name: 'Content Writer Agent',
    tagline: 'Formulate engaging articles, blog blueprints, and strategic Twitter threads',
    category: 'Content Creation',
    categorySlug: 'content',
    description: 'An autonomous drafting module that takes high-level concepts and structures comprehensive, SEO-optimized articles, social media threads, and marketing copy.',
    detailedOverview: 'The Content Writer Agent leverages advanced recursive drafting agents to structure outlines, locate subtopics, and compose high-quality body copy. Built to follow professional content-delivery standards, this agent outputs structured blog outlines, target keyword maps, CTA segments, and a multi-platform distribution checklist.',
    price: 39,
    rating: 4.7,
    reviewCount: 2110,
    iconName: 'PenTool',
    iconColor: 'pink',
    tags: ['SEO Copywriting', 'Blog Drafting', 'Framer Content', 'Marketing'],
    features: [
      'Comprehensive keyword-dense header hierarchies (H2, H3)',
      'Multi-platform social copy generator (Twitter threads & LinkedIn posts) from a single output',
      'Adjustable reading levels and stylistic tones (Corporate, Playful, Academic)',
      'Built-in search intent optimization recommendations',
    ],
    techStack: ['Node.js', 'Direct OpenAI Bindings', 'Markdown-it UI', 'Tiptap'],
    fileStructure: [
      {
        name: 'content_writer',
        type: 'folder',
        children: [
          { name: 'index.js', type: 'file', content: 'const { GoogleGenAI } = require("@google/genai");\n// Content drafting system...' },
          { name: 'prompts.js', type: 'file', content: 'module.exports = {\n  SEO_SYSTEM_PROMPT: "Produce structural H2 and H3 layers optimizing search readability...",\n};' },
          { name: 'package.json', type: 'file', content: '{\n  "name": "content-writer-agent",\n  "version": "1.0.0",\n  "dependencies": {\n    "@google/genai": "^2.4.0"\n  }\n}' },
        ]
      }
    ],
    reviews: [
      { id: 'rw1', user: 'Marcus Thorne', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80', rating: 5, text: 'Instantly structures outlines that match our brand voice. Highly reliable output formatting.', date: '2026-05-20' }
    ],
    demoPlayground: {
      inputLabel: 'What topic is this content for?',
      placeholder: 'e.g., The Future of Serverless Edge Computing',
      defaultInput: 'Benefits of Autonomous AI Agents in Small Business Support',
      steps: [
        'Formulating search intent semantic maps...',
        'Structuring H2 and H3 keyword-informed outline layers...',
        'Drafting deep-dive body explanations...',
        'Devising a cohesive social post thread checklist...',
      ],
      simulatedOutput: '# 🤖 Benefits of Autonomous AI Agents in Small Business Support\n\n## 1. Introduction: The Automation Frontier\nTraditional small businesses often struggle with 24/7 customer responsiveness. Autonomous AI agents solve this challenge by acting as dedicated, context-aware operators who manage workflows asynchronously.\n\n## 2. Dynamic Resource Optimization (H2)\n- **Operational Cost Cuts:** Minimize payroll pressure by delegating low-complexity questions.\n- **Uninterrupted Availability:** Resolve customer disputes, schedule custom consultations, and parse emails instantly.\n\n## 3. Recommended Distribution Thread\n\n**Tweet 1:**\nHow can small businesses beat scaling blocks without burning down budgets? 🧵 The answer is AI Agents—not chat blocks, but autonomous operators. Here is why... 👇\n\n**Tweet 2:**\n1/ Cost Efficiency. Building internal pipelines is expensive. Pre-built agent packages bypass development drag, going from repo-clone to deployed agent in under 15 minutes.'
    }
  },
  {
    id: 'email-assistant',
    name: 'Email Assistant',
    tagline: 'Filter, triage, and reply to client requests instantly and securely',
    category: 'Business Automation',
    categorySlug: 'business',
    description: 'Intelligent incoming email parsing application designed to scan mailbox topics, classify levels of urgency, auto-draft replies, and pipe actions into database webhooks.',
    detailedOverview: 'Email Assistant connects directly to standard SMTP layers or APIs. It interprets intent, parses user tone, maps requested calendar appointments, and writes professional replies. Perfect for customer desk teams aiming to hold SLAs below 3 minutes without introducing chaotic manual desk shifts.',
    price: 29,
    rating: 4.6,
    reviewCount: 1700,
    iconName: 'Mail',
    iconColor: 'blue',
    tags: ['Email Automation', 'Triage System', 'Inbox Filter', 'Customer Support'],
    features: [
      'Automatic intent categorization (Billing, Refund, Bug, Feature Request)',
      'Tone customization presets (Empathetic, Assertive, Formal)',
      'Secure tokenized contact data matching to bypass client injection security risks',
      'Direct payload piping to external support platforms (Zendesk, Linear)',
    ],
    techStack: ['Node.js', 'Nodemailer', 'Express', 'Gemini AI', 'Inbound Webhooks'],
    fileStructure: [
      {
        name: 'email_assistant',
        type: 'folder',
        children: [
          { name: 'server.js', type: 'file', content: 'const express = require("express");\nconst app = express();\n// Ingest inbound email webhooks...' },
          { name: 'classifier.js', type: 'file', content: 'function classifyTone(body) {\n  // Custom pattern heuristics combined with semantic classifications\n}' },
          { name: 'config.json', type: 'file', content: '{\n  "enable_automated_reply": true,\n  "urgency_threshold": 0.85\n}' },
        ]
      }
    ],
    reviews: [
      { id: 'rem1', user: 'Lina Vance', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80', rating: 4.5, text: 'Installed this inside our corporate newsletter inbox. It has successfully categorized and replied to over 850 support emails with high customer satisfaction!', date: '2026-05-25' }
    ],
    demoPlayground: {
      inputLabel: 'Paste simulated customer email text below:',
      placeholder: 'Hello, I was double billed for last month\'s premium package...',
      defaultInput: "Subject: Urgent: Missing invoice from last Monday's plan renewal\nHi team, we didn't receive the corporate invoice for subscription #A9432. Our finance division requires the copy within 24 hours to proceed with renewal. Please assist!",
      steps: [
        'Analyzing email body intent, context, and tone...',
        'Urgency scoring calculated (Risk: High Finance Hurdle)...',
        'Extracting invoice reference identifier: #A9432...',
        'Drafting response based on formal billing templates...',
      ],
      simulatedOutput: '### 🧠 Assistant Cognitive Classification:\n- **Intent Category:** Billing & Invoice Management\n- **Urgency Level:** 🔥 High (24-hour compliance deadline)\n- **Tone Strategy:** Highly professional, reassuring, action-oriented\n\n---\n\n### ✉️ Generated Response Draft:\n\n*Subject: Re: Urgent: Missing invoice from last Monday\'s plan renewal - #A9432*\n\nDear Client,\n\nThank you for reaching out to us. We have received your request regarding the invoice copy for subscription account **#A9432**.\n\nOur billing team has verified the invoice generation logs for Monday\'s renewal. A clean PDF copy of your corporate invoice has been compiled and is securely linked to your customer dashboard. We have also attached the invoice directly to this correspondence for your ease of access.\n\nIf your finance team requests any additional vendor registration documents or custom TAX codes appended, please let us know. We stand ready to provide them immediately to secure your uninterrupted service.\n\nBest regards,\nNEXUS Automated Integration Services'
    }
  },
  {
    id: 'code-reviewer',
    name: 'Code Reviewer Agent',
    tagline: 'Review code commits, audit security, and explain complex pull requests',
    category: 'Software Development',
    categorySlug: 'development',
    description: 'An advanced AST and syntax evaluator designed to act as an automated developer. It parses codebase files, flags performance bottlenecks, registers security breaches, and suggests clean modifications.',
    detailedOverview: 'This multi-language agent is ready to hook into GitHub Actions. It reads incoming git diff buffers and summarizes logic branches. Unlike basic default linter packages, it analyzes full contextual program streams, providing deep comments that explain *why* code optimizations matter.',
    price: 59,
    rating: 4.9,
    reviewCount: 1500,
    iconName: 'Code',
    iconColor: 'cyan',
    tags: ['GitHub Actions', 'Code Auditor', 'Security Analysis', 'JS / TS / Python'],
    features: [
      'Precise git diff evaluation targeting modified scopes',
      'Vulnerability scanning tracking top OWASP security directives',
      'Complexity calculations providing precise Big-O suggestions',
      'Auto-generation of refactored alternative snippets side-by-side',
    ],
    techStack: ['Python 3.10', 'AST Parsers', 'GitHub Webhooks', 'Gemini SDK'],
    fileStructure: [
      {
        name: 'code_reviewer',
        type: 'folder',
        children: [
          { name: 'main.py', type: 'file', content: 'import sys\nimport os\n# Read GitHub Actions run parameters...' },
          { name: 'security_auditor.py', type: 'file', content: '# Scan strings for leaked keys, loose eval calls, SQL injections' },
          { name: 'action.yml', type: 'file', content: 'name: "NEXUS Code Reviewer"\ndescription: "Auto-review GitHub pull requests"' },
        ]
      }
    ],
    reviews: [
      { id: 'rev1', user: 'Dave K.', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80', rating: 5, text: 'Our development velocity sky-rocketed. It caught two SQL injection vulnerabilities in a junior dev\'s branch before team reviews.', date: '2026-05-18' }
    ],
    demoPlayground: {
      inputLabel: 'Paste custom code segment to evaluate:',
      placeholder: 'Paste your javascript or python functions...',
      defaultInput: 'function fetchUserData(userId) {\n  let query = "SELECT * FROM users WHERE id = \'" + userId + "\'";\n  db.execute(query, function(err, result) {\n    if (err) throw err;\n    console.log("Found user profile: " + result);\n  });\n}',
      steps: [
        'Parsing AST structure mapping...',
        'Scanning source buffer for standard OWASP SQL injections...',
        'Measuring runtime and thread memory parameters...',
        'Formulating secure replacement code schema...',
      ],
      simulatedOutput: '## 🛠️ Code Review Audit Report\n\n### 🚨 Security Vulnerability Detected (Critical)\n- **Issue:** Direct SQL Query Concatenation.\n- **Risk:** High exposure to SQL Injection attacks. If `userId` includes payload queries (e.g., `1\' OR \'1\'=\'1`), attackers bypass standard tables.\n- **Resolution:** Migrate queries to parameterized statements.\n\n### ⚡ Performance Commentary\n- Logging user record raw buffers via standard `console.log` degrades memory buffers and leaks private attributes to stdout. Use filtered logging frameworks.\n\n---\n\n### ✅ Recommended Clean Refactoring:\n\n```javascript\n/**\n * Securely fetches a user profile by utilizing parameterized queries\n */\nfunction fetchUserData(userId) {\n  // Parameterized query blocks SQL injection payloads\n  const sql = "SELECT id, username, email FROM users WHERE id = ?";\n  \n  db.execute(sql, [userId], function(err, result) {\n    if (err) {\n      console.error("Database connection error in fetchUserData"); \n      return;\n    }\n    if (result && result.length > 0) {\n      // Only expose non-sensitive fields in output streams\n      const user = result[0];\n      console.log(`Successfully fetched profile for user: ${user.username}`);\n    }\n  });\n}\n```'
    }
  },
  {
    id: 'crm-assistant',
    name: 'CRM Assistant Agent',
    tagline: 'Track customer pipelines & automate high-touch lead scoring workflows',
    category: 'Business Automation',
    categorySlug: 'business',
    description: 'Integrates into business communication pipelines to update deal pipelines, score leads based on interactive communications, and dispatch contextual reminders.',
    detailedOverview: 'Built with modular adapters for Salesforce, HubSpot, and custom databases, CRM Assistant streamlines sales operations by classifying deal statuses from chat transcripts and emails.',
    price: 34,
    rating: 4.5,
    reviewCount: 88,
    iconName: 'User',
    iconColor: 'cyan',
    tags: ['Sales Operations', 'HubSpot Pipe', 'Pipeline Auditor', 'Automations'],
    features: [
      'Inbound chat-based customer deal pipeline updates',
      'Dynamic Lead Scoring models computed in real-time',
      'Outbox follow-up dispatching powered by deal status changes',
    ],
    techStack: ['NodeJS', 'Salesforce API SDK', 'LangChain JS', 'Express'],
    fileStructure: [
      {
        name: 'crm_assistant',
        type: 'folder',
        children: [
          { name: 'app.js', type: 'file', content: '// Salesforce syncing pipeline' },
          { name: 'lead_score.js', type: 'file', content: 'function calculateScore(metrics) { return metrics.funding * 0.4 + metrics.employees * 0.3 }' }
        ]
      }
    ],
    reviews: [
      { id: 'c1', user: 'Gregory Cole', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80', rating: 4, text: 'Integrates straightforwardly. Our reps spend half the time typing logging reports now.', date: '2026-04-12' }
    ],
    demoPlayground: {
      inputLabel: 'Log representative communications transcript:',
      placeholder: 'Type client communications logs...',
      defaultInput: 'Client feedback: "We really loved the premium layout demo. We have a seed funding of $1.5M and are aiming to deploy over 25 seats by Q3. Let us schedule a pricing team meeting next billing cycle."',
      steps: [
        'Extracting company vitals (Funding, Seat requirements)...',
        'Computing contextual lead score index values...',
        'Generating next-step HubSpot pipeline automation script...',
      ],
      simulatedOutput: '### 📈 CRM Deal Enrichment Parsing:\n- **Company Status:** Seed Funded ($1.5M reported)\n- **Workplace Volume:** 25 Enterprise Seats desired\n- **Target Period:** Q3 Deployment\n- **Calculated Lead Score:** 🌟 **88 / 100** (Qualified High Priority Lead)\n\n---\n\n### ⚡ Recommended Next actions:\n1. Update CRM status: `Stage: Negotiation & Deep-Dive Proposal`\n2. Automate calendar scheduler invitation for calendar slot "Corporate Pricing Walkthrough".\n3. Set reminder check for Account Manager: Friday, June 5th.'
    }
  },
  {
    id: 'ai-tutor',
    name: 'AI Personalized Tutor',
    tagline: 'Adaptive educator providing personalized study tracks and customized testing formats',
    category: 'Education & Study',
    categorySlug: 'education',
    description: 'Designed as a dedicated academic tutor framework that analyzes a students core learning gaps, provides descriptive analogies, and structures customized quiz checklists.',
    detailedOverview: 'Perfect for educational platforms or students, this agent parses subject notebooks and sets customized quizzes to track memory retention over time.',
    price: 25,
    rating: 4.7,
    reviewCount: 154,
    iconName: 'GraduationCap',
    iconColor: 'purple',
    tags: ['E-Learning', 'Dynamic Syllabus', 'Analogical Teaching', 'Flashcards'],
    features: [
      'Personalized academic curriculum structures compiled on demand',
      'Complex technical concepts translated to everyday physical analogies',
      'Step-by-step math, theory, and code debugging tracks',
    ],
    techStack: ['Python', 'Streamlit', 'Markdown Renderer', 'Gemini PRO'],
    fileStructure: [
      {
        name: 'ai_tutor',
        type: 'folder',
        children: [
          { name: 'tutor.py', type: 'file', content: '# Multi-agent tutoring layout' },
          { name: 'syllabus_maker.py', type: 'file', content: 'def compose_agenda(topic): return f"Syllabus on {topic}"' }
        ]
      }
    ],
    reviews: [
      { id: 't1', user: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80', rating: 5, text: 'Explains quantum mechanics with incredible culinary analogies. My students love the interactive assignments.', date: '2026-05-11' }
    ],
    demoPlayground: {
      inputLabel: 'What topic is the student trying to learn?',
      placeholder: 'Type subject (e.g., Backpropagation in neural networks)...',
      defaultInput: 'Explain DNS (Domain Name System) to an 8-year-old',
      steps: [
        'De-constructing professional vocabulary definitions...',
        'Brainstorming everyday children analogies (The Phonebook metaphor)...',
        'Drafting clear question checkpoints for retention check...',
      ],
      simulatedOutput: '## 🌐 Hello Young Explorer! Let us explore how the Internet finds websites!\n\nImagine you want to phone your best friend Leo. You do not remember his actual phone number (like `555-0192`), but you definitely know his name: **Leo**! \n\nSo what do you do? You open your family\'s **Phonebook**, look up "Leo", find the number, and press dial! ☎️\n\n### The Internet has a big Phonebook called DNS! \nComputers do not look up words like `google.com`. They only understand long numbers called **IP Addresses** (like `142.250.190.46`).\n\nWhen you type `google.com` into your browser:\n1. Your computer instantly whispers to the **DNS Phonebook**: *"Hey! What is the phone number for Google?"*\n2. DNS answers back within a blink of an eye: *"The number is 142.250.190.46!"*\n3. Your computer dials that number and pulls up the screen!\n\n---\n\n### 🧠 Quick Checkpoint Question:\nWho acts as the "Internet Phonebook" when your web browser gets confused by names?'
    }
  },
  {
    id: 'seo-optimizer',
    name: 'SEO Optimization Agent',
    tagline: 'Audit site sitemaps, track keyword indexing, and optimize headers',
    category: 'Marketing & SEO',
    categorySlug: 'marketing',
    description: 'Audits custom digital properties, identifies high-potential keyword deficiencies, structures dynamic meta sitemaps, and rewrites header hierarchies to rank higher on search engines.',
    detailedOverview: 'Built to run as an autonomous marketing agent. Integrates with search indexing tools to discover ranking opportunities and write ready-to-deploy metadata.',
    price: 35,
    rating: 4.6,
    reviewCount: 94,
    iconName: 'TrendingUp',
    iconColor: 'amber',
    tags: ['SEO Auditor', 'Sitemaps', 'Keyword Ranking', 'Header Hierarchy'],
    features: [
      'Comprehensive HTML payload metadata audits',
      'Target high-traffic keyword recommendation indexing',
      'Dynamic competitive gaps calculations in structural outlines',
    ],
    techStack: ['Python', 'BeautifulSoup4', 'Gemini Node SDK', 'Regex SEO Engine'],
    fileStructure: [
      {
        name: 'seo_agent',
        type: 'folder',
        children: [
          { name: 'auditor.py', type: 'file', content: '# BeautifulSoup parser' },
          { name: 'keywords.json', type: 'file', content: '{ "ai_agent": "high_volume" }' }
        ]
      }
    ],
    reviews: [
      { id: 's1', user: 'Julian Pierce', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80', rating: 4.5, text: 'Our organic search volume has increased by 35% in our first month. The header restructuring was key.', date: '2026-05-02' }
    ],
    demoPlayground: {
      inputLabel: 'Input website path and landing header content:',
      placeholder: 'e.g., https://myshop.com - We sell cute dog socks',
      defaultInput: 'https://www.modernworkspaces.io - Header: "Buy beautiful metallic workspaces furniture and online luxury chairs for office setups"',
      steps: [
        'Crawling simulated landing page metadata tags...',
        'Identifying keyword cannibalization and low keyword intent patterns...',
        'Formulating high-volume keyword substitutes targeting search authority...',
        'Structuring optimized meta headers...',
      ],
      simulatedOutput: '### 🚀 SEO Structural Deficiencies Detected:\n- **Main Issue:** The main heading is too long and keyword-stuffed, diluting search authority.\n- **Deficiency:** Missing targeted modern search terms (e.g. Ergonomic Office Furniture, Remote Work setup).\n- **Google Snippet Preview Rating:** ⚠️ Fair\n\n---\n\n### 💎 Recommendation Blueprint:\n\n#### 1. Optimized Meta Description Tag:\n```html\n<title>Ergonomic Office Furniture & Luxury Chairs | Modern Workspaces</title>\n<meta name="description" content="Shop premium metallic computer workstations, heavy-duty ergonomic desk chairs, and design-led home office setups. Elevate your posture today. Free shipping." />\n```\n\n#### 2. Restructured Heading Architecture:\n- **H1:** `Custom Ergonomic Workspaces & Design Office Chairs`\n- **H2:** `Premium Metallic Desks Engineered for Focus`\n- **H3:** `Our Design Philosophy: Comfort Meets Remote Professionalism` keywords integrated.'
    }
  }
];
