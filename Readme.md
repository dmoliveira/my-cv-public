---
name: Diego Marinho de Oliveira
title: Senior Engineering Manager / Principal AI — Machine Learning & Applied Research
location: Melbourne, Victoria, Australia
email: dmarinho.ai@gmail.com
linkedin: https://www.linkedin.com/in/dmztheone
---

# Diego Marinho de Oliveira
**Senior Engineering Manager / Principal AI** · AI agents and applied ML research · [Search, recommendations and personalisation](https://dmoliveira.github.io/my-cv-public/cv/human/#search-results)

Melbourne, VIC · Australian citizen · [Email](mailto:dmarinho.ai@gmail.com) · [LinkedIn](https://www.linkedin.com/in/dmztheone/) · [GitHub](https://github.com/dmoliveira)

[View online](https://dmoliveira.github.io/my-cv-public/cv/human/) · [Interactive skills map](https://dmoliveira.github.io/my-cv-public/cv/human/#capabilities) · [Two-page PDF](cv/pdf/Diego-Marinho-de-Oliveira-CV.pdf) · [Detailed PDF](cv/pdf/Diego-Marinho-de-Oliveira-Detailed-CV.pdf) · [ATS-friendly PDF](cv/pdf/Diego-Marinho-de-Oliveira-ATS-CV.pdf)

I’ve spent **10+ years** building AI that helps people find homes and jobs. At REA Group, I led three teams and built the production LLM runtime for realestate.com.au’s [AI Assistant](https://dmoliveira.github.io/my-cv-public/cv/human/#personalised-agents), now available to millions. As **AI Lead for Recommendations** at SEEK, I unified job matching across nine markets and co-authored [ACM RecSys research](#applied-research) on evaluation and fairness.

**How the systems work:** [AI Assistant](https://dmoliveira.github.io/my-cv-public/cv/human/#personalised-agents) · [Natural Language Search](https://dmoliveira.github.io/my-cv-public/cv/human/#property-search) · [Real-time Computer Vision](https://dmoliveira.github.io/my-cv-public/cv/human/#listing-features) · [Job Recommendations](https://dmoliveira.github.io/my-cv-public/cv/human/#seek-asia)

## Ethos Eval · AI agent evaluation framework

I created **Ethos Eval** to help teams decide which agent changes to ship. We ran model ablations and compared memory and orchestration strategies on the same scenarios to assess behaviour and safety. The results helped us iterate and verify fixes faster, **cutting weeks from development**. Teams can extend the framework to new tasks.

[Try an example scenario](https://dmoliveira.github.io/my-cv-public/cv/human/#ethos-eval): change a property search request, then explore what to check in the model, memory and tool calls.

## Professional experience

### Senior Engineering Manager / Principal AI · [REA Group](https://www.rea-group.com/about-us/about-rea-group/)

Melbourne, Australia · July 2025 — Present

Previously Senior Tech Lead, Machine Learning (April 2024 – July 2025).

- Built and managed **up to 18 data scientists and ML engineers across three teams**. Set technical roadmaps and quarterly goals with Product and coached engineers through design reviews and pair programming.
- Shaped REA Group’s **strategy for personalised AI agents**, prioritising tool integrations, evaluating long-term memory providers and defining quality and safety checks for release.
- Led engineering for realestate.com.au’s first real-time [**AI Assistant**](https://www.rea-group.com/about-us/news-and-insights/media-releases/ai-assistant-supporting-the-australian-property-journey-as-realestate-com-au-launches-nextgen-now-showcase/). We launched in record time and made it available to **millions of consumers** on the web, iOS and Android. I built the agent runtime and the tools it uses to explain home valuations.
- Built REA’s first [**Natural Language Search**](https://help.realestate.com.au/hc/en-us/articles/55860282166937-How-AI-Search-works-on-realestate-com-au) in 25+ years and led its first AWS deployment in **one month**. The LLM converts property requests into search filters. I later built the fine-tuning and evaluation framework for lower-cost model trials on Amazon SageMaker.
- Met **1–2 second response targets** with streaming and prompt caching. Monitored time to first token, throughput, end-to-end latency and inference cost per token.
- Introduced offline quality and safety tests, live hallucination monitoring, tracing, audit logs and rate limits. Partnered with Security to pass penetration testing.
- Led **Real-time Computer Vision** from data labelling through evaluation and serving. Designed a Vision LLM that combines photos and listing descriptions to identify **45+ property features**, including solar panels and fireplaces.
- Rebuilt homepage recommendations with matrix factorisation and sliding training windows. Led the replacement of buyer and renter models with decision trees, built the training pipeline and explored deployment on Google Cloud Vertex AI.

### AI Lead for Recommendations · [SEEK](https://au.seek.com/about)

Melbourne, Australia · March 2017 — April 2024

- Advanced from Data Scientist to Senior Data Scientist and then AI / Data Scientist Manager. Built and led a team of **about 10 data scientists** and worked with global teams across **Australia, Asia and South America**.
- Built JobsDB Hong Kong’s first **Personalised AI Search** with Solr, query expansion and reranking based on recent candidate activity. A Hong Kong A/B test showed a **14% lift in overall user interaction**.
- Ran an estimated **150–200 A/B tests** over seven years at SEEK to guide changes to job search, ranking and recommendations. Built experiment assignment rules and Databricks reports to compare results by market and user segment.
- Unified job recommendations for millions of jobseekers across Australia, New Zealand and **seven Asian markets**. Our best result came in an [A/B test in one Asian market](https://dmoliveira.github.io/my-cv-public/cv/human/#recommendations), where the new recommendations drew **about 12 times as many user interactions as the control**. Other market-specific tests recorded 5–10× the control level.
- Built a [**hybrid learning-to-rank model**](https://dmoliveira.github.io/my-cv-public/cv/human/#seek-asia) that combined jobseeker behaviour with multilingual job content to personalise the SEEK Asia homepage.
- Used Spark to extract features and distributed collaborative filtering to shortlist jobs. The Julia ranking service processed **over 100,000 features in 250 ms** in the [example I reported for JuliaCon](https://juliacon.org/2018/talks.html#:~:text=Diego%20Marinho%20de%20Oliveira).
- Deployed the Julia service on AWS. Used Docker, Terraform and Buildkite for infrastructure and delivery.
- Replaced an error-prone email batch process with event-driven pipelines.
- Evaluated search relevance offline with Precision@K, Recall@K and mean average precision. Load-tested recommendations against a response target of about 500 ms.
- Co-developed a Reliability Score to help teams prioritise fixes to offline recommender tests. Studied how gaps in candidate activity data can introduce bias in job recommendations.

[Try Personalised AI Search](https://dmoliveira.github.io/my-cv-public/cv/human/#reranking): keep the search query fixed, change the candidate’s interests and see how four fictional jobs change rank.

### Lead Data Scientist · [Catho](https://www.catho.com.br/ajuda/candidatos/sobre-a-catho/institucional/498/)

São Paulo, Brazil · July 2015 — February 2017

Led a team building real-time recommendations for candidates and employers with collaborative filtering and NLP. A primary user engagement metric rose by **more than 115%**.

### Earlier experience

- 2013–2015 — Machine Learning Engineer, [RBS Group](https://www.gruporbs.com.br/) / [Appus](https://www.appus.com/): built recommender, NLP, forecasting, and classification solutions using Python, Scala, Java, AWS, Redis, and MongoDB.
- 2013 — Machine Learning Specialist, Zunnit Technologies: developed large-scale information retrieval and content recommendation for commerce and news using Java and Python.
- 2012–2013 — Software Engineer, [Vale](https://vale.com/) / [Visagio](https://visagio.com/en): delivered a real-time Java/GWT operational system supporting iron-ore supply management.
- 2009–2010 — Software Analyst, [TOTVS](https://en.totvs.com/): developed global HR software in C#/.NET.
- 2006–2009 — Research Assistant, Computational Intelligence Lab: applied artificial neural networks to forecasting, co-authoring peer-reviewed IEEE research.

## Independent AI and machine learning projects

- [**TabRivet**](https://github.com/dmoliveira/tabrivet-rust-tabular-deep-learning) — I built a Rust deep learning engine for tabular classification, regression, ranking and embedding search. It [trains in batches and resumes from checkpoints](https://dmoliveira.github.io/tabrivet-rust-tabular-deep-learning/scale.html), so datasets can exceed available memory. Across three tasks and three batch sizes, TabRivet processed more rows per second than XGBoost in **8 of 9 [CPU inference tests](https://dmoliveira.github.io/tabrivet-rust-tabular-deep-learning/latency.html#native-rust-and-xgboost)** and used less peak memory in all nine.
- [**Scikit-learn in Rust**](https://github.com/dmoliveira/scikit-learn-in-rust) — I maintain this experimental ML library with [open-source contributors](https://dmoliveira.github.io/scikit-learn-in-rust/#contribute). Our goal is to transform data and train models on billions of rows without loading the entire dataset into memory. In [seven single-threaded benchmarks](https://dmoliveira.github.io/scikit-learn-in-rust/benchmarks/) against Python’s scikit-learn, Rust used **less peak memory in all seven**. Fitting was faster in five, and prediction or transformation was faster in six.
- [**AI Agent Observability**](https://github.com/dmoliveira/coding-agent-observability) — Self-hosted OpenTelemetry tracing for model and tool calls. Langfuse dashboards show p95 latency, errors, token use and reported costs. A local evaluator checks LM Studio judgements against reference labels on synthetic cases.
- [**Local LLM Inference on Apple Silicon**](https://github.com/dmoliveira/llm-server) — FastAPI service that runs multiple 4-bit models with MLX-LM. Estimates whether model weights and key-value caches will fit in shared memory.
- [**PyTorch Neural Recommender**](https://github.com/dmoliveira/learn-python-quick/blob/main/src/learn_python_quick/deep_learning.py#L86) — Trained user and item embeddings with Adam, then ranked unseen items by dot product. [Runnable CPU example](https://github.com/dmoliveira/learn-python-quick/blob/main/chapters/10_recommenders/neural_example.py).
- [**Learning to Rank in Julia**](https://github.com/dmoliveira/MLRanking.jl) — Built MLRanking.jl interfaces to [train](https://github.com/dmoliveira/MLRanking.jl/blob/master/src/Training.jl) and [run](https://github.com/dmoliveira/MLRanking.jl/blob/master/src/Predict.jl) RankLib models, including LambdaMART and RankNet.

**Merged contributions:** Added the PyTorch ecosystem announcement to the [vLLM README](https://github.com/vllm-project/vllm/pull/11034), corrected a Julia demo link in [XGBoost](https://github.com/dmlc/xgboost/pull/669) and added a BERT tutorial link to [DAIR.AI’s ML Papers Explained](https://github.com/dair-ai/ML-Papers-Explained/pull/3). Updated [ColorBrewer.jl](https://github.com/JuliaGraphics/ColorBrewer.jl/pull/7) to accept different Julia string types.

## Applied research

- [Imbalanced Data Sparsity as a Source of Unfair Bias in Collaborative Filtering](https://doi.org/10.1145/3523227.3547404) (RecSys 2022)
- [Offline Evaluation Standards for Recommender Systems](https://doi.org/10.1145/3460231.3474608) (RecSys 2021)
- [FS-NER: A Lightweight Filter-Stream Approach to Named Entity Recognition on Twitter Data](https://doi.org/10.1145/2487788.2488003) (WWW ’13 Companion, first author) · [Java implementation](https://github.com/dmoliveira/FSNER)
- [Applying neural networks to determine the socio-environmental factors responsible for potable water consumption](https://doi.org/10.1109/ICSMC.2010.5641731) (SMC 2010)
- [The usage of Artificial Neural Networks in the classification and forecast of potable water consumption](https://doi.org/10.1109/IJCNN.2009.5178914) (IJCNN 2009)

## Technical talks and teaching

- [**CircuitBench**](https://dmoliveira.github.io/CircuitBench/) — Built a 3D electronics lab with [29 browser-based lessons](https://dmoliveira.github.io/CircuitBench/notebook/). Learners run Arduino Uno firmware and use a virtual meter to [find out why an LED stays dark](https://dmoliveira.github.io/CircuitBench/?lab=4#notebook) even when its output pin is high. [Code and teaching notes](https://github.com/dmoliveira/CircuitBench/blob/main/docs/teaching.md).
- [**GDG Melbourne, October 2025**](https://www.youtube.com/watch?v=1HZv7SJI48w) — Fine-tuning LLMs for Query Understanding with Vertex AI (21 min recording).
- [**Monash DeepNeuron, February 2025**](https://deepneuron.org/blogs/mdn-x-rea-immersion-day-bridging-industry-and-education) — Co-led a session for postgraduate AI students on how REA applies machine learning at scale.
- [**JuliaCon 2018**](https://juliacon.org/2018/talks_workshops/90/index.html) — Conference abstract on real-time job recommendations with Julia for SEEK Asia.

## Leadership & technical skills

[Skills in practice](https://dmoliveira.github.io/my-cv-public/cv/human/#toolkit) · [Search skills and projects](https://dmoliveira.github.io/my-cv-public/cv/human/#project-index) · [Explore 18 projects in 3D](https://dmoliveira.github.io/my-cv-public/cv/human/#capabilities) · [Map SEEK’s nine recommendation markets](https://dmoliveira.github.io/my-cv-public/cv/human/#seek-markets)

- [**AI engineering leadership**](https://dmoliveira.github.io/my-cv-public/cv/human/#skill-leadership): AI strategy, organisational design, hiring, mentoring, technical roadmaps, OKRs and cross-functional delivery with Product, Security and Legal.
- [**AI agents and generative AI**](https://dmoliveira.github.io/my-cv-public/cv/human/#skill-agents): agent orchestration, Google ADK, Model Context Protocol (MCP), tool calling, context management, memory, structured outputs and guardrails.
- [**LLM inference and serving**](https://dmoliveira.github.io/my-cv-public/cv/human/#skill-inference): fine-tuning, GPU inference, quantisation, KV caches, streaming, latency and cost optimisation.
- [**Evaluation and observability**](https://dmoliveira.github.io/my-cv-public/cv/human/#skill-evaluation): model ablations, retrieval-augmented generation (RAG) evaluation, LLM-as-judge, offline benchmarks, online experimentation, OpenTelemetry and Langfuse.
- [**Search relevance**](https://dmoliveira.github.io/my-cv-public/cv/human/#skill-search), [**recommendations and personalisation**](https://dmoliveira.github.io/my-cv-public/cv/human/#skill-ranking): information retrieval, embeddings, hybrid and semantic search, learning to rank, reranking, sequential recommenders and collaborative filtering.

| Technical skills | Where I used them |
|---|---|
| **Programming** · Python, Julia, Java, Scala, Rust, R, SQL, Go, TypeScript | [Learning to rank in Julia](https://github.com/dmoliveira/MLRanking.jl), [Java NLP pipeline](https://github.com/dmoliveira/FSNER), [Scala YAML reader](https://github.com/dmoliveira/dyaml) and [interactive Rust and Python ML lessons](https://dmoliveira.github.io/scikit-learn-in-rust/). |
| **ML and decision models** · PyTorch, TensorFlow, scikit-learn, transformers, statistical modelling, tabular deep learning | [Multimodal property classification](https://dmoliveira.github.io/my-cv-public/cv/human/#listing-features), [decision trees vs random forests](https://github.com/dmoliveira/learn-python-quick/blob/main/src/learn_python_quick/ml.py#L56) and [TabRivet vs XGBoost on held-out data](https://dmoliveira.github.io/tabrivet-rust-tabular-deep-learning/evaluation.html#prediction-quality-on-held-out-rows). |
| **Data and retrieval** · Spark, Databricks, BigQuery, pandas, NumPy, Solr, OpenSearch, Redis, vector databases | Feature engineering and distributed training at SEEK, [JobsDB reranking](https://dmoliveira.github.io/my-cv-public/cv/human/#reranking) and a [semantic search prototype with MiniLM, txtai and Streamlit](https://github.com/dmoliveira/neighbourhood_assistant_hack). |
| **Cloud and MLOps** · AWS, SageMaker, Google Cloud (GCP), Vertex AI, Docker, Kubernetes, FastAPI, Pydantic | [Property search deployment on AWS](https://dmoliveira.github.io/my-cv-public/cv/human/#property-search), [Vertex AI fine-tuning talk](https://www.youtube.com/watch?v=1HZv7SJI48w) and [local model serving](https://github.com/dmoliveira/llm-server). |
| **DevOps** · Terraform, Buildkite, GitHub Actions, Docker Compose, Linux, Git | [Infrastructure and delivery at SEEK](https://dmoliveira.github.io/my-cv-public/cv/human/detailed/#recommendation-platform), [CI for Rust and Python](https://github.com/dmoliveira/scikit-learn-in-rust/blob/main/.github/workflows/ci.yml) and [self-hosted agent tracing](https://github.com/dmoliveira/coding-agent-observability). |

## Education

- M.Sc. Computer Science, [Universidade Federal de Minas Gerais](https://www.ufmg.br/) (2010–2012)
- B.Sc. Computer Science, [Pontifícia Universidade Católica de Minas Gerais](https://www.pucminas.br/) (2006–2009)

## Awards

- Winner, REA Hackdays — Hack it Forward Award for Community, Social & Environmental Good (2024). Our team used multimodal AI to describe listing photos for people with vision impairment and refined the prototype through user testing.
- Top performer, Databricks Gen-AI Australia Cup (2023). Our team combined LLMs and learning to rank in a real-time recommendation assistant.
- Winner, SEEK International Volponi Award (2017)
- Student Medal for Excellence, B.Sc. Computer Science (2009)

## Languages

English (fluent), Portuguese (native), Spanish (basic).
