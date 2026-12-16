# CV evidence and source ledger

Last reviewed: 2026-12-16

This ledger separates public context from career claims supplied by Diego. Public company pages support marketplace context; they do not independently verify Diego's employment or delivery metrics.

## Production AI scope

The concise CV highlights team size, time to production and separate A/B test results for JobsDB search and SEEK recommendations. These are self-reported career claims that remain qualified in the experience sections.

| Domain | Headline | Qualifier | Status |
|---|---|---|---|
| Leadership | Up to 18 people | Total data scientists and ML engineers across three teams | Confirmed by Diego on 2026-08-05 |
| Natural Language Search | One month | First deployment on AWS of REA’s first natural language property search in 25+ years; subsequent fine-tuning trials are separate | Deployment confirmed on 2026-08-05; REA milestone supplied by Diego on 2026-12-13 |
| Personalised AI Search | 14% lift | Overall user interaction in one A/B test of JobsDB Hong Kong’s first Personalised AI Search. The first applies to JobsDB in that market. | Diego’s notes and clarifications on 2026-12-12 and 2026-12-13 |
| Experimentation | Estimated 150–200 A/B tests | Across search, ranking and recommendations over seven years at SEEK (2017–2024) | Updated estimate from Diego on 2026-12-12 |
| AI agents | First real-time conversational AI for realestate.com.au | Production agent framework and runtime with tool access, guardrails and request/response contracts; memory design, evaluation and vendor comparison | Confirmed by Diego on 2026-08-05 |
| AI Assistant release | Available to millions of consumers | Rollout audience, not a count of active users or conversations. “Record time” describes the team’s launch, not the one-month search deployment. | Diego’s description on 2026-12-13; REA confirms platform availability below |
| Real-time Computer Vision | 45+ property features | Multimodal transformer using photos and listing descriptions; examples include solar panels, pools, fireplaces and floorboards | Diego’s working notes and Vision LLM terminology supplied on 2026-12-13 |
| SEEK leadership | AI Lead for Recommendations | Functional responsibility as AI / Data Scientist Manager. Teams in Australia, Asia and South America are distinct from the nine recommendation markets. | Scope supplied by Diego on 2026-12-13 |
| Recommenders | 9 markets | Seven Asian markets (MY, SG, PH, TH, ID, HK and VN), Australia and New Zealand during Diego’s time at SEEK; gains remain separately qualified | Confirmed by Diego on 2026-08-04 |
| SEEK job recommendations | ≈12× as many user interactions as the control | Peak result in an A/B test in one Asian market | Diego clarified the metric, region and experiment on 2026-12-16 |

Diego confirmed the following self-reported contribution wording on 2026-08-05: Designed and implemented the end-to-end GenAI property-search solution, including evaluation and structured outputs; led its cloud-scale deployment in one month, helping change a search approach established over 25+ years. Designed and implemented the AI agent framework and production agentic runtime for realestate.com.au’s first production, real-time conversational AI—including tool access, guardrails and request/response contracts—and led the design, evaluation and vendor comparison for memory. Led the definition and rollout of AI governance controls across rate limiting, evaluation, monitoring and guardrails; partnered with Security to ensure the penetration test was completed and the solution passed its security checks.

Diego clarified on 2026-12-12 that his REA Group work included strategy for personalised AI agents, connections to property data and tool integrations. The CV illustrates that work through the homeowner assistant, memory provider assessment, and decisions about quality, safety, latency and cost.

The [LinkedIn experience capture](../assets/images/2025-12-LinkedIn-Experiences.png) records Senior Tech Lead, Machine Learning (April 2024 – July 2025), followed by Senior Engineering Manager / Principal AI (July 2025 onwards). All three CVs date the two REA roles individually.

## Agent evaluation and inference

Diego described **Ethos Eval** on 2026-12-12 as an extensible framework he created to evaluate AI agents across scenarios, including model ablations, memory and orchestration. He clarified that teams used scenario evaluations to assess behaviour and safety, decide what to change and verify fixes faster. He estimates this cut weeks from development. No A/B test was run for Ethos Eval. The controlled online experiments at SEEK were separate.

The interactive property-search example illustrates how to evaluate a follow-up request. It shows expected filters for three alternative follow-ups to the same starting request. The dialogue is illustrative; the example does not run a model, display a customer interaction or report an evaluation result.

