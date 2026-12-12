---
name: Diego Marinho de Oliveira
title: Senior Engineering Manager / Principal AI — Machine Learning & Applied Research
location: Melbourne, Victoria, Australia
email: dmarinho.ai@gmail.com
linkedin: https://www.linkedin.com/in/dmztheone
---

# Diego Marinho de Oliveira
**Senior Engineering Manager / Principal AI** · AI agents and applied ML research · [Search, recommendations and personalisation](https://dmoliveira.github.io/my-cv-public/cv/human/#search-results)

Melbourne, Australia · [Email](mailto:dmarinho.ai@gmail.com) · [LinkedIn](https://www.linkedin.com/in/dmztheone/) · [GitHub](https://github.com/dmoliveira)

[View online](https://dmoliveira.github.io/my-cv-public/cv/human/) · [Two-page PDF](cv/pdf/Diego-Marinho-de-Oliveira-CV.pdf) · [Detailed PDF](cv/pdf/Diego-Marinho-de-Oliveira-Detailed-CV.pdf) · [ATS-friendly PDF](cv/pdf/Diego-Marinho-de-Oliveira-ATS-CV.pdf)

I’ve spent **10+ years** building AI that helps people find homes and jobs. At REA Group, I led three teams and helped shape the company’s strategy for personalised AI agents. At SEEK, I rebuilt personalised job search and co-authored [ACM RecSys research](#applied-research) on evaluation and bias.

## Ethos Eval · AI agent evaluation framework

I created **Ethos Eval** to help teams decide which agent changes to ship. We ran model ablations and compared memory and orchestration strategies on the same scenarios to assess behaviour and safety. The results helped us iterate and verify fixes faster, **cutting weeks from development**. Teams can extend the framework to new tasks.

## Professional experience

### Senior Engineering Manager / Principal AI · [REA Group](https://www.rea-group.com/about-us/about-rea-group/)

Melbourne, Australia · April 2024 — Present

- Built and managed **up to 18 data scientists and ML engineers across three teams**. Set technical roadmaps and quarterly goals with Product and coached engineers through design reviews and pair programming.
- Shaped REA Group’s **strategy for personalised AI agents**, prioritising tool integrations, evaluating long-term memory providers and defining quality and safety checks for release.
- Built the agent framework and runtime for realestate.com.au’s **first real-time AI assistant**. Connected it to property data so homeowners could ask about valuations and local market trends. Defined tool interfaces and implemented streaming and guardrails.
- Built **natural-language property search** and led its deployment to AWS in **one month**. Used structured LLM outputs to translate queries into filters and developed the fine-tuning and evaluation framework for lower-cost model trials on Amazon SageMaker.
- Kept production responses within **1–2 second service targets** while managing inference costs with prompt caching and per-token cost tracking.
- Introduced offline quality and safety tests, live hallucination monitoring, tracing, audit logs and rate limits. Partnered with Security to pass penetration testing.
- Designed real-time multimodal inference to identify **45+ property attributes** from listing descriptions and photos. Led the team from data labelling to transformer evaluation and serving.
- Rebuilt homepage recommendations with matrix factorisation and sliding training windows. Led the replacement of buyer and renter models, developing the training pipeline and exploring deployment on Vertex AI.

### AI / Data Scientist Manager · [SEEK](https://au.seek.com/about)

Melbourne, Australia · March 2017 — April 2024

- Advanced from Data Scientist to Senior Data Scientist and then manager. Built and led a **global team of about 10 data scientists** and hired across several AI teams.
- Rebuilt **personalised job search** at JobsDB with Solr, query expansion and reranking based on recent candidate activity. A Hong Kong A/B test showed a **14% lift in overall user interaction**.
- Ran an estimated **150–200 A/B tests** over seven years at SEEK to guide changes to job search, ranking and recommendations. Built experiment assignment rules and Databricks reports to compare results by market and user segment.
- Unified recommendations for millions of users across Australia, New Zealand and **seven Asian markets**. Market-specific tests showed **5–10× gains in a primary recommendation metric**, peaking at 12× in one market.
- Built hybrid recommenders with Spark, distributed training, collaborative filtering and XGBoost ranking. Replaced an error-prone email batch process with event-driven pipelines.
- Evaluated relevance offline and load-tested recommendations against a response target of about 500 ms.
- Co-developed a framework and reliability score for offline evaluation. Studied how gaps in candidate activity data can introduce bias in job recommendations.

### Lead Data Scientist · [Catho](https://www.catho.com.br/ajuda/candidatos/sobre-a-catho/institucional/498/)

São Paulo, Brazil · July 2015 — February 2017

Led a team building real-time recommendations for candidates and employers with collaborative filtering and NLP. A primary user engagement metric rose by **more than 115%**.

### Earlier experience

- 2013–2015 — Machine Learning Engineer, [RBS Group](https://www.gruporbs.com.br/) / [Appus](https://www.appus.com/): built recommender, NLP, forecasting, and classification solutions using Python, Scala, Java, AWS, Redis, and MongoDB.
- 2013 — Machine Learning Specialist, Zunnit Technologies: developed large-scale information retrieval and content recommendation for commerce and news using Java and Python.
- 2012–2013 — Software Engineer, [Vale](https://vale.com/) / [Visagio](https://visagio.com/en): delivered a real-time Java/GWT operational system supporting iron-ore supply management.
- 2009–2010 — Software Analyst, [TOTVS](https://en.totvs.com/): developed global HR software in C#/.NET.
- 2006–2009 — Research Assistant, Computational Intelligence Lab: applied artificial neural networks to forecasting, co-authoring peer-reviewed IEEE research.

## Independent AI projects and open source

- [**AI Observatory**](https://github.com/dmoliveira/coding-agent-observability) — Self-hosted OpenTelemetry tracing for OpenCode sessions, model calls and tool use. Langfuse dashboards show p95 latency, errors, token use and reported costs.
- [**LLM Server**](https://github.com/dmoliveira/llm-server) — Python service for running multiple MLX-LM servers on Apple Silicon. Estimates whether model weights and key-value caches will fit in shared memory.
- [**ailoop**](https://github.com/dmoliveira/ailoop) — Python CLI for repeatable coding tasks in OpenCode, Codex and Claude Code, with saved progress, pause and resume controls, and replayable run history.
- [**Travel date planner**](https://github.com/dmoliveira/adk-travel-agent) — Google ADK demo combining calendar calculations, web search and optional Model Context Protocol (MCP) tools.

**Merged contributions:** Added the PyTorch ecosystem announcement to the [vLLM README](https://github.com/vllm-project/vllm/pull/11034), corrected a Julia demo link in [XGBoost](https://github.com/dmlc/xgboost/pull/669) and added a BERT tutorial link to [DAIR.AI’s ML Papers Explained](https://github.com/dair-ai/ML-Papers-Explained/pull/3). Updated [ColorBrewer.jl](https://github.com/JuliaGraphics/ColorBrewer.jl/pull/7) to accept different Julia string types.

## Applied research

- [Imbalanced Data Sparsity as a Source of Unfair Bias in Collaborative Filtering](https://doi.org/10.1145/3523227.3547404) (RecSys 2022)
- [Offline Evaluation Standards for Recommender Systems](https://doi.org/10.1145/3460231.3474608) (RecSys 2021)
- [FS-NER: a lightweight filter-stream approach to named entity recognition on twitter data](https://doi.org/10.1145/2487788.2488003) (WWW ’13 Companion) · [Java implementation](https://github.com/dmoliveira/FSNER)
- [Applying neural networks to determine the socio-environmental factors responsible for potable water consumption](https://doi.org/10.1109/ICSMC.2010.5641731) (SMC 2010)
- [The usage of Artificial Neural Networks in the classification and forecast of potable water consumption](https://doi.org/10.1109/IJCNN.2009.5178914) (IJCNN 2009)

## Leadership & technical skills

- **Leadership:** AI strategy, organisational design, hiring, mentoring, roadmaps, OKRs and AI governance with Product, Security and Legal.
- **Agents and LLMs:** agent orchestration, tool calling, context and memory, structured outputs, guardrails, fine-tuning, GPU inference, quantised model serving and cost optimisation.
- **Evaluation:** model ablations, retrieval-augmented generation (RAG) evaluation, offline benchmarks, A/B testing, observability, tracing, Langfuse, Arize Phoenix, Opik and Braintrust.
- **Search, recommendations and personalisation:** information retrieval, embeddings, hybrid and semantic search, learning to rank, reranking, sequential recommenders and collaborative filtering.
- **Engineering:** Python, SQL, Scala, Java, Go, PyTorch, TensorFlow, scikit-learn, XGBoost, Spark, multimodal transformers and distributed training.
- **Cloud and MLOps:** AWS, SageMaker, GCP, Vertex AI, BigQuery, Databricks, Docker, Kubernetes, Terraform, Buildkite, CI/CD, Solr, OpenSearch, Redis and vector databases.

## Education

- M.Sc. Computer Science, [Universidade Federal de Minas Gerais](https://www.ufmg.br/) (2010–2012)
- B.Sc. Computer Science, [Pontifícia Universidade Católica de Minas Gerais](https://www.pucminas.br/) (2006–2009)

## Awards

- Winner, REA Hackdays — Hack it Forward Award for Community, Social & Environmental Good (2024)
- Top performer, Databricks Gen-AI Australia Cup (2023)
- Winner, SEEK International Volponi Award (2017)
- Student Medal for Excellence, B.Sc. Computer Science (2009)

## Languages

English (fluent), Portuguese (native), Spanish (basic).
