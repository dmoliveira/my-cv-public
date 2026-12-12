# CV evidence and source ledger

Last reviewed: 2026-12-12

This ledger separates public context from career claims supplied by Diego. Public company pages support marketplace context; they do not independently verify Diego's employment or delivery metrics.

## Production AI scope

The concise CV highlights team size, time to production, the JobsDB interaction result and the reach of SEEK recommendations. These are self-reported career claims that remain qualified in the experience sections.

| Domain | Headline | Qualifier | Status |
|---|---|---|---|
| Leadership | Up to 18 people | Total data scientists and ML engineers across three teams | Confirmed by Diego on 2026-08-05 |
| LLM search | One month | Initial natural-language property search deployment on AWS; later fine-tuning and SageMaker experiments are separate | Deployment confirmed on 2026-08-05; additional context from Diego’s working notes |
| Personalised job search | 14% lift | Overall user interaction in one JobsDB Hong Kong A/B test of personalised job search | Diego’s working notes and clarification on 2026-12-12 |
| Experimentation | Estimated 150–200 A/B tests | Across search, ranking and recommendations over seven years at SEEK (2017–2024) | Updated estimate from Diego on 2026-12-12 |
| Agentic AI | First real-time conversational AI for realestate.com.au | Production agent framework and runtime with tool access, guardrails and request/response contracts; memory design, evaluation and vendor comparison | Confirmed by Diego on 2026-08-05 |
| Recommenders | 9 markets | Seven Asian markets (MY, SG, PH, TH, ID, HK and VN), Australia and New Zealand during Diego’s time at SEEK; gains remain separately qualified | Confirmed by Diego on 2026-08-04 |

Diego confirmed the following self-reported contribution wording on 2026-08-05: Designed and implemented the end-to-end GenAI property-search solution, including evaluation and structured outputs; led its cloud-scale deployment in one month, helping change a search approach established over 25+ years. Designed and implemented the AI agent framework and production agentic runtime for realestate.com.au’s first production, real-time conversational AI—including tool access, guardrails and request/response contracts—and led the design, evaluation and vendor comparison for memory. Led the definition and rollout of AI governance controls across rate limiting, evaluation, monitoring and guardrails; partnered with Security to ensure the penetration test was completed and the solution passed its security checks.

Diego clarified on 2026-12-12 that his REA Group work included strategy for personalised AI agents, connections to property data and tool integrations. The CV illustrates that work through the homeowner assistant, memory provider assessment, and decisions about quality, safety, latency and cost.

## Agent evaluation and inference

Diego described **Ethos Eval** on 2026-12-12 as an extensible framework he created to evaluate AI agents across scenarios, including model ablations, memory and orchestration. He clarified that teams used scenario evaluations to assess behaviour and safety, decide what to change and verify fixes faster. He estimates this cut weeks from development. No A/B test was run for Ethos Eval. The controlled online experiments at SEEK were separate.

Diego also reported experience with personalised agents, cloud GPUs, fine-tuning, inference and cost optimisation. His project notes describe offline quality and safety evaluation, monitoring for hallucinations and user satisfaction, time to first token, throughput, streaming and fine-tuning trials. The 1–2 second figure refers to production response targets, not time to first token. GPU inference is a skill, without a claim about hardware at a specific employer.

## Published metric definitions

| Claim | Published wording | Qualification |
|---|---|---|
| JobsDB personalised job search | 14% lift in overall user interaction | Controlled online experiment in Hong Kong; the chart indexes the original search to 100 and personalised search to 114, not raw counts or percentage points |
| Multi-market recommendations | 5–10× gains in a primary recommendation metric; 12× peak in one market | Separate market-specific controlled experiments. The chart shows multiples of baseline (1×), not a result for every market or a confidence interval |
| Catho recommendations | More than 115% uplift in a primary user engagement metric | Real-time candidate and hirer experience; self-reported |
| Experimentation scale | Estimated 150–200 A/B tests | Total over Diego’s time at SEEK, not the sample size or number of trials for the JobsDB result |

## Public technical work

