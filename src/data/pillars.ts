export interface PillarData {
    id: number;
    title: string;
    icon: string;
    desc: string; // Used for short list in summary card
    overview: string;
    mechanisms: string[];
    implementationSteps: string[];
}

export const pillars: PillarData[] = [
    {
        id: 1,
        title: "Data Controls",
        icon: "/icons/icon-data.png",
        desc: "Lineage, anonymization, validation, access restrictions",
        overview: "Comprehensive governance of data throughout its lifecycle, ensuring quality, privacy, and regulatory compliance. Proper data controls prevent garbage-in-garbage-out scenarios and ensure downstream models are built on a solid foundation.",
        mechanisms: [
            "Data lineage tracking and documentation",
            "Automated data anonymization and pseudonymization",
            "Real-time data quality validation",
            "Role-based access controls and audit logging",
            "Data retention and deletion policies"
        ],
        implementationSteps: [
            "Deploy data governance platforms with ML integration",
            "Implement automated data quality checks at ingestion",
            "Establish clear data classification schemas",
            "Create data access approval workflows",
            "Conduct regular data privacy impact assessments"
        ]
    },
    {
        id: 2,
        title: "Model Controls",
        icon: "/icons/icon-model.png",
        desc: "Bias testing, explainability checks, adversarial resilience",
        overview: "Rigorous verification of model behavior to strictly limit hallucinations, ensure robustness against attacks, and maintain performance over time. These controls provide the 'safety certificate' for AI deployments.",
        mechanisms: [
            "Adversarial robustness testing",
            "Explainability (XAI) metrics generation",
            "Performance drift monitoring",
            "Version control for model weights and code",
            "Bias and fairness evaluation"
        ],
        implementationSteps: [
            "Integrate model registry for version tracking",
            "Set up automated testing pipelines for new model versions",
            "Define explainability thresholds for critical decisions",
            "Implement continuous performance monitoring dashboards",
            "Establish model retirement protocols"
        ]
    },
    {
        id: 3,
        title: "Process Controls",
        icon: "/icons/icon-process.png",
        desc: "Approval workflows, audit trails, exception management",
        overview: "Standardization of the AI development and deployment lifecycle. Process controls ensure that no step is skipped, appropriate sign-offs are obtained, and the 'human element' is governed by clear protocols.",
        mechanisms: [
            "Approval workflows for deployment",
            "Standardized model documentation (Model Cards)",
            "Role-Based Access Control (RBAC) for infrastructure",
            "Exception management and reporting",
            "Change management procedures"
        ],
        implementationSteps: [
            "Define the end-to-end AI lifecycle standard operating procedure",
            "Implement a centralized AI governance platform",
            "Train teams on documentation standards",
            "Automate sign-off gates in CI/CD pipelines",
            "Establish an AI Ethics Board for high-risk use case review"
        ]
    },
    {
        id: 4,
        title: "Operational Controls",
        icon: "/icons/icon-ops.png",
        desc: "Continuous monitoring, human-in-the-loop oversight",
        overview: "Mechanisms to keep humans in the loop and systems stable during production. This pillar focuses on the live operation of AI, ensuring it acts within boundaries and that humans can intervene when necessary.",
        mechanisms: [
            "Continuous system health monitoring",
            "Human-in-the-loop intervention gates",
            "Incident response plans for AI failures",
            "Fallback and circuit breaker mechanisms",
            "Feedback loops for model retraining"
        ],
        implementationSteps: [
            "Set up alerting for system anomalies",
            "Design user interfaces for effective human oversight",
            "Run tabletop exercises for AI incident response",
            "Implement 'kill switches' for high-velocity automated systems",
            "Create feedback channels for end-users"
        ]
    },
    {
        id: 5,
        title: "Compliance Controls",
        icon: "/icons/icon-compliance.png",
        desc: "Alignment with regulatory standards (GDPR, ISO, NIST AI RMF)",
        overview: "Automated mapping of technical actions to regulatory requirements. This ensures that the organization can prove its compliance with laws like the EU AI Act, GDPR, and emerging standards seamlessly.",
        mechanisms: [
            "Regulatory mapping (GDPR, EU AI Act, NIST)",
            "Automated compliance report generation",
            "Certification readiness assessments",
            "Third-party risk management",
            "Audit trail preservation"
        ],
        implementationSteps: [
            "Map internal controls to specific regulatory clauses",
            "Automate evidence collection for audits",
            "Conduct regular mock audits",
            "Review third-party AI vendor compliance",
            "Stay updated with legal counsel on changing AI regulations"
        ]
    }
];
