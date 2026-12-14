export const profile = {
	name: 'Vikram Thalithaje',
	email: 'vikram.january@gmail.com',
	location: 'Tallinn, Estonia',
	resumeFile: 'vikram-thalithaje-resume.pdf',
	links: {
		linkedin: 'https://linkedin.com',
		github: 'https://github.com',
	},
};

export const audienceModes = [
	{
		id: 'forge',
		label: 'Forge',
		kicker: 'Forge View',
		intro:
			'Use this view when applying for backend, platform, tooling, reliability, or automation-heavy engineering roles.',
	},
	{
		id: 'signal',
		label: 'Signal',
		kicker: 'Signal View',
		intro:
			'Use this view when applying for technical analyst, product operations, product strategy, or cross-functional delivery roles.',
	},
];

export const hero = {
	eyebrow: 'Software Engineer | Technical Analyst',
	title: {
		forge:
			'Backend systems, automation, and platform reliability shaped into a focused engineering story.',
		signal:
			'Technical analysis, product systems thinking, and cross-functional delivery shaped into a focused product story.',
	},
	summary: {
		forge:
			'Engineer with experience spanning backend services, migrations, service monitoring, security workflows, and internal tools that make teams faster and systems more reliable.',
		signal:
			'Technical analyst and product-minded operator with experience in feasibility analysis, SQL-driven insight, platform operations, stakeholder communication, and workflow design.',
	},
	focus: {
		forge:
			'Lead with backend delivery, automation, service reliability, migration work, and security-minded engineering.',
		signal:
			'Lead with product analysis, platform insight, cross-functional execution, documentation, and operations-facing decision support.',
	},
};

export const featuredStats = [
	{ value: '8+', label: 'years across software, product systems, and analysis' },
	{ value: '5', label: 'industries touched through product and platform work' },
	{ value: '6', label: 'strong case-study candidates already visible in the resume' },
	{ value: '3', label: 'core lanes: engineering, analytics, and operations' },
];

export const skillCategories = [
	{
		id: 'backend',
		track: 'forge',
		title: 'Backend Engineering',
		summary: 'API-driven systems, migrations, integrations, and service reliability work.',
		skills: ['Node.js', 'Go', 'Python', 'APIs', 'System integrations'],
		evidence: [
			'Led a Node.js to Go migration for a key student demo service.',
			'Built backend modules in healthcare and partner-management products.',
			'Delivered workflow automation across repositories and internal systems.',
		],
	},
	{
		id: 'analytics',
		track: 'both',
		title: 'Data and Analytics',
		summary: 'SQL-heavy analysis, internal dashboards, crash insights, and reporting systems.',
		skills: ['SQL', 'Utilization analysis', 'Reporting', 'Dashboards', 'Crash analysis'],
		evidence: [
			'Compared broker usage patterns against Microsoft Partner Centre data.',
			'Built an API crash analysis dashboard for backend teams.',
			'Automated reporting to support operational decision-making.',
		],
	},
	{
		id: 'technical-analysis',
		track: 'signal',
		title: 'Product and Technical Analysis',
		summary: 'Feasibility analysis, risk assessment, stakeholder communication, and system mapping.',
		skills: ['Requirements analysis', 'Risk assessment', 'UML diagrams', 'Jira', 'Confluence'],
		evidence: [
			'Assessed technical feasibility and integration impact for new features.',
			'Reworked internal knowledge systems to reduce support effort.',
			'Translated business and platform needs into actionable technical work.',
		],
	},
	{
		id: 'cloud-ops',
		track: 'forge',
		title: 'Cloud and Operations',
		summary: 'Monitoring, event-driven workflows, internal tooling, and operational stability.',
		skills: ['AWS Lambda', 'Monitoring', 'Automation', 'Workflow tooling', 'Notifications'],
		evidence: [
			'Built a Lambda-based service monitoring tool with real-time alerts.',
			'Designed internal automations to reduce manual vulnerability triage.',
			'Improved platform reliability through operational visibility and tooling.',
		],
	},
	{
		id: 'security',
		track: 'forge',
		title: 'Security and Compliance',
		summary: 'Security hardening, vulnerability workflows, and compliance-oriented delivery.',
		skills: ['AWS WAF', 'ISMS', 'ISO 27001', 'Dependency security', 'Risk reviews'],
		evidence: [
			'Contributed to ISMS work that supported ISO 27001 certification.',
			'Implemented AWS WAF to strengthen service protection.',
			'Converted dependency alerts into actionable Jira tickets automatically.',
		],
	},
	{
		id: 'leadership',
		track: 'signal',
		title: 'Collaboration and Leadership',
		summary: 'Cross-functional execution, documentation, partner collaboration, and team guidance.',
		skills: ['Stakeholder management', 'Team leadership', 'Documentation', 'Partner communication'],
		evidence: [
			'Led cross-functional initiatives in CRM integration and dashboard delivery.',
			'Managed and supported small engineering teams on product-facing systems.',
			'Reworked knowledge-base content to improve internal usability.',
		],
	},
];