- [AI Observatory](https://github.com/dmoliveira/coding-agent-observability) and its [dashboard documentation](https://github.com/dmoliveira/coding-agent-observability/blob/main/docs/agent-observability.md): self-hosted Langfuse, OpenTelemetry, traces, latency percentiles, token counts and reported costs.
- [LLM Server](https://github.com/dmoliveira/llm-server): local MLX-LM serving on Apple Silicon. The [catalogue](https://github.com/dmoliveira/llm-server/blob/main/src/llm_server/catalog.py) lists 4-bit models. The [capacity estimator](https://github.com/dmoliveira/llm-server/blob/main/src/llm_server/capacity.py) and [multi-service planner](https://github.com/dmoliveira/llm-server/blob/main/src/llm_server/admission.py) account for weights and KV caches.
- [ailoop](https://github.com/dmoliveira/ailoop): [released Python CLI](https://github.com/dmoliveira/ailoop/releases/tag/v0.2.8) with durable task state, pause/resume controls and replayable history for coding agents.
- [FS-NER](https://github.com/dmoliveira/FSNER): Java implementation of the named entity recognition research published in the WWW ’13 Companion.
- [Travel date planner](https://github.com/dmoliveira/adk-travel-agent): independent Google ADK demo with optional MCP tools.
- [Retrieval-augmented QA lab](https://github.com/dmoliveira/ai-ml-core-notes/blob/main/docs/practice/lab-02-rag.md): RAG evaluation methodology, including retrieval and answer quality. The CV lists this as a skill.

### Selected merged pull requests

Checked the author (`dmoliveira`), merge status and files changed on 2026-12-12.

| Project | Change |
|---|---|
| [vLLM #11034](https://github.com/vllm-project/vllm/pull/11034) | README announcement linking to the PyTorch ecosystem news |
| [XGBoost #669](https://github.com/dmlc/xgboost/pull/669) | Corrected the link to a Julia prediction example in the demo README |
| [DAIR.AI ML Papers Explained #3](https://github.com/dair-ai/ML-Papers-Explained/pull/3) | Added a link to an existing BERT tutorial in the index |
| [ColorBrewer.jl #7](https://github.com/JuliaGraphics/ColorBrewer.jl/pull/7) | Changed the palette function’s Julia argument type from `String` to `AbstractString` |

## Related public coverage

[Mediaweek coverage of realestate.com.au’s OpenAI-powered realAssist](https://www.mediaweek.com.au/rea-group-unveils-openai-powered-realassist/) and [REA’s AI Search guide](https://help.realestate.com.au/hc/en-us/articles/55860282166937-How-AI-Search-works-on-realestate-com-au) provide product context. The questions in the project cards illustrate how the products work. They are not quotes from customer logs.

## Company context

| Entity | Approved public context | Primary source |
|---|---|---|
| REA Group | Global digital property business | [REA Group — About us](https://www.rea-group.com/about-us/about-rea-group/) |
| realestate.com.au | Australia's leading residential property website by average audience, Jul 2024–Jun 2025 | [REA Group FY25 report, p. 24](https://onlinereports.irmau.com/2025/REA/24/) |
| SEEK | Online employment marketplace across Australia, New Zealand and six Asian markets | [About SEEK](https://au.seek.com/about) and [SEEK FY25 annual report](https://au.seek.com/content/media/SEEK-Annual-Report-2025.pdf) |
| Catho | Brazilian technology and online recruitment platform | [Catho — institutional](https://www.catho.com.br/ajuda/candidatos/sobre-a-catho/institucional/498/) |
| RBS Group | Brazilian media and communications group | [Grupo RBS — history](https://www.gruporbs.com.br/nossa-historia) |
| Appus | HR analytics company | [Appus](https://www.appus.com/); [official logo asset](https://www.appus.com/wp-content/uploads/2021/06/appus_orange_black.png) |
| Vale | Global mining company | [Vale](https://vale.com/) |
| Visagio | Management consulting and technology company | [Visagio](https://visagio.com/en) |
| TOTVS | Brazilian enterprise technology company | [TOTVS](https://en.totvs.com/) |

Zunnit Technologies remains unlinked because no trustworthy current official website was found; the former domain now hosts unrelated content.

The CV does not present SEEK or Catho as a neutral “#1” portal because no current comparative methodology was found. REA Group is a company, not a portal; the qualified audience claim belongs specifically to realestate.com.au.

## Detailed leadership CV policy

The detailed human CV at `cv/human/detailed/` adds challenge, action and delivery context to claims already published in the primary human and ATS CVs. It is intentionally `noindex` with the primary human CV as its canonical URL, so the detailed print view does not compete with the main profile in search results.

Non-quantitative delivery context supplied by Diego is included as self-reported experience: matrix-factorization training, sliding-window datasets, offline evaluation and API contracts for REA recommendations; Vertex AI pipeline work for consumer models; and event-driven delivery for SEEK email recommendations. For JobsDB search, the confirmed wording is: Designed and implemented the end-to-end JobsDB AI search replacement—from source-data ingestion and enrichment through synonym expansion, AI-enriched lists, retrieval and behaviour-aware reranking—delivering a 14% lift in overall user interaction in a controlled Hong Kong experiment. These details support the challenge-action structure without adding unapproved results.

New figures supplied in private working notes are not published until Diego confirms both factual accuracy and permission to disclose them. The following candidates remain pending review:

| Candidate claim | Confirmation required | Public status |
|---|---|---|
| Approximately 25% increase in homepage recommendation clicks | Metric definition, experiment duration, release year and disclosure permission | Pending; omitted |
| 10% prediction precision improvement and 50% fewer unclassified users | Absolute vs relative change, evaluation population and disclosure permission | Pending; omitted |
| Natural-language search released to 5% of traffic | Traffic definition, release timing and disclosure permission | Pending; omitted |
| More than 20 million recommendation emails per day | Typical vs peak volume, covered markets and disclosure permission | Pending; omitted |
| 20–50% increase in visits on peak days | Metric definition, markets, attribution and disclosure permission | Pending; omitted |

The working experience notes are a private input and are not a tracked or published site artifact.

## Early-career narrative source

The early-career progression is based on Diego’s supplied LinkedIn experience capture at `assets/images/2025-12-LinkedIn-Experiences.png`:

- RBS Group / Appus (2013–2015): recommender systems, NLP, forecasting and classification using Python, Scala, Java, AWS, Redis and MongoDB.
- Zunnit Technologies (2013): information retrieval and content recommendation for commerce and news using Java and Python.
- Vale / Visagio (2012–2013): real-time Java/GWT operational software supporting iron-ore supply management.
- TOTVS (2009–2010): global HR software development in C#/.NET.
- Computational Intelligence Lab (2006–2009): artificial neural networks for forecasting, supported by the publication records below.

These descriptions connect the career journey without adding unverified business outcomes.


## Publications

| Year | Canonical title | Canonical record |
|---|---|---|
| 2022 | Imbalanced Data Sparsity as a Source of Unfair Bias in Collaborative Filtering | <https://doi.org/10.1145/3523227.3547404> |
| 2021 | Offline Evaluation Standards for Recommender Systems | <https://doi.org/10.1145/3460231.3474608> |
| 2013 | FS-NER: a lightweight filter-stream approach to named entity recognition on twitter data | <https://doi.org/10.1145/2487788.2488003> |
| 2010 | Applying neural networks to determine the socio-environmental factors responsible for potable water consumption | <https://doi.org/10.1109/ICSMC.2010.5641731> |
| 2009 | The usage of Artificial Neural Networks in the classification and forecast of potable water consumption | <https://doi.org/10.1109/IJCNN.2009.5178914> |

The explanations of recommender fairness and the offline reliability score are based on the [RecSys 2022 abstract](https://dl.acm.org/doi/10.1145/3523227.3547404) and [RecSys 2021 text](https://dl.acm.org/doi/fullHtml/10.1145/3460231.3474608). The human-readable CV highlights three publications on screen and two in the concise PDF; the ATS version retains all five.

## Education

- [Universidade Federal de Minas Gerais (UFMG)](https://www.ufmg.br/)
- [Pontifícia Universidade Católica de Minas Gerais (PUC Minas)](https://www.pucminas.br/)

## Awards

Award text remains unlinked. No public organizer result was found that names Diego for the listed REA, Databricks, SEEK or PUC Minas awards. An organizer homepage or event description would provide context, not proof of the result.

## Visual-policy decision

The CV uses semantic HTML, CSS, official tracked REA/SEEK/Catho/Appus marks and neutral lettermark fallbacks for brands without reliable assets. Decorative marks are hidden in print so company names and dates remain selectable and ATS-safe. Generated corporate logos are intentionally excluded because they could misrepresent real brands. The career history has dates but no comparable time-series measure, so a trend chart would imply unsupported precision.
