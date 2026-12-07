# The AWS AI Expedition

A responsive GitHub Pages workshop site for learning how to build and secure agentic AI systems on AWS.

The expedition follows a practical **build → break → defend → prove** method across six checkpoints:

1. Base Camp — build the first agent loop
2. Identity Ridge — scope credentials and approvals
3. Tool Pass — constrain tool execution
4. Memory Glacier — protect persistent context
5. Agent Ridge — secure multi-agent communication
6. Production Summit — observe, evaluate, and red-team the full system

The security map follows the [OWASP Top 10 for Agentic Applications 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/).

## Companion security guide

The site includes an original [AWS Agentic AI Security Guide](guide/) alongside the workshop. It provides:

- role-based paths for architects, builders, reviewers, and operators
- a seven-boundary AWS reference architecture
- an interactive six-control minimum safe baseline
- preventive, detective, and responsive control mappings
- ASI01–ASI10 attack, control, and evidence mappings
- adoption lifecycle and release-evidence guidance

The guide is informed by AWS security guidance and the information architecture of Microsoft's MCP Azure Security Guide. Its AWS mappings and implementation summaries are original community interpretations.

## Preview locally

No package installation or build step is required.

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the repository root whenever `main` is updated.

In the GitHub repository:

1. Open **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Push to `main`, or run the **Deploy GitHub Pages** workflow manually.

The expected site URL is:

`https://akashtalole.github.io/The-AWS-AI-Expedition/`

## Project structure

```text
.
├── index.html
├── guide/
│   ├── index.html
│   ├── guide.css
│   └── guide.js
├── assets/
│   ├── styles.css
│   └── app.js
├── .github/workflows/pages.yml
└── .nojekyll
```

## References

- [MCP Security Summit Workshop (Sherpa)](https://azure-samples.github.io/sherpa/) — inspiration for the expedition-style workshop structure
- [MCP Azure Security Guide](https://microsoft.github.io/mcp-azure-security-guide/) — inspiration for the companion-guide information architecture
- [OWASP Top 10 for Agentic Applications 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) — security risk taxonomy
- [Security for agentic AI on AWS](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-security/introduction.html) — AWS security recommendations
- [AWS AI Security Reference Architecture](https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/introduction.html) — architecture reference
- [AWS Well-Architected Agentic AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec02-bp01.html) — tool authorization guidance
- [Amazon Bedrock AgentCore](https://aws.amazon.com/bedrock/agentcore/) — agent platform reference
- [AWS generative AI service decision guide](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/genai-guide.html) — AWS service overview
- [Amazon CloudWatch generative AI observability](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html) — observability reference

This is an independent community project. It is not an official AWS workshop. AWS service names and trademarks belong to Amazon Web Services, Inc. OWASP content is referenced and summarized; the workshop mappings are original interpretations.

Content was rephrased for compliance with licensing restrictions.

## License

See [LICENSE](LICENSE).