export const experience = [
	{
		company: 'Cloudmore',
		track: 'signal',
		title: 'Technical Analyst',
		period: 'Feb 2024 - Present',
		location: 'Tallinn, Estonia',
		summary:
			'Driving product and platform understanding through feasibility analysis, platform data review, automation, and documentation improvement.',
		highlights: [
			'Analyzed new feature feasibility, integration impact, and implementation risks before development.',
			'Used SQL to compare broker usage patterns against Microsoft Partner Centre data and surface platform insights.',
			'Designed a Dependabot-to-Jira workflow that reduced manual vulnerability triage across repositories.',
			'Supported ISMS and ISO 27001 compliance efforts through documentation and risk-related work.',
		],
		skills: ['Technical analysis', 'SQL', 'Security automation', 'Documentation'],
	},
	{
		company: 'Camp K12',
		track: 'forge',
		title: 'Software Engineer - Product and Ops Tools',
		period: 'Jan 2022 - Jun 2023',
		location: 'Gurgaon, India',
		summary:
			'Built product and operations tooling with a strong focus on service reliability, migration, and security.',
		highlights: [
			'Improved the student demo booking flow through a user-centric redesign.',
			'Implemented AWS WAF to strengthen web application protection.',
			'Built a Lambda-based monitoring system for real-time service alerts.',
			'Led migration of a key service from Node.js to Go for better scalability and efficiency.',
		],
		skills: ['Backend', 'AWS', 'Monitoring', 'Go migration'],
	},
	{
		company: 'Fitternity',
		track: 'both',
		title: 'Software Engineer - Product Integrations',
		period: 'Jan 2020 - Dec 2021',
		location: 'Mumbai, India',
		summary:
			'Worked across integrations, internal dashboards, and partner-facing systems after CRM acquisition.',
		highlights: [
			'Acted as a key technical stakeholder in CRM integration after the BYG acquisition.',
			'Led delivery of a dashboard for partners to track bookings, attendance, and revenue.',
			'Built an API crash analysis dashboard to help backend teams diagnose issues faster.',
		],
		skills: ['Integrations', 'Dashboards', 'Leadership', 'Analytics'],
	},
	{
		company: 'Kaam 24',
		track: 'forge',
		title: 'Backend Developer',
		period: 'May 2019 - Dec 2019',
		location: 'New Delhi, India',
		summary:
			'Focused on chatbot workflows, scheduled notifications, engagement experimentation, and reporting automation.',
		highlights: [
			'Built a rule-based Facebook chatbot that increased registrations by 30 percent.',
			'Implemented scheduled notifications and A/B tested messaging to improve engagement.',
			'Automated report generation for smoother operational analysis.',
		],
		skills: ['Backend', 'Automation', 'Experimentation', 'Reporting'],
	},
	{
		company: 'Applied Cognition Systems Pvt Ltd',
		track: 'forge',
		title: 'Software Engineer',
		period: 'Jun 2016 - Apr 2019',
		location: 'Manipal, India',
		summary:
			'Delivered healthcare-oriented backend capabilities focused on operational clarity and data consistency.',
		highlights: [
			'Implemented a medication reminder and tracking module for patient monitoring.',
			'Designed a centralized drug database for a pharmacy supply chain platform.',
		],
		skills: ['Backend', 'Data modeling', 'Healthcare systems'],
	},
];

