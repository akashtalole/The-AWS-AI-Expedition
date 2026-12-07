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
├── assets/
│   ├── styles.css
│   └── app.js
├── .github/workflows/pages.yml
└── .nojekyll
```

## References

- [MCP Security Summit Workshop (Sherpa)](https://azure-samples.github.io/sherpa/) — inspiration for the expedition-style workshop structure
- [OWASP Top 10 for Agentic Applications 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) — security risk taxonomy
- [Amazon Bedrock AgentCore](https://aws.amazon.com/bedrock/agentcore/) — agent platform reference
- [AWS generative AI service decision guide](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/genai-guide.html) — AWS service overview
- [Amazon CloudWatch generative AI observability](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html) — observability reference

This is an independent community project. It is not an official AWS workshop. AWS service names and trademarks belong to Amazon Web Services, Inc. OWASP content is referenced and summarized; the workshop mappings are original interpretations.

## License

See [LICENSE](LICENSE).
