export type CaseStudy = {
    slug: string;
    company: string;
    type: string;
    tagline: string;
    problem: string;
    solution: string;
    result: string;
    // Rich page content
    overview: string;
    challenge: {
        title: string;
        description: string;
        painPoints: string[];
    };
    approach: {
        title: string;
        description: string;
        steps: { label: string; detail: string }[];
    };
    impact: {
        title: string;
        description: string;
        metrics: { value: string; label: string }[];
    };
    techStack: string[];
    timeline: string;
    teamSize: string;
};

export const caseStudies: CaseStudy[] = [
    {
        slug: "blockhouse",
        company: "Blockhouse",
        type: "Trading Analytics",
        tagline: "Scaling a Complex Trading Platform Without an Engineering Team",
        problem: "A non-technical founder needed to scale a complex trading platform.",
        solution: "FlexLab provided full-stack engineering partnership.",
        result: "Saved millions in engineering costs + secured funding.",
        overview:
            "Blockhouse is an institutional-grade trading analytics platform built to help hedge funds and family offices benchmark execution quality. When the founder came to FlexLab, they had a promising MVP but no in-house engineering bench capable of scaling it.",
        challenge: {
            title: "An Ambitious Platform. A Lean Team.",
            description:
                "The Blockhouse founder was deep in domain expertise — finance, execution quality, TCA — but lacked the technical infrastructure to turn a working prototype into a production-grade SaaS platform that could satisfy institutional due diligence.",
            painPoints: [
                "No in-house engineers capable of handling financial data pipelines at scale",
                "The prototype was brittle — not suitable for institutional demo environments",
                "Investor pressure to launch a polished, secure, and auditable platform",
                "Real-time transaction cost analysis required sub-second data throughput",
            ],
        },
        approach: {
            title: "Full-Stack Engineering Partnership",
            description:
                "FlexLab embedded as a full engineering partner, not just a contractor. We owned architecture decisions, led code reviews, and shipped production features on a weekly cadence.",
            steps: [
                {
                    label: "Architecture Audit",
                    detail:
                        "We reviewed the existing codebase, identified critical failure points, and designed a scalable microservices architecture for their data ingestion layer.",
                },
                {
                    label: "Data Pipeline Rebuild",
                    detail:
                        "Rebuilt the core financial data pipelines with fault-tolerant streaming, enabling real-time TCA computation at millisecond granularity.",
                },
                {
                    label: "Dashboard Overhaul",
                    detail:
                        "Redesigned the front-end analytics dashboard to meet institutional UX standards — clean, data-dense, and performant even with complex multi-leg order breakdowns.",
                },
                {
                    label: "Investor Demo Hardening",
                    detail:
                        "Prepared the platform for investor scrutiny: security audit, performance benchmarks, uptime monitoring, and documented API contracts.",
                },
            ],
        },
        impact: {
            title: "Funding Secured. Costs Slashed.",
            description:
                "Blockhouse emerged from our engagement as a credible, scalable platform. The engineering quality gave the founder confidence in every investor room.",
            metrics: [
                { value: "$2M+", label: "Saved in Engineering Costs" },
                { value: "Series A", label: "Funding Round Closed" },
                { value: "8ms", label: "Avg. Data Latency" },
                { value: "99.9%", label: "Platform Uptime" },
            ],
        },
        techStack: ["Next.js", "Python", "PostgreSQL", "Redis", "AWS", "WebSockets", "Docker"],
        timeline: "6 months",
        teamSize: "4 engineers",
    },
    {
        slug: "hoodwinked",
        company: "Hoodwinked",
        type: "Fintech",
        tagline: "Exposing Hidden Broker Fees with AI-Powered Analytics",
        problem: "Retail traders bleeding money to hidden broker fees.",
        solution: "AI-Powered Analytics instantly detecting hidden costs.",
        result: "Immediate boost in trader profits and transparency.",
        overview:
            "Hoodwinked is a fintech platform built to level the playing field for retail traders by detecting hidden brokerage costs that silently erode profits. FlexLab engineered the AI engine that powers its real-time fee detection and visualization.",
        challenge: {
            title: "The Market Doesn't Tell You What It Costs",
            description:
                "Most retail traders are unaware of the markup, payment for order flow, and spread costs embedded in every trade. Hoodwinked wanted to surface this in real time — but building an accurate, explainable AI model for this was non-trivial.",
            painPoints: [
                "Broker cost structures are deliberately opaque and vary by asset class",
                "Existing solutions were too slow — users needed answers in milliseconds",
                "The model needed to be explainable to non-technical retail traders",
                "Regulatory compliance required careful data handling and audit trails",
            ],
        },
        approach: {
            title: "AI That Speaks Trader",
            description:
                "FlexLab designed and trained a multi-model system that compares executed prices against best-execution benchmarks, surfacing broker markups in a way that even novice traders can immediately understand.",
            steps: [
                {
                    label: "Market Data Integration",
                    detail:
                        "Connected to a multi-source market data feed to establish accurate real-time benchmarks for bid-ask spreads across equities, options, and crypto.",
                },
                {
                    label: "Cost Detection Model",
                    detail:
                        "Trained an ML model to classify executed orders by hidden cost type — spread markup, PFOF, routing latency premium — producing per-trade cost breakdowns.",
                },
                {
                    label: "Real-Time Analytics Dashboard",
                    detail:
                        "Built an interactive dashboard with per-trade cost attribution, monthly savings summaries, and broker comparison reports.",
                },
                {
                    label: "Broker Comparison Engine",
                    detail:
                        "Implemented anonymous benchmarking to rank brokers by true execution quality, allowing users to make data-driven switching decisions.",
                },
            ],
        },
        impact: {
            title: "More Money Staying in Traders' Pockets",
            description:
                "Since deployment, Hoodwinked users have recovered meaningful portions of their trading losses attributable to opaque broker costs.",
            metrics: [
                { value: "31%", label: "Avg. Fee Reduction Per User" },
                { value: "<50ms", label: "Fee Detection Latency" },
                { value: "10K+", label: "Traders Onboarded (Beta)" },
                { value: "4.9★", label: "App Store Rating" },
            ],
        },
        techStack: ["Python", "FastAPI", "React", "TensorFlow", "Kafka", "Snowflake", "GCP"],
        timeline: "4 months",
        teamSize: "3 engineers",
    },
    {
        slug: "flite",
        company: "FLITE",
        type: "Event Tech",
        tagline: "Turning Fragmented Event Tools into a Unified Revenue Engine",
        problem: "Fragmented event management tools hurting host revenue.",
        solution: "Hassle-Free Events Ecosystem with instant payouts.",
        result: "38% more revenue through streamlined ops.",
        overview:
            "FLITE is a next-generation event management platform built for independent hosts, community organizers, and boutique venues. FlexLab designed and built the entire technology stack from scratch, creating a unified ecosystem that replaced five separate tools hosts were juggling.",
        challenge: {
            title: "Five Tools. Zero Cohesion. Lost Revenue.",
            description:
                "Event hosts were managing ticketing, comms, vendor payments, check-in, and analytics with five different disconnected SaaS tools. The friction cost them time, money, and guests.",
            painPoints: [
                "Payment delays of 7–14 days were killing cash flow for independent organizers",
                "No unified guest communication layer — hosts were using email, WhatsApp, and SMS separately",
                "Check-in was still manual spreadsheets for most events under 500 attendees",
                "No post-event analytics meant hosts were flying blind on what worked",
            ],
        },
        approach: {
            title: "One Platform. Every Touchpoint.",
            description:
                "FlexLab built FLITE's complete technology stack in under 6 months — from API design and database architecture to mobile app and real-time payment infrastructure.",
            steps: [
                {
                    label: "Instant Payout Infrastructure",
                    detail:
                        "Integrated Stripe Connect with custom payout logic to enable same-day fund release for verified hosts — eliminating the 7–14 day wait entirely.",
                },
                {
                    label: "Unified Guest Comms",
                    detail:
                        "Built a multi-channel communication system (push, email, SMS) with automated pre-event reminders, post-event surveys, and last-minute updates.",
                },
                {
                    label: "Smart Check-In App",
                    detail:
                        "Developed a native iOS/Android check-in app with QR scanning, offline support, and real-time attendee analytics — processing 1,000 check-ins per minute.",
                },
                {
                    label: "Host Analytics Dashboard",
                    detail:
                        "Designed a post-event analytics suite with revenue attribution, audience demographics, and ticket sales forecasting for future events.",
                },
            ],
        },
        impact: {
            title: "38% Revenue Lift. Same Team. Same Events.",
            description:
                "FLITE hosts didn't change what they do — they just stopped losing money to operational friction. The numbers speak for themselves.",
            metrics: [
                { value: "38%", label: "Avg. Revenue Increase Per Event" },
                { value: "Same-Day", label: "Payout Speed" },
                { value: "1,000/min", label: "Check-In Throughput" },
                { value: "0 → 500+", label: "Active Hosts Onboarded" },
            ],
        },
        techStack: ["React Native", "Next.js", "Stripe Connect", "Supabase", "Twilio", "Vercel"],
        timeline: "5 months",
        teamSize: "5 engineers",
    },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
    return caseStudies.find((cs) => cs.slug === slug);
}