export const caseStudies = [
	{
		track: 'signal',
		tag: 'Security Automation',
		title: 'Dependabot alerts into actionable Jira tickets',
		summary:
			'Turned dependency alerts into a workflow teams could actually act on, reducing repetitive triage and improving visibility across repositories.',
		approach:
			'Mapped alert inputs, ticket rules, and repository workflows into an automated vulnerability-management path that fit existing team operations.',
		impact: 'Reduced manual triage',
		skills: ['Automation', 'Security', 'Workflow design', 'Jira'],
	},
	{
		track: 'forge',
		tag: 'Backend Migration',
		title: 'Migrated a key service from Node.js to Go',
		summary:
			'Led a service migration to improve performance, scalability, and operational efficiency in a product-critical workflow.',
		approach:
			'Balanced migration planning, implementation, and rollout concerns while preserving service continuity for a user-facing product flow.',
		impact: 'Improved performance profile',
		skills: ['Go', 'Node.js', 'Architecture', 'Backend systems'],
	},
	{
		track: 'forge',
		tag: 'Monitoring',
		title: 'Built AWS Lambda service monitoring with real-time alerts',
		summary:
			'Created internal tooling that surfaced service issues faster and helped teams respond before problems lingered.',
		approach:
			'Used serverless monitoring and notification logic to detect service issues and send immediate signals to the right teams.',
		impact: 'Faster issue response',
		skills: ['AWS Lambda', 'Monitoring', 'Reliability', 'Operations'],
	},
	{
		track: 'signal',
		tag: 'Analytics',
		title: 'Analyzed broker utilization with SQL',
		summary:
			'Used platform data and partner-center comparisons to identify how brokers were actually using the system and where platform efficiency could improve.',
		approach:
			'Queried and compared usage patterns against external system data to produce decision-ready insights for product and platform teams.',
		impact: 'Sharper platform insight',
		skills: ['SQL', 'Technical analysis', 'Reporting', 'Platform operations'],
	},
];

export const productPortfolio = [
	{
		track: 'signal',
		tag: 'Product Case Study',
		title: 'Rendin × Moving Services',
		subtitle: 'The gap after the signature',
		summary:
			'Rendin knows every tenant\'s move-in date and address. No moving company in Estonia has this data. This case study analyses what a lightweight referral feature would look like — the UX, the partner model, and the revenue math — and includes a clickable prototype of the tenant flow.',
		url: '/portfolio/rendin-moving',
		prototypeUrl: '/prototypes/moving-help/',
	},
	{
		track: 'signal',
		tag: 'Product and System Analysis',
		title: 'Pay-later for move-in costs',
		subtitle: 'From the problem to the API contract',
		summary:
			'A tenant has days to pay a deposit and first month\'s rent. This case study works through a pay-later option step by step: the decisions and why, requirements and user stories, BPMN process flows, a service map with sequence diagrams, an OpenAPI contract with a Postman collection, data mapping, and the security and consumer-credit rules. It ends in a clickable prototype that runs the same rules.',
		url: '/prototypes/moving-help-paylater/case-study/index.html',
		prototypeUrl: '/prototypes/moving-help-paylater/index.html',
	},
];

export const sideProjects = [
	{
		name: 'Sidecar: a subagent panel for Claude Code',
		track: 'forge',
		url: 'https://github.com/vicks07/sidecar',
		cta: 'View on GitHub',
		summary:
			'A Claude Code mod that adds a side pane listing the subagents of the current session: what each one was asked to do, its status, how long it has run and its latest action. From the pane you can read an agent\'s transcript, send it your next message, or stop it.',
		highlights: [
			'Agents waiting on a permission are flagged "needs you" and sorted to the top, so nothing stalls unnoticed.',
			'Routes one typed message to a chosen agent, with a "sending to" line above the prompt, then hands input back to main Claude.',
			'Installs as a Claude Code plugin marketplace, with tests that run the pane on terminal, desktop, VS Code and mobile surfaces.',
			'TypeScript and React on the early-access mods API. Open source, MIT licensed.',
		],
		image: {
			src: '/sidecar/working.png',
			alt: 'The Sidecar pane: two agents working, one listed under its parent, five finished, and the details of the selected agent below.',
			width: 484,
			height: 982,
		},
		gallery: [
			{ src: '/sidecar/stop.png', alt: 'The pane asking "Stop this agent?" with keys for yes and cancel.', width: 484, height: 902 },
			{ src: '/sidecar/message.png', alt: 'The pane after choosing Message: the row is marked and the details say the next message goes to this agent.', width: 347, height: 682 },
		],
	},
	{
		name: 'NoFluff AI',
		track: 'signal',
		url: 'https://www.nofluff.space',
		summary:
			'AI-powered personal project that summarises long-form LinkedIn posts into concise, high-signal insights.',
		highlights: [
			'Built around the idea that many LinkedIn posts are long on framing and short on signal.',
			'Focuses on helping readers get to the actual point faster.',
			'Published publicly at nofluff.space.',
		],
	},
];
