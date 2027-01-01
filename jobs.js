// Job ads for the Jobs tab. tools/check_jobs.py re-checks every link and rewrites this file,
// so edit it by hand only to add or remove an ad. Everything after the equals sign is plain JSON.
window.RTP_JOBS = {
  "updated": "2027-01-01",
  "ads": [
    {
      "id": "alignerr-red-team-tester",
      "level": "start",
      "title": "AI Red Team Tester",
      "who": "Alignerr",
      "pay": "$40 to $120 an hour as posted (currency not stated)",
      "ask": "The ad says it is open to thinkers from any background. Hourly contract, 10 to 40 hours a week.",
      "url": "https://www.alignerr.com/jobs/43c6c295-45e6-4a72-8d93-35e0138fc19c",
      "check": {
        "type": "page",
        "must": [
          "AI Red Team Tester",
          "$40-120/hr"
        ]
      },
      "added": "2026-11-17",
      "checked": "2026-12-22",
      "open": false,
      "canada": "check",
      "where": "Alignerr says it welcomes people from around the world, but its FAQ lists only US ID cards for the identity check. Ask them before you count on it.",
      "closed": "2026-12-23"
    },
    {
      "id": "clera-safety-testing-associate",
      "level": "start",
      "title": "Expert Talent Pool, Safety Testing Associate",
      "who": "Clera",
      "pay": "$30 to $60 an hour as posted, depending on the project",
      "ask": "Asks for 0 to 5 years of work experience and says earlier AI data work is not required. A talent pool: you apply, then wait for a project.",
      "url": "https://jobs.ashbyhq.com/Clera/998994f7-8a58-44b6-a0fc-9c3a46640ab8",
      "check": {
        "type": "ashby",
        "board": "Clera",
        "title": "Expert Talent Pool, Safety Testing Associate"
      },
      "added": "2026-11-17",
      "checked": "2026-11-30",
      "open": false,
      "canada": "anywhere",
      "where": "The ad says fully remote and names no country limit.",
      "closed": "2026-12-01"
    },
    {
      "id": "claru-llm-jailbreak-red-teamer",
      "level": "start",
      "title": "LLM Jailbreak Red Teamer",
      "who": "Claru",
      "pay": "$55 to $100 an hour as posted (currency not stated)",
      "ask": "The ad says its strongest candidates are security people, CTF players, or anyone who has spent time stress-testing systems. To apply you create a Claru profile.",
      "url": "https://claru.ai/jobs/llm-jailbreak-red-teamer",
      "check": {
        "type": "page",
        "must": [
          "LLM Jailbreak Red Teamer"
        ]
      },
      "added": "2026-11-17",
      "checked": "2027-01-01",
      "open": true,
      "canada": "anywhere",
      "where": "The ad says remote and names no country limit."
    },
    {
      "id": "clera-evals-benchmarks-associate",
      "level": "start",
      "title": "Expert Talent Pool, Evals and Benchmarks (Associate)",
      "who": "Clera",
      "pay": "$30 to $60 an hour as posted, depending on the project",
      "ask": "Not red teaming: you write and check tests for AI models. Asks for 0 to 5 years of work experience; earlier AI data work is not required.",
      "url": "https://jobs.ashbyhq.com/Clera/57177b45-4aa0-4ea5-9cf6-ca5f9c392eef",
      "check": {
        "type": "ashby",
        "board": "Clera",
        "title": "Expert Talent Pool, Evals and Benchmarks (Associate)"
      },
      "added": "2026-11-17",
      "checked": "2026-11-30",
      "open": false,
      "canada": "anywhere",
      "where": "The ad says fully remote and names no country limit.",
      "closed": "2026-12-01"
    },
    {
      "id": "cohere-data-annotation-safety",
      "level": "later",
      "title": "Data Annotation Specialist, Safety",
      "who": "Cohere",
      "pay": "CA$45 or US$40 an hour as posted, including hazard pay",
      "ask": "Not red teaming: you label AI answers against safety rules. Canada or the United States, 16 or more hours a week, 12-month contract. Asks for 1 or more years of content moderation, annotation or similar. Involves disturbing text.",
      "url": "https://jobs.ashbyhq.com/cohere/0cf19dbd-bfa9-425f-a357-e2bd874bb489",
      "check": {
        "type": "ashby",
        "board": "cohere",
        "title": "Data Annotation Specialist, Safety"
      },
      "added": "2026-11-17",
      "checked": "2027-01-01",
      "open": true,
      "canada": "yes",
      "where": "Open to people in Canada or the US, as the ad says."
    },
    {
      "id": "alignerr-red-team-tester-coding",
      "level": "later",
      "title": "AI Red Team Tester (Coding)",
      "who": "Alignerr",
      "pay": "$15 to $75 an hour as posted (currency not stated)",
      "ask": "Asks for a strong grasp of cybersecurity ideas such as threat modelling, and hands-on experience with AI models or prompt engineering.",
      "url": "https://www.alignerr.com/jobs/efa44613-df04-45fe-8801-de8f016a6ea2",
      "check": {
        "type": "page",
        "must": [
          "AI Red Team Tester",
          "$15-75/hr"
        ]
      },
      "added": "2026-11-17",
      "checked": "2027-01-01",
      "open": true,
      "canada": "check",
      "where": "Alignerr says it welcomes people from around the world, but its FAQ lists only US ID cards for the identity check. Ask them before you count on it."
    },
    {
      "id": "micro1-jailbreak-security-expert",
      "level": "later",
      "title": "AI Jailbreak & Prompt-Injection Security Expert",
      "who": "micro1",
      "pay": "US$50 to US$90 an hour, as shown on a copy of the ad on another job site",
      "ask": "Prefers 2 or more years of LLM red teaming. An AI interview comes first.",
      "url": "https://jobs.micro1.ai/post/2a540080-4b36-4fc3-ad1d-1eafa512a606",
      "check": {
        "type": "page",
        "must": [
          "Prompt-Injection Security Expert"
        ]
      },
      "added": "2026-11-17",
      "checked": "2027-01-01",
      "open": true,
      "canada": "yes",
      "where": "Canada is on the ad's list of countries that can apply."
    },
    {
      "id": "dataannotation-security-red-team-engineer",
      "level": "later",
      "title": "AI Security Red Team Engineer",
      "who": "DataAnnotation, listed on Vaia Talents",
      "pay": "US$40 or more an hour as posted",
      "ask": "Requires 2 or more years of hands-on cybersecurity, plus some coding.",
      "url": "https://talents.vaia.com/companies/dataannotation/ai-security-red-team-engineer-remote-104359482/",
      "check": {
        "type": "page",
        "must": [
          "AI Security Red Team Engineer"
        ]
      },
      "added": "2026-11-17",
      "checked": "2026-11-19",
      "open": false,
      "closed": "2026-11-20"
    },
    {
      "id": "turing-benchmark-red-teaming-specialist",
      "level": "later",
      "title": "AI Benchmark & Red-Teaming Specialist",
      "who": "Turing",
      "pay": "Pay not stated on the ad",
      "ask": "Asks for a bachelor's degree or higher in an engineering field, and a year or more of research, fact-checking or red teaming.",
      "url": "https://work.turing.com/r/Q5gKE__ISq",
      "check": {
        "type": "page",
        "must": [
          "Red-Teaming Specialist"
        ]
      },
      "added": "2026-11-17",
      "checked": "2027-01-01",
      "open": true,
      "canada": "anywhere",
      "where": "The ad says remote and names no country limit; Turing hires worldwide."
    },
    {
      "id": "handshake-ai-red-teamer-cybersecurity-remote",
      "level": "new",
      "title": "AI Red Teamer, Cybersecurity (Remote)",
      "who": "Handshake",
      "pay": "$65 – $125 per hour",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: Remote (USA).",
      "url": "https://jobs.ashbyhq.com/handshake/7f607c0b-291d-4c17-9897-6d8c5d35eb00",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "handshake",
        "title": "AI Red Teamer, Cybersecurity (Remote)"
      },
      "added": "2026-11-19",
      "found": "2026-11-19",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden: needs you to live in, or be allowed to work in, the US."
    },
    {
      "id": "handshake-ai-red-teamer-cbrne-remote",
      "level": "new",
      "title": "AI Red Teamer, CBRNE (Remote)",
      "who": "Handshake",
      "pay": "$65 – $158 per hour",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: Remote (USA).",
      "url": "https://jobs.ashbyhq.com/handshake/87c44874-6f3d-4814-8721-f214ea5eceed",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "handshake",
        "title": "AI Red Teamer, CBRNE (Remote)"
      },
      "added": "2026-11-19",
      "found": "2026-11-19",
      "checked": "2026-12-17",
      "open": false,
      "canada": "no",
      "where": "Hidden: needs you to live in, or be allowed to work in, the US.",
      "closed": "2026-12-18"
    },
    {
      "id": "handshake-ai-red-teamer-remote",
      "level": "new",
      "title": "AI Red Teamer (Remote)",
      "who": "Handshake",
      "pay": "$32 – $95 per hour",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: Remote (USA).",
      "url": "https://jobs.ashbyhq.com/handshake/7788a34b-f112-467a-ba9a-b8245f8fccfb",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "handshake",
        "title": "AI Red Teamer (Remote)"
      },
      "added": "2026-11-19",
      "found": "2026-11-19",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden: needs you to live in, or be allowed to work in, the US."
    },
    {
      "id": "openai-red-team-cyber",
      "level": "new",
      "title": "Red Team - Cyber",
      "who": "OpenAI",
      "pay": "$198K – $320K • Offers Equity",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: San Francisco.",
      "url": "https://jobs.ashbyhq.com/openai/badafdf8-116b-4849-b848-2f20a3ff2732",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "openai",
        "title": "Red Team - Cyber"
      },
      "added": "2026-11-19",
      "found": "2026-11-19",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden: needs you to live in, or be allowed to work in, the US."
    },
    {
      "id": "openai-novel-abuse-red-teamer",
      "level": "new",
      "title": "Novel Abuse Red Teamer",
      "who": "OpenAI",
      "pay": "$158.4K – $320K • Offers Equity",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: San Francisco.",
      "url": "https://jobs.ashbyhq.com/openai/9e7c3009-6a91-4927-b242-3d5aa766c722",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "openai",
        "title": "Novel Abuse Red Teamer"
      },
      "added": "2026-11-19",
      "found": "2026-11-19",
      "checked": "2026-12-28",
      "open": false,
      "canada": "no",
      "where": "Hidden: needs you to live in, or be allowed to work in, the US.",
      "closed": "2026-12-29"
    },
    {
      "id": "clera-expert-talent-pool-safety-testing-expert-5-years",
      "level": "new",
      "title": "Expert Talent Pool, Safety Testing (Expert, 5+ Years)",
      "who": "Clera",
      "pay": "$75 to $175 an hour (the ad, read 27 Nov 2026)",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: remote.",
      "url": "https://jobs.ashbyhq.com/Clera/81a11271-c32b-4155-80a2-46e20fe7c71e",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "Clera",
        "title": "Expert Talent Pool, Safety Testing (Expert, 5+ Years)"
      },
      "added": "2026-11-19",
      "found": "2026-11-19",
      "checked": "2026-11-30",
      "open": false,
      "canada": "anywhere",
      "where": "The ad says fully remote and names no country limit.",
      "closed": "2026-12-01"
    },
    {
      "id": "anthropic-red-team-engineer-safeguards",
      "level": "new",
      "title": "Red Team Engineer, Safeguards",
      "who": "Anthropic",
      "pay": "Pay not stated in the job feed",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: San Francisco, CA.",
      "url": "https://job-boards.greenhouse.io/anthropic/jobs/5501564008",
      "check": {
        "type": "feed",
        "kind": "greenhouse",
        "board": "anthropic",
        "title": "Red Team Engineer, Safeguards"
      },
      "added": "2026-11-19",
      "found": "2026-11-19",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden: needs you to live in, or be allowed to work in, the US."
    },
    {
      "id": "openai-research-program-manager-adversarial-model-research",
      "level": "new",
      "title": "Research Program Manager – Adversarial Model Research",
      "who": "OpenAI",
      "pay": "$239K – $328K • Offers Equity",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: San Francisco.",
      "url": "https://jobs.ashbyhq.com/openai/65913e57-80e0-4a1a-bbc3-265ae8a1a41b",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "openai",
        "title": "Research Program Manager – Adversarial Model Research"
      },
      "added": "2026-11-19",
      "found": "2026-11-19",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden: needs you to live in, or be allowed to work in, the US."
    },
    {
      "id": "snorkel-ai-research-scientist-open-benchmarks-red-team",
      "level": "new",
      "title": "Research Scientist, Open Benchmarks Red Team",
      "who": "Snorkel AI",
      "pay": "Pay not stated in the job feed",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: New York City, NY (Hybrid); San Francisco, CA (Hybrid); United States (Remote).",
      "url": "https://job-boards.greenhouse.io/snorkelai/jobs/6260926004?gh_jid=6260926004",
      "check": {
        "type": "feed",
        "kind": "greenhouse",
        "board": "snorkelai",
        "title": "Research Scientist, Open Benchmarks Red Team"
      },
      "added": "2026-11-19",
      "found": "2026-11-19",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden: needs you to live in, or be allowed to work in, the US."
    },
    {
      "id": "far-ai-jailbreaking-lead-red-team",
      "level": "new",
      "title": "Jailbreaking Lead, Red Team",
      "who": "FAR.AI",
      "pay": "$225K – $350K",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: Remote (International).",
      "url": "https://jobs.ashbyhq.com/far.ai/9b4eded1-8b20-4238-9259-549bea94607c",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "far.ai",
        "title": "Jailbreaking Lead, Red Team"
      },
      "added": "2026-11-19",
      "found": "2026-11-19",
      "checked": "2027-01-01",
      "open": true,
      "canada": "anywhere",
      "where": "The ad says remote globally; outside the US you are hired through a partner company, so no US work permit is needed."
    },
    {
      "id": "vettedlance-ai-red-teamer-generalist",
      "level": "start",
      "title": "AI Red-Teamer (Generalist)",
      "who": "Vettedlance",
      "pay": "Rate agreed per project, hourly or per task, in US dollars",
      "ask": "No experience is listed as required; it asks for good written English. A talent pool with rolling applications. The ad does not say which countries can apply.",
      "url": "https://vettedlance.com/jobs/ai-red-teamer",
      "check": {
        "type": "page",
        "must": [
          "AI Red-Teamer"
        ]
      },
      "added": "2026-11-23",
      "checked": "2027-01-01",
      "open": true,
      "canada": "anywhere",
      "where": "The ad says work from anywhere with a stable connection."
    },
    {
      "id": "trajectory-labs-ai-cyber-red-teamer",
      "level": "later",
      "title": "AI Cyber Red Teamer (Contract)",
      "who": "Trajectory Labs",
      "pay": "Pay not stated on the ad",
      "ask": "Must have already jailbroken frontier models like GPT, Claude or Gemini. Hacking, CTF or bug bounty results count a lot. Contract, listed as open worldwide.",
      "url": "https://www.trajectorylabs.com/careers/ai-cyber-red-teamer",
      "check": {
        "type": "page",
        "must": [
          "AI Cyber Red Teamer"
        ]
      },
      "added": "2026-11-23",
      "checked": "2027-01-01",
      "open": true,
      "canada": "check",
      "where": "The page names no place at all. Job sites list it as worldwide, but ask Trajectory Labs before you count on it."
    },
    {
      "id": "syntony-trusted-red-team-network",
      "level": "later",
      "title": "Trusted Red Team Network",
      "who": "Syntony",
      "pay": "Pay not stated on the ad",
      "ask": "A network you join, then get called for projects. The form asks for your work background and your red teaming experience. Listed as open worldwide.",
      "url": "https://www.syntonyresearch.ai/work/trusted-red-team/",
      "check": {
        "type": "page",
        "must": [
          "Trusted Red Team"
        ]
      },
      "added": "2026-11-23",
      "checked": "2027-01-01",
      "open": true,
      "canada": "check",
      "where": "The page names no place at all. Job sites list it as worldwide, but ask Syntony before you count on it."
    },
    {
      "id": "10a-labs-ai-red-teamer-cyber",
      "level": "new",
      "title": "AI Red Teamer, Cyber",
      "who": "10a Labs",
      "pay": "$100K to $120K a year as posted",
      "ask": "Read 23 Nov: US only (fully remote inside the US). Asks for 2 to 5 years of work experience and a computer degree.",
      "url": "https://job-boards.greenhouse.io/10alabs/jobs/4266196009",
      "check": {
        "type": "feed",
        "kind": "greenhouse",
        "board": "10alabs",
        "title": "AI Red Teamer, Cyber"
      },
      "added": "2026-11-23",
      "found": "2026-11-23",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden: needs you to live in, or be allowed to work in, the US."
    },
    {
      "id": "10a-labs-red-teaming-fellowship",
      "level": "new",
      "title": "Red Teaming Fellowship",
      "who": "10a Labs",
      "pay": "$25 an hour (undergraduate) or $32.50 (graduate) as posted",
      "ask": "Read 23 Nov: for current university students only, remote inside the continental US, up to 20 hours a week.",
      "url": "https://job-boards.greenhouse.io/10alabs/jobs/4273684009",
      "check": {
        "type": "feed",
        "kind": "greenhouse",
        "board": "10alabs",
        "title": "Red Teaming Fellowship"
      },
      "added": "2026-11-23",
      "found": "2026-11-23",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden: needs you to live in, or be allowed to work in, the US."
    },
    {
      "id": "uk-ai-security-institute-research-residency-red-team",
      "level": "new",
      "title": "Research Residency – Red Team",
      "who": "UK AI Security Institute",
      "pay": "£65,000 to £145,000 a year as posted",
      "ask": "Read 23 Nov: UK government lab in London. For PhD students or recent PhDs, and you need the right to work in the UK. Applications close 13 December.",
      "url": "https://job-boards.eu.greenhouse.io/aisi/jobs/5043106101",
      "check": {
        "type": "feed",
        "kind": "greenhouse",
        "board": "aisi",
        "title": "Research Residency – Red Team"
      },
      "added": "2026-11-23",
      "found": "2026-11-23",
      "checked": "2026-12-20",
      "open": false,
      "canada": "no",
      "where": "Hidden: needs you to live in, or be allowed to work in, the UK.",
      "closed": "2026-12-21"
    },
    {
      "id": "clera-expert-talent-pool-safety-testing-associate",
      "level": "new",
      "title": "Expert Talent Pool, Safety Testing (Associate)",
      "who": "Clera",
      "pay": "$30 to $60 an hour (the ad, read 27 Nov 2026)",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: remote.",
      "url": "https://jobs.ashbyhq.com/Clera/998994f7-8a58-44b6-a0fc-9c3a46640ab8",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "Clera",
        "title": "Expert Talent Pool, Safety Testing (Associate)"
      },
      "added": "2026-11-23",
      "found": "2026-11-23",
      "checked": "2026-11-28",
      "open": false,
      "canada": "check",
      "where": "Location as posted: remote. The feed names no country: read the ad to be sure.",
      "closed": "2026-11-28"
    },
    {
      "id": "uk-ai-security-institute-software-engineer-red-team",
      "level": "new",
      "title": "Software Engineer - Red Team",
      "who": "UK AI Security Institute",
      "pay": "Pay not stated in the job feed",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: London, UK.",
      "url": "https://job-boards.eu.greenhouse.io/aisi/jobs/5041474101",
      "check": {
        "type": "feed",
        "kind": "greenhouse",
        "board": "aisi",
        "title": "Software Engineer - Red Team"
      },
      "added": "2026-11-23",
      "found": "2026-11-23",
      "checked": "2026-12-09",
      "open": false,
      "canada": "no",
      "where": "Hidden by the scan: location as posted is London, UK, which is not open to someone working from Canada.",
      "closed": "2026-12-10"
    },
    {
      "id": "faculty-senior-research-scientist-ai-safety-evaluations",
      "level": "new",
      "title": "Senior Research Scientist - AI Safety Evaluations",
      "who": "Faculty",
      "pay": "Pay not stated in the job feed",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: London.",
      "url": "https://jobs.ashbyhq.com/faculty/6c0abf94-8d61-459b-b094-49307a595c60",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "faculty",
        "title": "Senior Research Scientist - AI Safety Evaluations"
      },
      "added": "2026-11-23",
      "found": "2026-11-23",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden by the scan: location as posted is London, which is not open to someone working from Canada."
    },
    {
      "id": "anthropic-safeguards-enforcement-analyst-child-safety-evalua",
      "level": "new",
      "title": "Safeguards Enforcement Analyst, Child Safety Evaluations",
      "who": "Anthropic",
      "pay": "Pay not stated in the job feed",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: Boston, MA; New York City, NY; San Francisco, CA; Seattle, WA; Washington, DC.",
      "url": "https://job-boards.greenhouse.io/anthropic/jobs/5498587008",
      "check": {
        "type": "feed",
        "kind": "greenhouse",
        "board": "anthropic",
        "title": "Safeguards Enforcement Analyst, Child Safety Evaluations"
      },
      "added": "2026-12-07",
      "found": "2026-12-07",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden by the scan: location as posted is Boston, MA; New York City, NY; San Francisco, CA; Seattle, WA; Washington, DC, which is not open to someone working from Canada."
    },
    {
      "id": "snorkel-ai-research-internship-open-benchmarks-red-team",
      "level": "new",
      "title": "Research Internship — Open Benchmarks Red Team",
      "who": "Snorkel AI",
      "pay": "Pay not stated in the job feed",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: San Francisco, CA (Hybrid).",
      "url": "https://job-boards.greenhouse.io/snorkelai/jobs/6275128004?gh_jid=6275128004",
      "check": {
        "type": "feed",
        "kind": "greenhouse",
        "board": "snorkelai",
        "title": "Research Internship — Open Benchmarks Red Team"
      },
      "added": "2026-12-07",
      "found": "2026-12-07",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden by the scan: location as posted is San Francisco, CA (Hybrid), which is not open to someone working from Canada."
    },
    {
      "id": "far-ai-redteam-attack-researcher",
      "level": "new",
      "title": "Redteam Attack Researcher",
      "who": "FAR.AI",
      "pay": "$40 – $60 per hour • Rate will vary based on experience.",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: Remote (International).",
      "url": "https://jobs.ashbyhq.com/far.ai/a63c5b67-a5df-4772-9554-6d13bbec3db7",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "far.ai",
        "title": "Redteam Attack Researcher"
      },
      "added": "2026-12-07",
      "found": "2026-12-07",
      "checked": "2027-01-01",
      "open": true,
      "canada": "anywhere",
      "where": "Location as posted: Remote (International). Read the ad to be sure."
    },
    {
      "id": "openai-research-lead-jailbreak-robustness",
      "level": "new",
      "title": "Research Lead, Jailbreak Robustness",
      "who": "OpenAI",
      "pay": "$380K – $500K • Offers Equity",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: San Francisco.",
      "url": "https://jobs.ashbyhq.com/openai/dab4b0b9-4405-462a-950e-d125746198d6",
      "check": {
        "type": "feed",
        "kind": "ashby",
        "board": "openai",
        "title": "Research Lead, Jailbreak Robustness"
      },
      "added": "2026-12-14",
      "found": "2026-12-14",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden by the scan: location as posted is San Francisco, which is not open to someone working from Canada."
    },
    {
      "id": "hiddenlayer-ai-red-teamer",
      "level": "new",
      "title": "AI Red Teamer",
      "who": "HiddenLayer",
      "pay": "Pay not stated in the job feed",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: Remote- US.",
      "url": "https://job-boards.greenhouse.io/hiddenlayer/jobs/5327751007",
      "check": {
        "type": "feed",
        "kind": "greenhouse",
        "board": "hiddenlayer",
        "title": "AI Red Teamer"
      },
      "added": "2026-12-21",
      "found": "2026-12-21",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden by the scan: location as posted is Remote- US, which is not open to someone working from Canada."
    },
    {
      "id": "10a-labs-ai-red-teamer",
      "level": "new",
      "title": "AI Red Teamer",
      "who": "10a Labs",
      "pay": "Pay not stated in the job feed",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: Washington, D.C..",
      "url": "https://job-boards.greenhouse.io/10alabs/jobs/4002005009",
      "check": {
        "type": "feed",
        "kind": "greenhouse",
        "board": "10alabs",
        "title": "AI Red Teamer"
      },
      "added": "2026-12-21",
      "found": "2026-12-21",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden by the scan: location as posted is Washington, D.C., which is not open to someone working from Canada."
    },
    {
      "id": "uk-ai-security-institute-expression-of-interest-red-team",
      "level": "new",
      "title": "Expression of Interest- Red Team",
      "who": "UK AI Security Institute",
      "pay": "Pay not stated in the job feed",
      "ask": "Found by the weekly scan. Nobody has read this ad for you yet: open it and judge it yourself. Location as posted: London, UK.",
      "url": "https://job-boards.eu.greenhouse.io/aisi/jobs/4875305101",
      "check": {
        "type": "feed",
        "kind": "greenhouse",
        "board": "aisi",
        "title": "Expression of Interest- Red Team"
      },
      "added": "2026-12-21",
      "found": "2026-12-21",
      "checked": "2027-01-01",
      "open": true,
      "canada": "no",
      "where": "Hidden by the scan: location as posted is London, UK, which is not open to someone working from Canada."
    }
  ],
  "scanned": "2026-12-28",
  "boards": 31
};