Diego also reported experience with personalised agents, cloud GPUs, fine-tuning, inference and cost optimisation. His project notes describe offline quality and safety evaluation, monitoring for hallucinations and user satisfaction, time to first token, throughput, streaming and fine-tuning trials. The 1–2 second figure refers to production response targets, not time to first token. GPU inference is a skill, without a claim about hardware at a specific employer.

## Published metric definitions

| Claim | Published wording | Qualification |
|---|---|---|
| JobsDB Personalised AI Search | 14% lift in overall user interaction | Controlled online experiment in Hong Kong; the chart indexes the original search to 100 and personalised search to 114, not raw counts or percentage points |
| SEEK job recommendations | User interactions reached 5–10× the control in market-specific A/B tests and peaked at ≈12× in one Asian market | Each test uses its own control (1×). The peak is approximately 1,200% of control, equivalent to a 1,100% increase. The range represents separate tests, not a confidence interval or a result across all nine markets. |
| Catho recommendations | More than 115% uplift in a primary user engagement metric | Real-time candidate and hirer experience; self-reported |
| Experimentation scale | Estimated 150–200 A/B tests | Total over Diego’s time at SEEK, not the sample size or number of trials for the JobsDB result |
| SEEK Asia ranking | Over 100,000 features in 250 ms | Diego’s [2018 JuliaCon programme summary](https://juliacon.org/2018/talks.html#:~:text=Diego%20Marinho%20de%20Oliveira) describes feature processing for one example. The separate 500 ms figure refers to a service load-test target. Neither is a reported production percentile. |

## Public technical work

- [AI Agent Observability](https://github.com/dmoliveira/coding-agent-observability) and its [dashboard documentation](https://github.com/dmoliveira/coding-agent-observability/blob/main/docs/agent-observability.md): self-hosted Langfuse, OpenTelemetry, traces, latency percentiles, token counts and reported costs.
- [Local LLM Inference on Apple Silicon](https://github.com/dmoliveira/llm-server): MLX-LM serving. The [catalogue](https://github.com/dmoliveira/llm-server/blob/main/src/llm_server/catalog.py) lists 4-bit models. The [capacity estimator](https://github.com/dmoliveira/llm-server/blob/main/src/llm_server/capacity.py) and [multi-service planner](https://github.com/dmoliveira/llm-server/blob/main/src/llm_server/admission.py) account for weights and KV caches.
- [PyTorch Neural Recommender](https://github.com/dmoliveira/learn-python-quick/blob/main/src/learn_python_quick/deep_learning.py#L86) and [CPU example](https://github.com/dmoliveira/learn-python-quick/blob/main/chapters/10_recommenders/neural_example.py): Diego trained user and item embeddings from scratch with Adam and ranked unseen items by dot product. This is model training in PyTorch. The public code and PRs reviewed do not establish a fine-tuning contribution to PyTorch itself.
- [Learning to Rank in Julia](https://github.com/dmoliveira/MLRanking.jl): Diego’s [training](https://github.com/dmoliveira/MLRanking.jl/blob/master/src/Training.jl) and [prediction](https://github.com/dmoliveira/MLRanking.jl/blob/master/src/Predict.jl) interfaces call RankLib for LambdaMART and RankNet. The ranking algorithms belong to RankLib.
- [ailoop](https://github.com/dmoliveira/ailoop): [released Python CLI](https://github.com/dmoliveira/ailoop/releases/tag/v0.2.8) with durable task state, pause/resume controls and replayable history for coding agents.
- [FS-NER](https://github.com/dmoliveira/FSNER): Java implementation of the named entity recognition research published in the WWW ’13 Companion.
- [Travel date planner](https://github.com/dmoliveira/adk-travel-agent): independent Google ADK demo with optional MCP tools.
- [Retrieval-augmented QA lab](https://github.com/dmoliveira/ai-ml-core-notes/blob/main/docs/practice/lab-02-rag.md): RAG evaluation methodology, including retrieval and answer quality. The CV lists this as a skill.

### Independent ML projects and teaching

Checked against the published project records on 2026-12-16. These are independent engineering experiments and teaching materials. The performance figures come from the projects’ published runs.

- **[TabRivet](https://github.com/dmoliveira/tabrivet-rust-tabular-deep-learning/tree/64feadf5e129a18b66a3697db26360add109e114)** is a Rust deep learning engine for tabular classification, regression, ranking and embedding search. The [CPU inference report](https://github.com/dmoliveira/tabrivet-rust-tabular-deep-learning/blob/64feadf5e129a18b66a3697db26360add109e114/benchmarks/results/native-response-2026-12-13-summary.csv) pairs TabRivet and XGBoost for three tasks (binary and multiclass classification, regression) at batch sizes 1, 32 and 512. TabRivet had higher `rows_per_second` in eight of those nine combinations and lower `peak_rss_bytes` in all nine. XGBoost led on throughput for binary classification at batch 512. The [protocol](https://github.com/dmoliveira/tabrivet-rust-tabular-deep-learning/blob/64feadf5e129a18b66a3697db26360add109e114/docs/latency.md#what-was-measured) takes the median of nine warm runs per setting on one Apple M5 Pro thread, cycling through validation rows. It excludes startup, CSV parsing and networking.
- **TabRivet training scale.** In [native Rust training runs](https://github.com/dmoliveira/tabrivet-rust-tabular-deep-learning/blob/64feadf5e129a18b66a3697db26360add109e114/benchmarks/results/native-replay.csv) with four threads, 1M, 10M and 100M generated rows took 19.45, 20.03 and 20.34 MiB peak RSS respectively. The [earlier LibTorch build](https://github.com/dmoliveira/tabrivet-rust-tabular-deep-learning/blob/64feadf5e129a18b66a3697db26360add109e114/docs/scale.md#earlier-libtorch-results) completed one epoch on one billion synthetic rows with eight numeric features in 733.30 seconds on one Apple M5 Pro thread. These are individual training runs, separate from the inference comparisons.
- **[Scikit-learn in Rust](https://github.com/dmoliveira/scikit-learn-in-rust/tree/7ffdda93f88cf813fa798b32737c0a206add9638)** is an independent experimental ML library that Diego maintains with [community contributors](https://github.com/dmoliveira/scikit-learn-in-rust/graphs/contributors). Streaming training and preprocessing support data larger than memory. Billion-row workflows are a project goal supplied by Diego, not a measured row count for this library.
- **Rust vs Python benchmarks.** The [raw report](https://github.com/dmoliveira/scikit-learn-in-rust/blob/7ffdda93f88cf813fa798b32737c0a206add9638/docs/benchmarks/report.json) compares native Rust with Python scikit-learn 1.10.0. Rust had lower peak process memory in both phases for all seven workloads, faster fitting in five (`fit_ratio > 1`) and faster prediction, scoring or transformation in six (`inference_ratio > 1`). The [method](https://github.com/dmoliveira/scikit-learn-in-rust/blob/7ffdda93f88cf813fa798b32737c0a206add9638/BENCHMARKS.md#seven-default-experiments) uses six synthetic tasks and one real dataset, a one-thread budget and median timings over seven warm calls. Peak process memory includes each runtime and its inputs.
- **[CircuitBench](https://github.com/dmoliveira/CircuitBench/tree/32a70d78b6da9dac1667cc27affae9214b90855e)** is a browser-based 3D electronics lab built with TypeScript, Three.js and AVR8js. Its [lesson index](https://dmoliveira.github.io/CircuitBench/notebook/) listed 29 lessons at review. The [teaching guide](https://github.com/dmoliveira/CircuitBench/blob/32a70d78b6da9dac1667cc27affae9214b90855e/docs/teaching.md#led-mysteries) describes running Uno firmware and diagnosing LED faults with a virtual meter. The count refers to authored lessons, not classes delivered or learners reached.

### Skills map and toolkit

The [skills map](https://dmoliveira.github.io/my-cv-public/cv/human/#capabilities) connects eight skill areas to 18 examples from industry, independent projects and research. A numbered pin corresponds to the same entry in the adjacent list. Each skill has three examples; some appear under two skills. For instance, Ethos Eval illustrates both engineering leadership and evaluation. The [project index](https://dmoliveira.github.io/my-cv-public/cv/human/#project-index) lists each example once. Positions and rotation are layout choices, not proficiency scores or similarity measures.

The [nine-market view](https://dmoliveira.github.io/my-cv-public/cv/human/#seek-markets) shows SEEK recommendation coverage during Diego’s tenure (2017–2024). Melbourne is his base. Auckland, Jakarta, Singapore, Kuala Lumpur, Bangkok, Ho Chi Minh City, Hong Kong and Manila represent the other markets. The arcs illustrate coverage, not offices, team locations, data flows or experiment results. The current company footprint can differ from this historical scope.

Terminology reviewed against public roles on 2026-12-13:

| Role reference | Corresponding work in the CV |
|---|---|
| OpenAI · [Applied Engineering Leadership sourcing](https://openai.com/careers/technical-sourcer-applied-engineering-leadership-san-francisco) | Team building, technical decisions and delivery: three REA teams, the agent runtime and the first AWS search deployment |
| Anthropic · [Staff Software Engineer, GTM AI Engineering](https://www.anthropic.com/careers/jobs/5390966008) | Agent orchestration, evaluation frameworks and observability: AI Assistant, Ethos Eval and the independent OpenTelemetry project |
| OpenAI · [Machine Learning Engineer, Implicit Signals](https://openai.com/careers/machine-learning-engineer-implicit-signals-san-francisco) | Inference efficiency: streaming, prompt caching, throughput and cost tracking at REA; 4-bit serving and KV cache sizing in the public MLX project |
| Airbnb · [Senior Staff ML Engineer, Relevance and Personalization](https://careers.airbnb.com/positions/7381973) | Feature engineering, real-time ranking and online experimentation: SEEK Asia recommendations and the JobsDB experiment |

These role descriptions inform vocabulary only. The project links and career claims above are the sources for Diego’s experience.

The [saved LinkedIn skills page](../assets/images/2025-12-Linkedin-Skills.png) includes statistical modelling, information retrieval, natural language processing, recommender systems, Python, R, Java, Scala, Julia, Spark and scikit-learn. The experience capture and career notes describe the use of Spark, Redis, Docker, AWS, Terraform, Buildkite, Solr and XGBoost at SEEK. Additional project sources checked on 2026-12-12:

| Project | Evidence for tools and methods |
|---|---|
| AI Observatory | [Evaluation code](https://github.com/dmoliveira/coding-agent-observability/blob/main/scripts/integrations/agent_evaluate.py) and [agreement summaries](https://github.com/dmoliveira/coding-agent-observability/blob/main/scripts/integrations/judgment_calibration.py) compare LM Studio model judgements against reference labels on synthetic cases. This is separate from Ethos Eval. |
| LLM Server | [API](https://github.com/dmoliveira/llm-server/blob/main/src/llm_server/api.py) uses FastAPI and Pydantic; [dependencies](https://github.com/dmoliveira/llm-server/blob/main/pyproject.toml) include MLX-LM. |
| Neighbourhood assistant | [Streamlit prototype](https://github.com/dmoliveira/neighbourhood_assistant_hack/blob/main/app.py) uses pandas, txtai and MiniLM embeddings to match preferences to neighbourhoods and listings. |
| Travel date planner | [Agent definition](https://github.com/dmoliveira/adk-travel-agent/blob/main/app/agent.py) combines Google ADK, date calculations, web search and optional MCP tools. |
| Coding tools | [ailoop state management](https://github.com/dmoliveira/ailoop/blob/main/src/ailoop/state.py) uses Python. The [image CLI](https://github.com/dmoliveira/codex-image-cli/blob/main/src/api.rs) uses Rust. |
| Machine learning | [PyTorch example](https://github.com/dmoliveira/pytorch-tome/blob/main/train_nn.py) includes training, evaluation and early stopping. |

The [skills in practice](https://dmoliveira.github.io/my-cv-public/cv/human/#toolkit) section adds six groups of examples to the searchable index. The Rust filter finds TabRivet under inference and Scikit-learn in Rust under evaluation. CircuitBench is searchable through the programming examples and appears under teaching. The concise print view uses the short skills summaries.

Additional evidence reviewed on 2026-12-13:

| Skill | Source and scope |
|---|---|
| Programming and data | [DYAML](https://github.com/dmoliveira/dyaml) is Diego’s Scala YAML reader. [FS-NER](https://github.com/dmoliveira/FSNER) is his Java research implementation. The [project library](https://github.com/dmoliveira/dmoliveira.github.io) uses TypeScript. The saved LinkedIn experience and skills pages also cover Apache Spark, Hadoop, MapReduce, SQL databases, C++, Linux and Git. |
| Decisions and prediction | Diego’s REA notes describe a training pipeline for decision-tree models for buyer and renter predictions, with Vertex AI deployment options explored. His separate [scikit-learn example](https://github.com/dmoliveira/learn-python-quick/blob/main/src/learn_python_quick/ml.py#L56) compares a decision tree with a random forest. |
| Neural networks and boosted trees | [TabRivet’s evaluation](https://dmoliveira.github.io/tabrivet-rust-tabular-deep-learning/evaluation.html#prediction-quality-on-held-out-rows) compares native Rust models with XGBoost on held-out data. The earlier LibTorch experiments are separate from the native CPU benchmark above. |
| ML libraries and CI | [Scikit-learn in Rust](https://github.com/dmoliveira/scikit-learn-in-rust) includes streaming ridge regression and NumPy bindings. Its [GitHub Actions workflow](https://github.com/dmoliveira/scikit-learn-in-rust/blob/main/.github/workflows/ci.yml) tests both Rust and Python. This is an independent library. |
| Cloud and DevOps | Diego’s SEEK notes describe Docker, Terraform, Buildkite, EC2, S3 and ECR. The separate [observability project](https://github.com/dmoliveira/coding-agent-observability) uses Docker Compose with Langfuse, PostgreSQL, ClickHouse and Redis. |
| Leadership | Diego’s [move from SEEK to REA](https://www.linkedin.com/posts/dmztheone_after-seven-rewarding-years-at-seek-where-activity-7190518766366003200-i6J0) and his launch post below describe team leadership and hands-on delivery. Posts discussing other authors’ tools are not evidence of implementation. |

### Selected merged pull requests

Checked the author (`dmoliveira`), merge status and files changed on 2026-12-12.

| Project | Change |
|---|---|
| [vLLM #11034](https://github.com/vllm-project/vllm/pull/11034) | README announcement linking to the PyTorch ecosystem news |
| [XGBoost #669](https://github.com/dmlc/xgboost/pull/669) | Corrected the link to a Julia prediction example in the demo README |
| [DAIR.AI ML Papers Explained #3](https://github.com/dair-ai/ML-Papers-Explained/pull/3) | Added a link to an existing BERT tutorial in the index |
| [ColorBrewer.jl #7](https://github.com/JuliaGraphics/ColorBrewer.jl/pull/7) | Changed the palette function’s Julia argument type from `String` to `AbstractString` |

## Related public coverage

[Diego’s December 2025 launch post](https://www.linkedin.com/posts/dmztheone_rea-group-unveils-openai-powered-realassist-activity-7401930489135075328-ECX4) describes his design and engineering leadership for the AI Assistant and his work on the original natural-language search solution. It credits the wider teams that delivered and scaled both products.

[Mediaweek’s launch coverage](https://www.mediaweek.com.au/rea-group-unveils-openai-powered-realassist/) describes the OpenAI-powered assistant and distinguishes the search pilot from its subsequent rollout. [REA’s August 2026 announcement](https://www.rea-group.com/about-us/news-and-insights/media-releases/ai-assistant-supporting-the-australian-property-journey-as-realestate-com-au-launches-nextgen-now-showcase/) reports full rollout of the member-exclusive AI Assistant on iOS, Android and web. The [AI Search guide](https://help.realestate.com.au/hc/en-us/articles/55860282166937-How-AI-Search-works-on-realestate-com-au) describes the search feature.

## Technical talks

- **GDG Melbourne, 29 October 2025.** [Organiser programme](https://gdg.community.dev/events/details/google-gdg-melbourne-presents-gdg-melbourne-oct-meetup/) and [21-minute recording](https://www.youtube.com/watch?v=1HZv7SJI48w) credit Diego Marinho, Senior Engineering Manager at REA Group, for “Fine-tuning LLMs for Query Understanding with Vertex AI”. The Vertex AI training approach, SageMaker model trials and initial AWS deployment are distinct claims.
- **Monash DeepNeuron, 28 February 2025.** The [Immersion Day recap](https://deepneuron.org/blogs/mdn-x-rea-immersion-day-bridging-industry-and-education) names Danni Garcia and Diego Marinho as joint session leads for postgraduate AI students.
- **JuliaCon 2018.** [Diego’s conference abstract](https://juliacon.org/2018/talks_workshops/90/index.html) describes the SEEK Asia homepage service, retrieval, learning to rank, Genie, XGBoost and AWS deployment. The CV cites the abstract, without asserting a recorded presentation.

Diego confirmed on 2026-12-13 that SEEK’s hybrid learning-to-rank approach combined jobseeker behaviour with multilingual job content. The walkthrough illustrates these inputs with job views and multilingual ads.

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
| Homepage recommendation clicks | Metric definition, experiment duration, release year and disclosure permission | Pending; omitted |
| Prediction precision and share of unclassified users | Absolute vs relative change, evaluation population and disclosure permission | Pending; omitted |
| Natural-language search pilot traffic share | Traffic definition, release timing and disclosure permission | Pending; omitted |
| Daily recommendation email volume | Typical vs peak volume, covered markets and disclosure permission | Pending; omitted |
| Peak-day visit growth | Metric definition, markets, attribution and disclosure permission | Pending; omitted |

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

The [RecSys 2022 session](https://recsys.acm.org/recsys22/session-4/) describes the risk of bias when activity levels differ across groups. The [RecSys 2021 text](https://dl.acm.org/doi/fullHtml/10.1145/3460231.3474608) defines a 0–1 Reliability Score for the offline evaluation process, not model accuracy. The [original FS-NER paper](https://archives.iw3c2.org/www2013/companion/p597.pdf) lists Diego first, describes five filters and seven entity types, and reports faster runtime with similar recognition performance (sections 5.4 and 6). The human-readable CV highlights three publications on screen and two in the concise PDF; the ATS version retains all five.

## Education

- [Universidade Federal de Minas Gerais (UFMG)](https://www.ufmg.br/)
- [Pontifícia Universidade Católica de Minas Gerais (PUC Minas)](https://www.pucminas.br/)

## Awards

The [LinkedIn awards capture](../assets/images/2025-12-Honors-Awards.png) describes a multimodal accessibility prototype with user testing at REA Hackdays and an LLM recommendation assistant using learning to rank at the Databricks Gen-AI Australia Cup. Awards are self-reported. No public organiser result was found that names Diego for the listed REA, Databricks, SEEK or PUC Minas awards.

## Visual-policy decision

The globe uses a self-hosted [Three.js r187](https://github.com/mrdoob/three.js/tree/r187) subset with its MIT licence included in `assets/vendor/three.min.js`. The browser draws the same project links and market overlays with WebGL and canvas. Only the market view uses geographic positions. The sky is AI-generated artwork; the geography comes from [public-domain Natural Earth data](https://www.naturalearthdata.com/about/terms-of-use/):

- `assets/diagrams/land.png`: a 2048×1024 raster of the [1:50m land polygons](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/). The lightweight canvas view samples this same mask.
- `assets/diagrams/relief.webp`: [1:50m Gray Earth](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-gray-earth/) shaded relief and bathymetry, with [1:10m populated places](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-populated-places/) in inverse alpha. The lights are illustrative, not satellite observations or usage data.

To reproduce the vendor bundle, use `three@0.187.0` and `esbuild@0.27.4` in a scratch directory. Bundle a single entry point that re-exports `AdditiveBlending, BufferGeometry, CanvasTexture, Color, Float32BufferAttribute, Mesh, PerspectiveCamera, Points, Scene, ShaderMaterial, SphereGeometry, SRGBColorSpace, Texture, Vector2, WebGLRenderer` from `three`, with `--bundle --format=iife --global-name=THREE --target=es2020 --minify --legal-comments=none` and the package’s full `LICENSE` as a comment banner. For offline `file:` use, include `markets.js` and inline the land PNG in `skills.js` and the relief WebP in `globe.js` as data URLs so both renderers can read the textures.

The charts animate the published comparisons as they enter the viewport. Animation timing does not encode elapsed time, traffic allocation or a series of measurements. The JobsDB bars meet at index 100 before revealing the 14-point difference; the recommendation chart marks the 5–10× range separately from the 12× peak. The branching A/B diagram belongs to SEEK’s experimentation work.

The [ranking demo](https://dmoliveira.github.io/my-cv-public/cv/human/#reranking) uses four fictional jobs and a weighted average of sample search scores and skill overlap. It illustrates the principle of reranking after retrieval. It does not reproduce the JobsDB scoring function or provide the data for the measured 14% lift.

The four walkthroughs use an illustrative reply, query and job titles. The Melbourne skyline, neighbourhood map, home and living room are AI-generated illustrations, not customer listings or product screenshots. The hand-positioned annotations show examples of feature classes, not model-generated bounding boxes. Node counts, ordering, animation speed and line lengths do not report production volumes, response timings or model outputs. The SEEK Asia homepage illustration refers to the JuliaCon example, separate from the JobsDB search experiment.

The CV uses semantic HTML, CSS, official tracked REA/SEEK/Catho/Appus marks and neutral lettermark fallbacks for brands without reliable assets. Decorative marks are hidden in print so company names and dates remain selectable and ATS-safe. Generated corporate logos are intentionally excluded because they could misrepresent real brands. The career history has dates but no comparable time-series measure, so a trend chart would imply unsupported precision.
