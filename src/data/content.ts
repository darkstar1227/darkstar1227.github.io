// Bilingual copy (English first). Every figure is sourced from the resume profile.
export const SCENES = ["top","mission","origin","product","culture","cases","press","life","roadmap","contact"] as const;

export const CHAPTERS = {
  "en": [
    "Intro",
    "The problem",
    "My story",
    "What I bring",
    "How I work",
    "Case studies",
    "Talks",
    "Life",
    "Roadmap",
    "Let's talk"
  ],
  "zh": [
    "開場",
    "要解決的問題",
    "一路走來",
    "我能帶來什麼",
    "做事方式",
    "案例",
    "上台與獲獎",
    "生活",
    "路線圖",
    "聯絡"
  ]
};

export const I18N = {
  "en": {
    "brand": "Hao-Ting Lee",
    "navLabel": "Main navigation",
    "skipLabel": "Skip to content",
    "menuLabel": "Menu",
    "langLabel": "Language",
    "nav": [
      {
        "label": "Problem",
        "href": "#mission"
      },
      {
        "label": "Story",
        "href": "#origin"
      },
      {
        "label": "Strengths",
        "href": "#product"
      },
      {
        "label": "How I work",
        "href": "#culture"
      },
      {
        "label": "Cases",
        "href": "#cases"
      },
      {
        "label": "Life",
        "href": "#life"
      },
      {
        "label": "Contact",
        "href": "#contact"
      }
    ],
    "hero": {
      "aria": "Introduction",
      "idx": "Software Engineer",
      "eyebrow": "Taoyuan, Taiwan",
      "kicker": "Hi, I'm",
      "name": "Hao-Ting Lee",
      "subName": "李浩廷 · Call me Justin.",
      "a": "I turn ",
      "em": "real-world needs",
      "b": " into systems that keep running. My edge: a medical-imaging research background, hands-on hardware experience, and a habit of checking the numbers.",
      "chips": [
        {
          "label": "Reliable systems × AI",
          "tone": "accent"
        },
        {
          "label": "Research background",
          "tone": "neutral"
        },
        {
          "label": "Hardware & edge",
          "tone": "neutral"
        },
        {
          "label": "Reliable tools & systems",
          "tone": "neutral"
        }
      ],
      "cta1": "Read my story",
      "cta2": "Say hello",
      "photoAlt": "Portrait of Hao-Ting Lee in a white and navy shirt, hand on chin",
      "photoPause": "Pause photo shuffle",
      "photoPlay": "Resume photo shuffle"
    },
    "facts": {
      "eyebrow": "Traction",
      "g1": "Operations · LabMonitor",
      "g2": "Engineering",
      "g3": "Research & growth",
      "l1": "Max scheduled readings per day across 7 instruments",
      "u2": "rounds",
      "l2": "Manual recording rounds replaced every day",
      "l3": "Device-health snapshot marked OK over 24 hours",
      "l4": "Successful runs of four scheduled jobs in August 2026",
      "l5": "Automated tests gating every LabMonitor deploy",
      "l6": "Lower upfront cost than the alternative equipment (NT$20k vs NT$120k)",
      "l7": "Lower p50 latency for a Relay helper rewritten in Rust (local benchmark)",
      "l8": "Smaller image than python:3.12-slim, app included (devops-lab)",
      "l9": "Publications in journals and international conferences",
      "l10": "ICMHI awards, including two first places",
      "u11": "countries",
      "l11": "Where I presented research: Japan and the US",
      "l12": "Full-stack systems shipped as an intern"
    },
    "mission": {
      "eyebrow": "The problem I solve",
      "h1": "Great demos are easy.",
      "h2": "Systems that keep running are not.",
      "lines": [
        "I started in a research lab, applying deep learning to brain CT scans and cell microscopy images.",
        "At a biotech startup, I began building tools for lab workflows and connecting cameras, sensors, and GPUs.",
        "My work grew from evaluating models to fitting tools into colleagues’ daily workflows",
        "and investigating failures when they occur."
      ],
      "sign": "Justin · Taoyuan, autumn 2026"
    },
    "origin": {
      "eyebrow": "My story so far",
      "h1": "From a research lab",
      "h2": "to systems that run every day.",
      "items": [
        {
          "when": "2020",
          "stage": "Research",
          "tone": "neutral",
          "title": "Starting in a research lab",
          "org": "Yuan Ze University · B.Sc. → M.Sc., Computer Science & Engineering",
          "a": "Researched medical imaging: hemorrhage localization, coronary calcification, circulating tumor cell segmentation. Ran Ubuntu lab servers and deployed LLMs on A100s, ",
          "s": "the first time systems themselves caught my interest",
          "b": "."
        },
        {
          "when": "2022",
          "stage": "First operations",
          "tone": "neutral",
          "title": "First taste of real operations",
          "org": "Taiwan Advanced Nanotech (TANBead) · MIS Intern",
          "a": "Helped manage internal systems and IT infrastructure, and handled whatever came up. ",
          "s": "For the first time, textbook knowledge had to answer to real people.",
          "b": ""
        },
        {
          "when": "2023",
          "stage": "Building",
          "tone": "info",
          "title": "Turning needs into systems",
          "org": "Cancerfree Biotech · Software Engineer Intern",
          "a": "Research and product, side by side: 4+ full-stack systems with Vue.js and FastAPI, run as Docker services on GCP Compute Engine, watched by Uptime Kuma, YOLO on edge devices. ",
          "s": "The research went on to Japan and Chicago.",
          "b": ""
        },
        {
          "when": "2025",
          "stage": "Operating",
          "tone": "success",
          "title": "Keeping systems running, every day",
          "org": "Cancerfree Biotech · Software Engineer (Aug. 2025 – Dec. 2026)",
          "a": "Grew internship prototypes into systems that run on their own, and take ownership when they break. ",
          "s": "I also build and maintain internal tools",
          "b": ", including a company-customized fork of an open-source AI desktop assistant, an in-house lab records app that replaced a paid SaaS, a Shopify back office, plus local AI inference and a PubMed knowledge-base retrieval pipeline."
        },
        {
          "when": "2026 →",
          "stage": "What's next",
          "tone": "accent",
          "title": "Building systems teams rely on",
          "org": "Open to backend, internal tools, platform, AI engineering, and SRE roles",
          "a": "Next is depth: ",
          "s": "becoming an engineer who designs, deploys and operates reliable software and AI systems",
          "b": ", in Taiwan or abroad. I documented parts of this practice in my 2026 iThome Ironman series, Learning SRE for the AI Era."
        }
      ]
    },
    "product": {
      "eyebrow": "What I bring",
      "h1": "Four strengths,",
      "h2": "one engineer.",
      "lede": "I build internal tools, operate services, connect hardware, and conduct applied research.",
      "items": [
        {
          "cls": "tilt",
          "icon": "layers",
          "tag": "Full-stack systems",
          "name": "Build",
          "desc": "From requirements to a working product: APIs, databases, auth and the interfaces people actually use.",
          "feats": [
            "FastAPI · React · Next.js · Vue.js · TypeScript",
            "PostgreSQL · Supabase · Neon · pgvector",
            "Internal tools for lab, operations and e-commerce teams"
          ]
        },
        {
          "cls": "tilt d1",
          "icon": "settings",
          "tag": "Deploy · observe · recover",
          "name": "Run",
          "desc": "Keeping systems healthy after launch: containers, CI, monitoring, alerting and fixing what breaks.",
          "feats": [
            "Docker · GCP · GitHub Actions · Vercel",
            "Prometheus · Loki · Grafana",
            "~12 alert conditions with confirm and re-notify"
          ]
        },
        {
          "cls": "tilt d2",
          "icon": "sliders",
          "tag": "Hardware integration & edge computing",
          "name": "Connect",
          "desc": "I connect lab cameras and sensors to monitoring systems, deploy vision models on edge devices, and run language models on GPU servers.",
          "feats": [
            "Raspberry Pi 5 · Jetson Nano · DGX Spark",
            "YOLOv8 and YOLO11 on edge devices",
            "LLM and speech serving with vLLM and Ollama"
          ]
        },
        {
          "cls": "tilt d3",
          "icon": "sparkle",
          "tag": "Applied AI & imaging",
          "name": "Research",
          "desc": "I use deep learning to analyze medical images, starting with a research question, comparing approaches, and designing experiments to evaluate them.",
          "feats": [
            "PyTorch · OpenCV · CTC segmentation",
            "Agent tools, RAG and MCP integration",
            "7 publications, 3 ICMHI awards"
          ]
        }
      ]
    },
    "culture": {
      "eyebrow": "How I work",
      "h1": "Beyond the skills,",
      "h2": "this is how I work.",
      "items": [
        {
          "cls": "trait t1",
          "n": "01 / 06",
          "t1": "Understand the workflow,",
          "t2": "then bring options",
          "icon": "search",
          "kw": "Ambiguity",
          "a": "When a request is still taking shape, I start by understanding how colleagues work today. I ",
          "s": "look into the options and agree with the requester on which part of the workflow to address",
          "b": ".",
          "proof": "I translate that decision into an interface or feature design, review the implementation plan, run tests and CI checks, and ask the requester to try it. When a trial exposes a mismatch, I revisit the design."
        },
        {
          "cls": "trait t2",
          "n": "02 / 06",
          "t1": "If it doesn't work,",
          "t2": "find another way",
          "icon": "branch",
          "kw": "No sunk costs",
          "a": "For LabMonitor, I first trained a model to read digits on instrument displays. The training images were too similar for reliable recognition, so I ",
          "s": "switched to GPT-4o mini to read the displays",
          "b": " and get the monitoring workflow running.",
          "proof": "Version two samples 7 instruments every 5 minutes, replacing 8 daily rounds of manual recording."
        },
        {
          "cls": "trait t3",
          "n": "03 / 06",
          "t1": "I like machines",
          "t2": "I can touch",
          "icon": "settings",
          "kw": "Hardware",
          "a": "More than code that only lives in the cloud, I enjoy connecting things to the real world: ",
          "s": "YOLO on Raspberry Pi and Jetson Nano, LLM and speech models on DGX Spark and Mac mini",
          "b": ", A100 lab servers at university.",
          "proof": "Three sync loops on a Raspberry Pi 5 are supervised independently. One failing never takes down the others."
        },
        {
          "cls": "trait t4",
          "n": "04 / 06",
          "t1": "Clear numbers,",
          "t2": "clear limits",
          "icon": "eye",
          "kw": "Honesty",
          "a": "I care how a number was measured. Benchmarking Relay, I ran 3 warm-ups and 30 interleaved runs and ",
          "s": "stated plainly that the results are local only",
          "b": ". In devops-lab I wrote down the scanner gap I couldn't solve instead of pretending I had.",
          "proof": "If I didn't measure it, I don't call it a result."
        },
        {
          "cls": "trait t5",
          "n": "05 / 06",
          "t1": "What the podium",
          "t2": "taught me about teams",
          "icon": "audio",
          "kw": "Wind band conductor",
          "a": "From August 2021 to July 2022, as student conductor of Yuan Ze University’s wind band, I selected repertoire, managed club schedules and rehearsal progress, coordinated with instructors, and tracked preparations for performances and competitions. ",
          "s": "That experience taught me to align on goals early",
          "b": ", check progress, and keep next steps clear for everyone.",
          "proof": "Handled registration, administrative applications, and rehearsal tracking for the National Student Music Competition for the 2021–22 school year."
        },
        {
          "cls": "trait t6",
          "n": "06 / 06",
          "t1": "Off the clock,",
          "t2": "still building",
          "icon": "sparkle",
          "kw": "Curiosity",
          "a": "When I want to understand something, I build a working example. To manage my own dev accounts, I built ",
          "s": "Relay, a cross-platform CLI published on npm",
          "b": ". To learn the delivery chain, I keep devops-lab (a local learning lab, not production): one small app taken through Rockcraft chiselled Ubuntu packaging, Trivy scanning, syft SBOM, keyless cosign signing, Kubernetes, Terraform, and GitHub Actions CI.",
          "proof": "Also wrote the 2026 iThome Ironman series, Learning SRE for the AI Era."
        }
      ]
    },
    "cases": {
      "eyebrow": "Case studies",
      "h1": "Work and",
      "h2": "personal projects.",
      "items": [
        {
          "cls": "rv",
          "title": "LabMonitor",
          "meta": "Lab instrument monitoring",
          "text": "From a vendor-independent internship prototype to a second version with cameras, OCR, sensors and about 12 alert types, with no service outage while in operation. Materials cost about NT$20,000 versus an NT$120,000 alternative.",
          "why": "→ Build · Run · Connect",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d1",
          "title": "CF OpenWorker",
          "meta": "Internal AI agent platform",
          "text": "Colleagues needed AI that could work with confidential data. I led the company customization of an open-source desktop agent: company SSO, the internal model gateway, beta/LTS releases with auto-update, a web portal, and 7 agent tool families such as long-audio transcription and approval-gated sharing.",
          "why": "→ Build · Run · Research",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d2",
          "title": "LabReport",
          "meta": "Lab records · replaced Ragic",
          "text": "I migrated the lab’s records from Ragic, a paid SaaS, into LabReport, an in-house app built around its reagent-lot, per-tube checkout, instrument-record, and form workflows, with access controlled through company Azure AD. The first reagent checkout flow included a return step. After lab colleagues explained that once a tube is checked out, multiple forms continue deducting from it, I removed the return step, turned overuse into a warning instead of a hard block, and kept an automatic depleted-tube safeguard. The migration eliminated four Ragic subscription seats.",
          "why": "→ Build",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv",
          "title": "Local AI inference",
          "meta": "DGX Spark · Mac mini · vLLM",
          "text": "Set up and operate LLM, speech and video-generation models, with health checks and auto-recovery from GPU memory errors.",
          "why": "→ Run · Connect",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d1",
          "title": "Prometheus VMS",
          "meta": "Smart-glasses lab system",
          "text": "Worked on video management integration: multi-stream RTSP, live browser viewing, recording and clip extraction.",
          "why": "→ Build · Connect",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d2",
          "title": "PubBrain",
          "meta": "PubMed knowledge layer and RAG",
          "text": "Turned PubMed abstracts from 2016 to 2026 into a semantically searchable knowledge base on PostgreSQL and pgvector, with LangSmith tracing of the RAG flow.",
          "why": "→ Build · Research",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv",
          "title": "Eatable",
          "meta": "Personal project · MCP server",
          "text": "A chat-driven meal logger with its own OAuth-protected MCP server: about 20 tools shared by the in-app agent and by Claude, plus a matching Agent Skill. I use it with Claude every day.",
          "why": "→ How I work: still building",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d1",
          "title": "Relay",
          "meta": "Personal project · npm",
          "text": "A cross-platform CLI for managing Claude Code credential snapshots, with locked writes and atomic file replacement.",
          "why": "→ How I work: still building",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d2",
          "title": "devops-lab",
          "meta": "Learning lab · open source",
          "text": "One FastAPI app carried through the delivery chain: packaging a chiselled Ubuntu rock with Rockcraft, running GitHub Actions CI for Trivy scanning, syft SPDX SBOM generation, and keyless cosign signing and verification, plus a hardened Kubernetes deployment that rejects unsigned images, Terraform-managed monitoring, and kind e2e CI. A local learning lab, not production.",
          "why": "→ Run · How I work: clear limits",
          "link": "https://github.com/darkstar1227/devops-lab",
          "linkLabel": "View on GitHub"
        }
      ]
    },
    "press": {
      "eyebrow": "Talks & recognition",
      "h1": "Telling the world",
      "h2": "about the research.",
      "lede": "I presented medical imaging research at ICMHI in Japan and shared work on circulating tumor cells as a poster at the AACR Annual Meeting in Chicago.",
      "items": [
        {
          "cls": "tilt",
          "y": "2026-12-04",
          "place": "arXiv · preprint",
          "title": "Faster Mask-Aware Label Assignment for YOLO Instance Segmentation without Changing a Single Bit",
          "text": "Sole author: Hao-Ting Lee. The crop-window method preserves bit-identical label assignment for supported inputs on the same hardware and software stack. On an RTX 5080 at 640 px with batch 8 and mixed precision, replayed COCO assignment calls took 1.88 ms versus 3.42 ms for the current Ultralytics implementation. At 224 px, small calls took 17.5% longer. Bit identity across machines is outside the scope of the result.",
          "award": "",
          "link": "https://arxiv.org/abs/2612.06804",
          "linkLabel": "Read the arXiv preprint"
        },
        {
          "cls": "tilt d1",
          "y": "2025",
          "place": "Diagnostics · journal",
          "title": "Detecting demodex mites",
          "text": "Co-author of a peer-reviewed paper in Diagnostics 15(24).",
          "award": "",
          "link": "https://doi.org/10.3390/diagnostics15243204",
          "linkLabel": "Read the paper"
        },
        {
          "cls": "tilt d2",
          "y": "2025.07",
          "place": "Yuan Ze University · M.Sc. thesis",
          "title": "CTC image segmentation",
          "text": "My master’s thesis addressed two questions: how to segment circulating tumor cells in microscopy images, and how to classify culture status from images taken across three time points. I compared segmentation architectures and crop scales, using patient-level stratified cross-validation so images from the same patient never crossed splits. Performance was evaluated with F1 for segmentation and AUC for image-sequence classification. Advisor: Dr. Ting-Ying Chien.",
          "award": "",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "tilt d2",
          "y": "2025",
          "place": "ICMHI · Japan",
          "title": "Segmenting CTCs over time",
          "text": "My master's research on stage: automated segmentation of cultured circulating tumor cells.",
          "award": "1st Place · Master's Presentation",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "tilt",
          "y": "2025",
          "place": "AACR Annual Meeting · Chicago",
          "title": "Real-time monitoring of CTC tumoroids",
          "text": "I presented a first-author poster (LB109) on an automated approach for real-time monitoring of circulating tumor cell (CTC) tumoroid development at the AACR Annual Meeting 2025 in Chicago (April 25–30, 2025).",
          "award": "",
          "link": "https://doi.org/10.1158/1538-7445.AM2025-LB109",
          "linkLabel": "Read the conference abstract"
        },
        {
          "cls": "tilt d1",
          "y": "2023",
          "place": "ICMHI · Japan",
          "title": "Detecting coronary calcification",
          "text": "First-author paper on detecting coronary artery calcification with deep learning.",
          "award": "1st Place · Student Essay",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "tilt",
          "y": "2022",
          "place": "ICMHI · Japan",
          "title": "Locating brain hemorrhage",
          "text": "My first international talk: deep learning to locate hemorrhage in stroke patients.",
          "award": "Session Best Presenter",
          "link": "",
          "linkLabel": ""
        }
      ]
    },
    "life": {
      "eyebrow": "Life",
      "h1": "Outside of work,",
      "h2": "I'm happiest with people.",
      "lede": "Music, snow and good company: the parts of me that don't fit on a resume.",
      "items": [
        {
          "cls": "tilt",
          "icon": "audio",
          "kw": "Music",
          "title": "From trombone to the podium",
          "a": "I played trombone in Yuan Ze University’s wind band and served as student conductor from August 2021 to July 2022—selecting repertoire, planning rehearsals and performances, coordinating with instructors, and handling registration and preparation for the National Student Music Competition for the 2021–22 school year.",
          "ph": "",
          "b": ""
        },
        {
          "cls": "tilt d1",
          "icon": "sparkle",
          "kw": "Snowboarding",
          "title": "Ten days in Hokkaido, every winter",
          "a": "Snowboarding is my favourite way to switch off. For the past three winters I have spent about ten days riding in Hokkaido.",
          "ph": "",
          "b": ""
        },
        {
          "cls": "tilt d2",
          "icon": "user",
          "kw": "Group activities",
          "title": "Better together",
          "a": "I enjoy group activities and working toward a shared goal with other people.",
          "ph": "",
          "b": ""
        }
      ]
    },
    "roadmap": {
      "eyebrow": "Roadmap",
      "h1": "Still exploring,",
      "h2": "with a clear direction.",
      "a": "I'm in no rush to pin myself to one job title. Over the next three years I want to become an engineer who can ",
      "s": "design, deploy and operate reliable systems",
      "b": ", finding my specialty through hands-on work.",
      "writeTag": "2026 iThome Ironman · AI Engineering",
      "writeTitle": "Learning SRE for the AI Era",
      "writeText": "My 2026 iThome Ironman series (AI Engineering track). Built an SRE learning lab with FastAPI, Prometheus, Grafana, Loki, OpenTelemetry, and LangSmith to practice diagnosing system issues through fault injection, service metrics (SLIs/SLOs), and LLM tracing.",
      "writeLinkIthome": "Read the series on iThome",
      "writeLink": "Lab code on GitHub",
      "writePicksLabel": "Selected articles (in Traditional Chinese)",
      "writePicks": [
        { "day": "Day 04", "t": "What Is SRE? Reliability Is Not Zero Failure", "d": "SRE manages service reliability with software engineering, and the job goes far beyond monitoring and firefighting." },
        { "day": "Day 07", "t": "Technical Success ≠ Semantic Success", "d": "HTTP 200 and an all-green trace prove the pipeline ran, not that the user got a usable, correct and safe answer." },
        { "day": "Day 14", "t": "SLI, SLO, SLA: Measure the Promise First", "d": "An SLI is a measurement, an SLO a team target, an SLA an external commitment; mixing them makes dashboards and contracts disagree." },
        { "day": "Day 16", "t": "Why Average Latency Lies", "d": "Averages hide a few very slow requests; interactive services need the distribution and P50, P95 or P99." },
        { "day": "Day 20", "t": "Error Budget and Burn Rate", "d": "An error budget is the risk an SLO accepts, not a quota for failure; burn rate says whether you will spend it too early." },
        { "day": "Day 26", "t": "AI Alerting: One Hallucination Shouldn't Wake Everyone", "d": "Route AI alerts by impact and actionability: outages page on-call, while single quality samples go to evaluation or review." }
      ],
      "rows": [
        {
          "k": "Most interested",
          "v": "Reliable backend and AI systems, internal tools, infrastructure and operations"
        },
        {
          "k": "Also love",
          "v": "Hardware, compute infrastructure, device deployment, system integration"
        },
        {
          "k": "Still pursuing",
          "v": "Self-directed research in biomedical and applied AI"
        },
        {
          "k": "Location",
          "v": "Taiwan first; open to international roles and relocation"
        },
        {
          "k": "Languages",
          "v": "Mandarin (native) · English for work (IELTS 6.0)"
        }
      ],
      "stack": [
        {
          "title": "Daily drivers",
          "items": [
            {
              "name": "Python",
              "cls": "hi"
            },
            {
              "name": "FastAPI",
              "cls": "hi"
            },
            {
              "name": "Docker",
              "cls": "hi"
            },
            {
              "name": "PostgreSQL",
              "cls": "hi"
            },
            {
              "name": "Linux / Ubuntu",
              "cls": ""
            },
            {
              "name": "Claude Code",
              "cls": ""
            },
            {
              "name": "Codex",
              "cls": ""
            }
          ],
          "note": ""
        },
        {
          "title": "Deploy & observe",
          "items": [
            {
              "name": "Docker Compose",
              "cls": ""
            },
            {
              "name": "GCP",
              "cls": ""
            },
            {
              "name": "GitHub Actions",
              "cls": ""
            },
            {
              "name": "Vercel",
              "cls": ""
            },
            {
              "name": "Supabase",
              "cls": ""
            },
            {
              "name": "Cloudflare",
              "cls": ""
            },
            {
              "name": "Prometheus",
              "cls": ""
            },
            {
              "name": "Grafana",
              "cls": ""
            },
            {
              "name": "Loki",
              "cls": ""
            },
            {
              "name": "LangSmith",
              "cls": ""
            }
          ],
          "note": ""
        },
        {
          "title": "AI & hardware",
          "items": [
            {
              "name": "PyTorch",
              "cls": ""
            },
            {
              "name": "OpenCV",
              "cls": ""
            },
            {
              "name": "YOLO",
              "cls": ""
            },
            {
              "name": "vLLM",
              "cls": ""
            },
            {
              "name": "Ollama",
              "cls": ""
            },
            {
              "name": "CUDA",
              "cls": ""
            },
            {
              "name": "DGX Spark",
              "cls": ""
            },
            {
              "name": "Jetson Nano",
              "cls": ""
            },
            {
              "name": "Raspberry Pi",
              "cls": ""
            }
          ],
          "note": ""
        },
        {
          "title": "Frontend & other languages",
          "items": [
            {
              "name": "Vue.js",
              "cls": ""
            },
            {
              "name": "React",
              "cls": ""
            },
            {
              "name": "Next.js",
              "cls": ""
            },
            {
              "name": "TypeScript",
              "cls": ""
            },
            {
              "name": "C++",
              "cls": ""
            },
            {
              "name": "Rust (beginner)",
              "cls": ""
            }
          ],
          "note": ""
        }
      ]
    },
    "contact": {
      "eyebrow": "Let's talk",
      "title": "Let's build together.",
      "lede": "Hiring for backend, internal tools, platform, AI engineering or SRE? Looking for a research collaborator? I'd love to hear from you."
    },
    "foot": "Built with the Prism design system"
  },
  "zh": {
    "brand": "李浩廷",
    "navLabel": "主要導覽",
    "skipLabel": "跳到主要內容",
    "menuLabel": "選單",
    "langLabel": "語言",
    "nav": [
      {
        "label": "問題",
        "href": "#mission"
      },
      {
        "label": "歷程",
        "href": "#origin"
      },
      {
        "label": "專長",
        "href": "#product"
      },
      {
        "label": "做事方式",
        "href": "#culture"
      },
      {
        "label": "案例",
        "href": "#cases"
      },
      {
        "label": "生活",
        "href": "#life"
      },
      {
        "label": "聯絡",
        "href": "#contact"
      }
    ],
    "hero": {
      "aria": "自我介紹",
      "idx": "軟體工程師",
      "eyebrow": "台灣 桃園",
      "kicker": "嗨，我是",
      "name": "李浩廷",
      "subName": "Hao-Ting Lee · 叫我 Justin 就好。",
      "a": "我把",
      "em": "真實世界的需求",
      "b": "做成能穩定運作的系統。我的優勢是醫學影像研究背景、能動手的硬體經驗，以及把數字查清楚的習慣。",
      "chips": [
        {
          "label": "可靠系統 × AI",
          "tone": "accent"
        },
        {
          "label": "研究背景",
          "tone": "neutral"
        },
        {
          "label": "硬體與邊緣",
          "tone": "neutral"
        },
        {
          "label": "打造可靠的工具與系統",
          "tone": "neutral"
        }
      ],
      "cta1": "看看我的故事",
      "cta2": "打聲招呼",
      "photoAlt": "李浩廷的半身照，穿白色與深藍拼接襯衫，手托下巴",
      "photoPause": "暫停照片輪播",
      "photoPlay": "繼續照片輪播"
    },
    "facts": {
      "eyebrow": "成長指標",
      "g1": "維運 · LabMonitor",
      "g2": "工程",
      "g3": "研究與成長",
      "l1": "7 台儀器每日最多排程讀數",
      "u2": "輪",
      "l2": "每天取代的人工抄錄",
      "l3": "24 小時裝置健康快照 ok 比例",
      "l4": "2026 年 8 月四項排程工作的成功執行次數",
      "l5": "每次 LabMonitor 部署前把關的自動化測試",
      "l6": "前期成本比替代設備低（NT$2 萬 vs NT$12 萬）",
      "l7": "Relay 以 Rust 改寫的元件 p50 延遲降低（本機量測）",
      "l8": "映像比 python:3.12-slim 小，且已含應用（devops-lab）",
      "l9": "期刊與國際研討會發表",
      "l10": "ICMHI 獎項，其中兩座第一名",
      "u11": "國",
      "l11": "上台發表研究的國家：日本、美國",
      "l12": "實習期間交付的全端系統"
    },
    "mission": {
      "eyebrow": "我要解決的問題",
      "h1": "做出漂亮的 demo 不難，",
      "h2": "讓系統每天穩定運作才難。",
      "lines": [
        "我從研究室出發，用深度學習分析腦部 CT 和細胞顯微影像。",
        "到生技新創實習後，我也開始建置實驗室用的工具，串接相機、感測器和 GPU。",
        "這些經驗讓我的工作從驗證模型，延伸到把工具接進同事的日常流程，",
        "並在系統出狀況時追查原因。"
      ],
      "sign": "浩廷 · 2026 年秋，桃園"
    },
    "origin": {
      "eyebrow": "一路走來",
      "h1": "從研究室，",
      "h2": "走到每天在跑的系統。",
      "items": [
        {
          "when": "2020",
          "stage": "研究",
          "tone": "neutral",
          "title": "在研究室起步",
          "org": "元智大學 資訊工程 學士 → 碩士",
          "a": "研究醫學影像：腦出血定位、冠狀動脈鈣化、循環腫瘤細胞分割。也在這裡管理 Ubuntu 實驗室伺服器、在 A100 上部署 LLM，",
          "s": "第一次對「系統」本身產生興趣",
          "b": "。"
        },
        {
          "when": "2022",
          "stage": "初次維運",
          "tone": "neutral",
          "title": "第一次碰真實的維運",
          "org": "台灣圓點奈米科技 · MIS 實習生",
          "a": "協助管理內部資訊系統與 IT 基礎設施，處理各種臨時狀況。",
          "s": "課本裡的東西，第一次要對真實的人負責。",
          "b": ""
        },
        {
          "when": "2023",
          "stage": "建置",
          "tone": "info",
          "title": "把需求做成系統",
          "org": "Cancerfree Biotech · 軟體工程實習生",
          "a": "研究與產品並行：用 Vue.js 和 FastAPI 做了 4 個以上的全端系統，在 GCP Compute Engine 上用 Docker 運行、以 Uptime Kuma 監控，把 YOLO 放進邊緣裝置。",
          "s": "研究成果也帶到了日本和芝加哥。",
          "b": ""
        },
        {
          "when": "2025",
          "stage": "維運",
          "tone": "success",
          "title": "讓系統每天穩穩地跑",
          "org": "Cancerfree Biotech · 軟體工程師（2025.08 – 2026.12）",
          "a": "把實習時的原型延伸成每天自動運作的系統，也負責它們出問題時的排查與修復。",
          "s": "同時建置並維運多項內部工具",
          "b": "，包括公司化客製的開源 AI 桌面助理、取代付費 SaaS 的實驗室紀錄系統、Shopify 商店後台，以及本地 AI 推論與 PubMed 知識庫檢索流程。"
        },
        {
          "when": "2026 →",
          "stage": "下一步",
          "tone": "accent",
          "title": "做出團隊能依賴的系統",
          "org": "尋找後端、內部工具、平台、AI 工程與 SRE 職位",
          "a": "接下來的重點是深度：",
          "s": "成為能設計、部署並維運可靠軟體與 AI 系統的工程師",
          "b": "，在台灣或海外都可以。這段練習也整理成 2026 iThome 鐵人賽系列《Learning SRE for the AI Era》。"
        }
      ]
    },
    "product": {
      "eyebrow": "我能帶來什麼",
      "h1": "四項專長，",
      "h2": "一位工程師。",
      "lede": "我建置內部工具、維運服務、串接設備，也做應用研究。",
      "items": [
        {
          "cls": "tilt",
          "icon": "layers",
          "tag": "全端系統",
          "name": "Build 建置",
          "desc": "從需求到能用的產品：API、資料庫、驗證，以及人們真正會用的介面。",
          "feats": [
            "FastAPI · React · Next.js · Vue.js · TypeScript",
            "PostgreSQL · Supabase · Neon · pgvector",
            "為實驗室、營運與電商團隊打造內部工具"
          ]
        },
        {
          "cls": "tilt d1",
          "icon": "settings",
          "tag": "部署 · 觀測 · 復原",
          "name": "Run 維運",
          "desc": "上線之後讓系統保持健康：容器、CI、監控、告警，以及修好壞掉的地方。",
          "feats": [
            "Docker · GCP · GitHub Actions · Vercel",
            "Prometheus · Loki · Grafana",
            "約 12 種告警，含確認與再通知"
          ]
        },
        {
          "cls": "tilt d2",
          "icon": "sliders",
          "tag": "硬體串接與邊緣運算",
          "name": "Connect 連接",
          "desc": "把實驗室的攝影機與感測器接入監測系統，在邊緣裝置部署視覺模型，也在 GPU 主機上運行語言模型。",
          "feats": [
            "Raspberry Pi 5 · Jetson Nano · DGX Spark",
            "在邊緣裝置部署 YOLOv8 與 YOLO11",
            "以 vLLM 與 Ollama 提供 LLM 與語音服務"
          ]
        },
        {
          "cls": "tilt d3",
          "icon": "sparkle",
          "tag": "應用 AI 與醫學影像",
          "name": "Research 研究",
          "desc": "我以深度學習分析醫學影像，從研究問題出發，比較方法並設計驗證。",
          "feats": [
            "PyTorch · OpenCV · CTC 分割",
            "Agent 工具、RAG 與 MCP 整合",
            "7 篇發表、3 座 ICMHI 獎項"
          ]
        }
      ]
    },
    "culture": {
      "eyebrow": "我的做事方式",
      "h1": "技能之外，",
      "h2": "這是我做事的方式。",
      "items": [
        {
          "cls": "trait t1",
          "n": "01 / 06",
          "t1": "先理解流程，",
          "t2": "再提出選項",
          "icon": "search",
          "kw": "面對模糊",
          "a": "遇到需求還沒定型時，我先了解同事目前怎麼做，",
          "s": "再查清楚有哪些可行方案，和提出需求的人一起決定要解決哪一步",
          "b": "。",
          "proof": "我把決定整理成介面或功能設計，審查實作計畫，透過測試與 CI 檢查，最後請同事試用。試用如果揭露流程理解有落差，我就回到設計修正。"
        },
        {
          "cls": "trait t2",
          "n": "02 / 06",
          "t1": "走不通，",
          "t2": "就換一條路",
          "icon": "branch",
          "kw": "不戀棧",
          "a": "做 LabMonitor 時，我先訓練模型辨識儀器畫面上的數字。訓練影像太相似，模型的辨識表現不夠穩定，我後來",
          "s": "改用 GPT-4o mini 判讀數字",
          "b": "，讓監測流程先跑起來。",
          "proof": "第二版監測 7 台儀器，每 5 分鐘排程取樣，取代每天 8 輪人工抄錄。"
        },
        {
          "cls": "trait t3",
          "n": "03 / 06",
          "t1": "喜歡摸得到的",
          "t2": "機器",
          "icon": "settings",
          "kw": "硬體",
          "a": "比起只活在雲端的程式，我更享受把東西接到真實世界：",
          "s": "在 Raspberry Pi、Jetson Nano 跑 YOLO，在 DGX Spark、Mac mini 架 LLM 與語音服務",
          "b": "，在學校管 A100 實驗室伺服器。",
          "proof": "Raspberry Pi 5 上 3 個同步迴圈各自獨立監督，一個掛掉不會拖垮其他。"
        },
        {
          "cls": "trait t4",
          "n": "04 / 06",
          "t1": "數字要講清楚，",
          "t2": "邊界也要",
          "icon": "eye",
          "kw": "誠實",
          "a": "我在意數字是怎麼量出來的。做 Relay 的效能比較時，我用 3 次暖機加 30 次交錯量測，並",
          "s": "明確寫下這只是本機結果",
          "b": "；做 devops-lab 時，也把沒解決的掃描器缺口記下來，而不是假裝解決了。",
          "proof": "沒量過的東西，我不寫成成果。"
        },
        {
          "cls": "trait t5",
          "n": "05 / 06",
          "t1": "指揮台教我的",
          "t2": "團隊協作",
          "icon": "audio",
          "kw": "管樂社指揮",
          "a": "2021 年 8 月至 2022 年 7 月擔任元智大學管樂社學生指揮時，我負責選曲、規劃社團行程與排練進度，與指導老師溝通協調，並追蹤演出與比賽的準備狀況。",
          "s": "這段經驗讓我重視及早對齊目標",
          "b": "、確認進度，以及讓每個人清楚接下來的步驟。",
          "proof": "負責 110 學年度全國學生音樂比賽的報名、行政申請與備賽進度追蹤。"
        },
        {
          "cls": "trait t6",
          "n": "06 / 06",
          "t1": "下班了，",
          "t2": "還在動手做",
          "icon": "sparkle",
          "kw": "好奇心",
          "a": "想搞懂一件事，我會直接做一個出來。為了管理自己的開發帳號，我做了",
          "s": "跨平台 CLI 工具 Relay 並發布到 npm",
          "b": "；為了理解交付鏈，我持續維護 devops-lab（本機學習 lab，非正式環境）：把一個小應用走過 Rockcraft chiselled Ubuntu 打包、Trivy 掃描、syft SBOM、cosign 無金鑰簽章，以及 Kubernetes、Terraform 與 GitHub Actions CI。",
          "proof": "也撰寫了 2026 iThome 鐵人賽系列《Learning SRE for the AI Era》。"
        }
      ]
    },
    "cases": {
      "eyebrow": "案例",
      "h1": "工作與",
      "h2": "個人專案。",
      "items": [
        {
          "cls": "rv",
          "title": "LabMonitor",
          "meta": "實驗室儀器監控",
          "text": "從實習時不綁供應商的初版，做到有相機、OCR、感測器與約 12 種告警的第二版，運作期間沒有發生服務中斷。材料成本約 NT$20,000，替代方案約 NT$120,000。",
          "why": "→ Build · Run · Connect",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d1",
          "title": "CF OpenWorker",
          "meta": "內部 AI agent 平台",
          "text": "同事需要能處理機密資料的 AI。我主導把開源桌面 agent 公司化：公司 SSO、內部模型閘道、beta／LTS 雙軌發版與自動更新、網站入口，並開發 7 類 agent 工具，例如長音檔轉錄與需審核的分享。",
          "why": "→ Build · Run · Research",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d2",
          "title": "LabReport",
          "meta": "實驗室紀錄 · 取代 Ragic",
          "text": "我把實驗室原本在付費 SaaS Ragic 的紀錄遷移至自建的內部系統 LabReport，依實驗室流程設計試劑批號、逐管領用、儀器紀錄與表單功能，並以公司 Azure AD 控管存取。第一版試劑領用流程原本包含歸還步驟；經實驗室同事說明試劑管領出後會在多張表單持續扣用，我移除了歸還步驟，將超量扣用改為警告提示，並保留耗盡判定。遷移後，實驗室已取消 4 個 Ragic 訂閱席位。",
          "why": "→ Build",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv",
          "title": "本地 AI 推論",
          "meta": "DGX Spark · Mac mini · vLLM",
          "text": "架設與維運 LLM、語音辨識與影音生成模型，搭配健康檢查，從 GPU 記憶體錯誤自動復原。",
          "why": "→ Run · Connect",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d1",
          "title": "Prometheus VMS",
          "meta": "智慧眼鏡實驗室系統",
          "text": "參與影像管理整合：多路 RTSP 串流、瀏覽器即時觀看、錄影與片段擷取。",
          "why": "→ Build · Connect",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d2",
          "title": "PubBrain",
          "meta": "PubMed 知識層與 RAG",
          "text": "把 2016 到 2026 年的 PubMed 摘要整理成可語意搜尋的知識庫（PostgreSQL + pgvector），用 LangSmith 追蹤 RAG 流程。",
          "why": "→ Build · Research",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv",
          "title": "Eatable",
          "meta": "個人專案 · MCP server",
          "text": "用聊天記錄飲食的 app，自己寫了有 OAuth 保護的 MCP server：約 20 個工具由 app 內 agent 與 Claude 共用，並搭配對應的 Agent Skill。我每天都用 Claude 透過它記錄。",
          "why": "→ 做事方式：下班還在做",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d1",
          "title": "Relay",
          "meta": "個人專案 · npm",
          "text": "管理 Claude Code 憑證快照的跨平台 CLI，寫入加鎖、以原子方式替換檔案。",
          "why": "→ 做事方式：下班還在做",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "rv d2",
          "title": "devops-lab",
          "meta": "學習實驗 · 開源",
          "text": "把一個 FastAPI 應用走完整條交付鏈：使用 Rockcraft 打包 chiselled Ubuntu 映像，透過 GitHub Actions 串接 Trivy 掃描、syft SPDX SBOM 與 cosign 無金鑰簽章驗證，再接上拒絕未簽章映像的強化 Kubernetes 部署、Terraform 管理的監控，以及在 kind 上跑的 e2e CI。僅為本機學習 lab，並非正式環境。",
          "why": "→ Run · 做事方式：邊界講清楚",
          "link": "https://github.com/darkstar1227/devops-lab",
          "linkLabel": "在 GitHub 查看"
        }
      ]
    },
    "press": {
      "eyebrow": "上台與獲獎",
      "h1": "把研究",
      "h2": "講給世界聽。",
      "lede": "我在日本的 ICMHI 報告醫學影像研究，也在芝加哥的 AACR 年會以海報發表循環腫瘤細胞研究。",
      "items": [
        {
          "cls": "tilt",
          "y": "2026-12-04",
          "place": "arXiv · 預印本",
          "title": "加速 YOLO 實例分割的遮罩感知標籤指派，維持逐位元一致",
          "text": "唯一作者為李浩廷（Hao-Ting Lee）。在相同硬體與軟體環境下，裁切視窗法對支援的輸入維持逐位元一致的指派結果。在 RTX 5080、640 px、批次大小 8、混合精度下，重播 COCO 的標籤指派呼叫耗時 1.88 ms，現行 Ultralytics 實作為 3.42 ms。224 px 的小型呼叫則慢 17.5%。逐位元一致的結果僅適用於相同環境。",
          "award": "",
          "link": "https://arxiv.org/abs/2612.06804",
          "linkLabel": "閱讀 arXiv 預印本"
        },
        {
          "cls": "tilt d1",
          "y": "2025",
          "place": "Diagnostics · 期刊",
          "title": "眼部蠕形蟎偵測",
          "text": "共同作者，論文刊登於 Diagnostics 15(24)。",
          "award": "",
          "link": "https://doi.org/10.3390/diagnostics15243204",
          "linkLabel": "閱讀論文"
        },
        {
          "cls": "tilt d2",
          "y": "2025.07",
          "place": "元智大學 · 碩士論文",
          "title": "循環腫瘤細胞影像分割",
          "text": "我的碩士研究聚焦兩個問題：如何在顯微影像中分割循環腫瘤細胞，以及如何以三個時間點的影像判別培養狀態。我比較不同分割架構與裁切尺度，並以病人為單位切分資料進行分層交叉驗證，避免同一病人的影像跨集外洩。論文以 F1 評估分割表現，並以 AUC 評估影像序列分類。指導教授：Dr. Ting-Ying Chien。",
          "award": "",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "tilt d2",
          "y": "2025",
          "place": "ICMHI · 日本",
          "title": "CTC 時間序列影像分割",
          "text": "把碩士研究帶上台：自動分割培養中的循環腫瘤細胞。",
          "award": "碩士組報告 第一名",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "tilt",
          "y": "2025",
          "place": "AACR 年會 · 芝加哥",
          "title": "CTC 類腫瘤體即時監測",
          "text": "我在芝加哥舉行的 AACR Annual Meeting 2025（2025 年 4 月 25 至 30 日）發表第一作者海報（LB109），主題是循環腫瘤細胞（CTC）類腫瘤發展的自動化即時監測。",
          "award": "",
          "link": "https://doi.org/10.1158/1538-7445.AM2025-LB109",
          "linkLabel": "閱讀會議摘要"
        },
        {
          "cls": "tilt d1",
          "y": "2023",
          "place": "ICMHI · 日本",
          "title": "冠狀動脈鈣化偵測",
          "text": "第一作者論文，以深度學習偵測冠狀動脈鈣化。",
          "award": "學生論文競賽 第一名",
          "link": "",
          "linkLabel": ""
        },
        {
          "cls": "tilt",
          "y": "2022",
          "place": "ICMHI · 日本",
          "title": "腦出血位置偵測",
          "text": "第一次在國際研討會上台，用深度學習定位中風患者的腦出血。",
          "award": "Session Best Presenter",
          "link": "",
          "linkLabel": ""
        }
      ]
    },
    "life": {
      "eyebrow": "生活",
      "h1": "工作之外，",
      "h2": "我喜歡和人在一起。",
      "lede": "音樂、雪地和一群好夥伴：履歷放不下的那些我。",
      "items": [
        {
          "cls": "tilt",
          "icon": "audio",
          "kw": "音樂",
          "title": "從長號，到指揮台",
          "a": "我在元智大學管樂社吹長號，並於 2021 年 8 月至 2022 年 7 月擔任學生指揮：負責選曲、安排排練與演出進度、與指導老師協調，也處理 110 學年度全國學生音樂比賽的報名與備賽準備。",
          "ph": "",
          "b": ""
        },
        {
          "cls": "tilt d1",
          "icon": "sparkle",
          "kw": "單板滑雪",
          "title": "每年冬天，北海道十天",
          "a": "單板滑雪是我最喜歡的放空方式。這三年的冬天，我每年都到北海道滑十天左右。",
          "ph": "",
          "b": ""
        },
        {
          "cls": "tilt d2",
          "icon": "user",
          "kw": "團體活動",
          "title": "一群人更好玩",
          "a": "我喜歡參加團體活動，也享受和一群人一起為同一個目標努力。",
          "ph": "",
          "b": ""
        }
      ]
    },
    "roadmap": {
      "eyebrow": "路線圖",
      "h1": "還在探索，",
      "h2": "但方向很清楚。",
      "a": "我不急著替自己貼上一個職稱。接下來三年，我想成為能",
      "s": "設計、部署並維運可靠系統",
      "b": "的工程師，在動手的過程中找到最適合的專長。",
      "writeTag": "2026 iThome 鐵人賽 · AI Engineering",
      "writeTitle": "Learning SRE for the AI Era",
      "writeText": "我的 2026 iThome 鐵人賽系列（AI Engineering 組）。使用 FastAPI、Prometheus、Grafana、Loki、OpenTelemetry 與 LangSmith 搭建 SRE 練習環境，透過故障注入、服務指標（SLI／SLO）與 LLM 追蹤，練習定位與檢視系統問題。",
      "writeLinkIthome": "在 iThome 閱讀系列",
      "writeLink": "GitHub 實作程式碼",
      "writePicksLabel": "精選文章",
      "writePicks": [
        { "day": "Day 04", "t": "什麼是 SRE？可靠性不是零故障", "d": "SRE 用軟體工程方法管理服務可靠性，工作範圍遠超過監控與救火。" },
        { "day": "Day 07", "t": "Technical Success ≠ Semantic Success：AI 系統如何「正常地失敗」？", "d": "HTTP 200、trace 全綠只證明流程跑完，不能證明使用者拿到可用、正確而且安全的答案。" },
        { "day": "Day 14", "t": "SLI、SLO、SLA：先量承諾，再談百分比", "d": "SLI 是量測結果，SLO 是團隊目標，SLA 是對外承諾；混在一起，dashboard 與合約就會各說各話。" },
        { "day": "Day 16", "t": "平均 Latency 為什麼會騙人？請看尾端", "d": "平均值會掩蓋少數非常慢的請求；互動服務要同時看分布與 P50、P95 或 P99。" },
        { "day": "Day 20", "t": "Error Budget 與 Burn Rate：預算用完要真的改變行為", "d": "Error budget 不是故障額度，而是 SLO 留下的可接受風險；burn rate 告訴你會不會太早花光。" },
        { "day": "Day 26", "t": "AI Alerting：一筆幻覺不該叫醒所有人", "d": "AI 告警依影響範圍與可行動性分流；單一品質樣本先進 evaluation 或人工 review，不直接叫醒 on-call。" }
      ],
      "rows": [
        {
          "k": "最感興趣",
          "v": "可靠的後端與 AI 系統、內部工具、基礎設施與維運"
        },
        {
          "k": "也很喜歡",
          "v": "硬體、算力基礎設施、裝置部署與系統整合"
        },
        {
          "k": "沒放下的",
          "v": "生醫 AI 與應用 AI 的自主研究"
        },
        {
          "k": "地點",
          "v": "台灣優先，也歡迎海外機會，可以搬遷"
        },
        {
          "k": "語言",
          "v": "中文母語 · 英文工作溝通（IELTS 6.0）"
        }
      ],
      "stack": [
        {
          "title": "每天在用",
          "items": [
            {
              "name": "Python",
              "cls": "hi"
            },
            {
              "name": "FastAPI",
              "cls": "hi"
            },
            {
              "name": "Docker",
              "cls": "hi"
            },
            {
              "name": "PostgreSQL",
              "cls": "hi"
            },
            {
              "name": "Linux／Ubuntu",
              "cls": ""
            },
            {
              "name": "Claude Code",
              "cls": ""
            },
            {
              "name": "Codex",
              "cls": ""
            }
          ],
          "note": ""
        },
        {
          "title": "部署與觀測",
          "items": [
            {
              "name": "Docker Compose",
              "cls": ""
            },
            {
              "name": "GCP",
              "cls": ""
            },
            {
              "name": "GitHub Actions",
              "cls": ""
            },
            {
              "name": "Vercel",
              "cls": ""
            },
            {
              "name": "Supabase",
              "cls": ""
            },
            {
              "name": "Cloudflare",
              "cls": ""
            },
            {
              "name": "Prometheus",
              "cls": ""
            },
            {
              "name": "Grafana",
              "cls": ""
            },
            {
              "name": "Loki",
              "cls": ""
            },
            {
              "name": "LangSmith",
              "cls": ""
            }
          ],
          "note": ""
        },
        {
          "title": "AI 與硬體",
          "items": [
            {
              "name": "PyTorch",
              "cls": ""
            },
            {
              "name": "OpenCV",
              "cls": ""
            },
            {
              "name": "YOLO",
              "cls": ""
            },
            {
              "name": "vLLM",
              "cls": ""
            },
            {
              "name": "Ollama",
              "cls": ""
            },
            {
              "name": "CUDA",
              "cls": ""
            },
            {
              "name": "DGX Spark",
              "cls": ""
            },
            {
              "name": "Jetson Nano",
              "cls": ""
            },
            {
              "name": "Raspberry Pi",
              "cls": ""
            }
          ],
          "note": ""
        },
        {
          "title": "前端與其他語言",
          "items": [
            {
              "name": "Vue.js",
              "cls": ""
            },
            {
              "name": "React",
              "cls": ""
            },
            {
              "name": "Next.js",
              "cls": ""
            },
            {
              "name": "TypeScript",
              "cls": ""
            },
            {
              "name": "C++",
              "cls": ""
            },
            {
              "name": "Rust（入門）",
              "cls": ""
            }
          ],
          "note": ""
        }
      ]
    },
    "contact": {
      "eyebrow": "聯絡",
      "title": "一起把系統做穩。",
      "lede": "正在找後端、內部工具、平台、AI 工程或 SRE 人才？想找研究夥伴？歡迎寫信給我。"
    },
    "foot": "以 Prism 設計系統建置"
  }
};

export type Lang = keyof typeof I18N;
export type Copy = (typeof I18N)["en"];
