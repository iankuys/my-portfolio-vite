export const sections = [
  { id: "AI", name: "AI & machine learning" },
  { id: "SY", name: "Systems & embedded" },
  { id: "RS", name: "Research software" },
  { id: "EX", name: "Applications & experiments" },
];
const p = (
  repo,
  slug,
  id,
  year,
  title,
  summary,
  fields,
  media,
  context,
  blocks,
  diagram,
  extra = {},
) => ({
  repo,
  slug,
  id,
  year,
  title,
  summary,
  fields,
  media,
  context,
  blocks,
  diagram,
  section: id.split("-")[0],
  yearNote: `Repository archive established in ${year}.`,
  sources: [
    {
      label: "Source repository",
      url: `https://github.com/iankuys/${repo}`,
      public: ![
        "Inflow",
        "P2PAgent",
        "pdf-analyze-ai",
        "AspireChatApp",
        "Converge",
      ].includes(repo),
    },
  ],
  figures: [
    {
      src: `/projects/diagrams/${slug}.svg`,
      alt: `${title}: ${diagram.join(", then ")}.`,
      caption: `Implementation schematic: ${diagram.join(" → ")}.`,
    },
  ],
  tech: [],
  ...extra,
});
export const projects = [
  p(
    "Inflow",
    "inflow",
    "AI-01",
    2025,
    "Inflow",
    "An AI email workspace combining Gmail ingestion, structured classification, conversation-aware reply drafting, and background workflows with a real-time Next.js inbox.",
    ["Agents", "Software"],
    ["Web", "Data"],
    "AI application · founder & founding engineer",
    [
      {
        "title": "Message ingestion and application state",
        "body": [
          "Inflow connects mailbox data, language-model operations, and a user-facing inbox in a full-stack application. As founder and founding engineer, I built the FastAPI/PostgreSQL backend and Next.js interface, including the classification, reply, and live-update pathways that connect them.",
          "The Gmail service authenticates with stored per-user OAuth credentials and converts provider messages into application records. Parsing extracts headers, decodes message bodies, retains Gmail message and thread identifiers, and records sender, recipient, account, and read state. Keeping provider identity and conversation identity in the stored representation gives later classification and reply operations a common reference point."
        ]
      },
      {
        "title": "Structured classification and custom groups",
        "figureIndex": 1,
        "body": [
          "An invoice can be “Important” in a personal inbox and “Billing” in a company inbox. Inflow sends the message, a threat assessment and both sets of allowed tags to the classifier. A single JSON response returns separate lists of personal and enterprise labels.",
          "Inflow checks each label against the built-in and custom tags for its group, discards unknown tags and resolves the matching group ID. A Pydantic model records the tag, summary, intent, urgency, sentiment, phishing flag, suggested reply and the model’s uncalibrated confidence score.",
          "Users can enable automatic classification for incoming mail. For messages already in the inbox, a separate FastAPI endpoint starts a Temporal batch workflow and returns its ID."
        ]
      },
      {
        "title": "Conversation-aware reply drafting",
        "body": [
          "When a user requests a draft, FastAPI loads the selected email and its primary classification. The reply generator combines these with the requested tone and instructions. A separate context-aware agent can also use earlier messages. It identifies a thread by provider ID or reply reference, falling back to the subject and participants. The context manager caches the last ten messages per user and thread for 24 hours.",
          "That context is an in-process cache, distinct from PostgreSQL email records. The response agent can fall back to a basic generation path if contextual generation fails. The inbox presents generated text as a draft for review, preserving the distinction between receiving a message, classifying it, proposing a reply, and sending one."
        ]
      },
      {
        "title": "Background workflows and dependencies",
        "body": [
          "The Temporal workflow groups messages into batches of up to five. For each message it requests classification, then passes both label sets to a separate save activity. The workflow tracks errors by message ID. Bulk reclassification uses batches of three when groups change, and a feedback workflow connects stored corrections to pattern and confidence updates.",
          "A separate WorkflowExecutor orders steps by their dependencies and makes earlier outputs available to later steps. If a step fails, the executor records where it stopped and which steps finished. Scheduling and custom handlers are partial implementations. The Temporal notification activity logs progress."
        ]
      },
      {
        "title": "Real-time interface and implementation evidence",
        "body": [
          "An authenticated WebSocket route connects inbox sessions to background email synchronization. The Next.js client handles new-email notifications, sync statistics, errors, and connection state, with bounded reconnect attempts and activity messages. This lets the interface react to work that completes after the original HTTP request.",
          "The diagrams follow the archived implementation. The screenshots show the original Next.js inbox, message details and reply controls with synthetic messages and prepared classifications and drafts."
        ]
      }
    ],
    [
      "Gmail ingestion",
      "Classification & context",
      "Background workflows",
      "Inbox & replies",
    ],
    {
      tech: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Temporal",
      "Gmail API",
      "WebSockets"
    ],
      thumbnailIndex: 2,
      figures: [
        {
          "src": "/projects/evidence/inflow-architecture.svg",
          "alt": "FastAPI polls Gmail, stores new messages in PostgreSQL and sends WebSocket updates to the Next.js inbox. Optional classification uses the user’s groups. The reply generator combines the message and its label with tone and instructions.",
          "caption": "New mail triggers a WebSocket update. Drafting starts when the reader requests a reply."
        },
        {
          "src": "/projects/evidence/inflow-classification.svg",
          "alt": "One model response contains personal and enterprise labels. The Temporal batch design groups up to five messages and allows three attempts per activity, with a 120-second classification timeout and a 30-second save timeout.",
          "caption": "The batch design allows up to three attempts per activity. The retry delay starts at one second and doubles after each failure."
        },
        {
          "src": "/projects/evidence/inflow-inbox.webp",
          "alt": "Inflow inbox with classification groups and a selected email.",
          "caption": "Original Inflow interface with synthetic demo messages and classification data."
        },
        {
          "src": "/projects/evidence/inflow-workspace.webp",
          "alt": "Full-width Inflow inbox and message details.",
          "caption": "The original Next.js workspace running locally with sample messages and prepared classifications."
        },
        {
          "src": "/projects/evidence/inflow-reply.webp",
          "alt": "Inflow Smart Reply controls in the original interface.",
          "caption": "Original reply controls with a prepared sample response. This capture does not represent a live model generation."
        }
      ],
    },
  ),
  p(
    "linkedin_agent",
    "linkedin-agent",
    "AI-02",
    2025,
    "LinkedIn Recruitment Agent",
    "A ReAct-style browser agent combining model-selected tools, CDP automation, heuristic candidate scoring, and shared state across a five-stage sourcing workflow.",
    ["Agents", "Software"],
    ["Web", "Experiment"],
    "ReAct agent architecture · Python / AdalFlow",
    [
      {
        "title": "Model control and tool execution",
        "body": [
          "This project explores how a language-model controller can coordinate a recruitment workflow across browser interaction and structured Python tools. A request and job context guide five phases: create a search strategy, search for candidates, extract profiles, evaluate the extracted records, and draft outreach. The phase order and recovery instructions are expressed in the prompt; they guide the controller rather than enforcing a deterministic state machine.",
          "An AdalFlow Agent exposes registered functions for authentication, navigation, strategy creation, search, extraction, evaluation, and outreach. Runner executes a bounded action–observation loop: the model selects a tool, the function performs a concrete operation, and the returned observation informs the next selection. Step history records those actions and observations, providing an inspectable connection between the controller’s choices and the operations that actually ran."
        ]
      },
      {
        "title": "Browser observations and candidate processing",
        "body": [
          "Browser tools communicate with Chrome through a WebSocket client for the Chrome DevTools Protocol. Navigation, DOM queries, and JavaScript evaluation turn live page structure into observations and candidate records. Search tools normalize profile URLs to reduce duplicates, maintain a scored candidate pool, and expose previously collected candidates for later extraction or recovery.",
          "The evaluation tool applies explicit scoring helpers to extracted experience, education, skills, profile completeness, strategic alignment, and communication fields. Strategy-derived weights and bonuses combine these components into scores that can be compared with a configurable threshold. These are implementation-defined heuristics, separate from the model’s tool-selection process. Outreach generation uses an AdalFlow Generator with structured parsing and a fallback message path, producing drafts that can be exported for review."
        ]
      },
      {
        "title": "Separating control feedback from working data",
        "body": [
          "Full strategies, search results, extracted profiles, evaluations, and message drafts remain in a shared in-process WorkflowState. Phase tools generally return compact status, count, and sufficiency summaries to the controller. This avoids repeatedly passing the complete candidate dataset through tool responses while keeping the data available to subsequent Python operations.",
          "A single call to extract_candidate_profiles can cover a batch of URLs. The extractor reads the search results from WorkflowState, visits each selected profile in Chrome and writes the collected records back to memory. The runner receives a summary with extracted and failed counts. The evaluation tool can then read the profiles directly, without asking the model to reproduce them."
        ]
      },
      {
        "title": "Recovery and result assembly",
        "body": [
          "When evaluation produces too few candidates above the threshold, the prompt recommends using the backup pool, expanding the search, or adjusting the threshold. The manager also contains direct-execution fallbacks and can attempt to recover records from tool-step history, the final response, or a targeted profile-extraction retry. Output reconstruction is handled separately from the agent loop so that a controller’s final text is only one possible source of results.",
          "WorkflowState also records phase history and counts. LinkedInWorkflowManager merges extraction and evaluation records into structured output. The state object lasts for one process. JSON exports and reports preserve the results after the process ends."
        ]
      }
    ],
    ["ReAct tool loop", "CDP browser environment", "WorkflowState", "Result assembly"],
    { tech: [
      "Python",
      "AdalFlow",
      "OpenAI API",
      "CDP",
      "WebSockets"
    ],
      yearNote: "Both diagrams follow the archived Python implementation. The sequence shows the order of calls during profile extraction. Vertical spacing does not represent elapsed time.",
      coverIndex: 1,
      figures: [
        {
          "src": "/projects/evidence/linkedin-agent-control-loop.svg",
          "alt": "The AdalFlow agent calls Python tools and receives observations. Browser tools exchange CDP commands and DOM fields with Chrome. WorkflowState holds strategies, matches, profiles, scores and drafts for export.",
          "caption": "Each observation informs the agent’s next tool choice, from searching for profiles to drafting outreach."
        },
        {
          "src": "/projects/evidence/linkedin-agent-extraction.svg",
          "alt": "The extractor reads candidates from WorkflowState, visits each selected URL in Chrome and stores the profiles. The agent receives counts and a success rate. Each stored record includes candidate information, profile data and an extraction timestamp.",
          "caption": "One tool call can process a batch of URLs. The next tool reads the stored profiles directly from WorkflowState."
        },
      ],
    },
  ),
  p(
    "nlp-and-ml-experiments",
    "ml-experiments",
    "AI-03",
    2023,
    "NLP & ML Experiments",
    "Five-class tweet sentiment classification with BERT, an error analysis of a 283-node email decision tree, and linear regression on tabular data.",
    ["Machine learning", "Data analysis"],
    ["Experiment", "Data"],
    "Machine learning studies",
    [
      {
        "title": "Fine-tuning BERT for sentiment",
        "body": [
          "I used bert-base-uncased to classify COVID-related tweets on a five-point scale from extremely negative to extremely positive. WordPiece can split a single word into several tokens. In the example above, “reopen” becomes “re” and “##open”. Each token has an integer ID, and an attention mask marks the padding positions.",
          "The classifier maps the pooled [CLS] representation to five logits. The training loop updates the encoder and classification head together using AdamW, a learning rate of 2 × 10⁻⁵, batches of 32 and three epochs.",
          "After each epoch, the script selects the largest logit and computes mean squared error on the test file using class IDs 0 through 4. A prediction two categories away contributes four times the error of a one-category miss. The archive contains the training code and labeled tweets, but no saved predictions or trained weights."
        ]
      },
      {
        "title": "How much text fits in 100 tokens?",
        "figureIndex": 1,
        "body": [
          "The original script uses random seed 42 to select 32,925 of the 41,157 labeled training tweets. It sets aside the other 8,232 and evaluates on a separate file of 3,798 tweets.",
          "Before padding or truncation, 370 training tweets and 40 test tweets exceeded 100 WordPiece tokens, including [CLS] and [SEP]. That’s about 1.1% of each split. The most common label changes from positive in training to negative in the test set."
        ]
      },
      {
        "title": "Where the email decision tree makes mistakes",
        "figureIndex": 2,
        "body": [
          "The email study used 5,172 records with 3,000 word counts per message. Recreating the 70/30 split with random seed 42 made it possible to trace each email through the saved Graphviz tree. The class counts for the 3,620 training emails matched the export at all 283 nodes.",
          "The tree classified 1,431 of 1,552 held-out emails correctly (92.2%). It missed 61 of 1,097 class 0 emails and 60 of 455 class 1 emails. With nearly equal error counts, the smaller class had more than twice the error rate (13.2% versus 5.6%).",
          "The original preprocessing also one-hot encoded each email’s unique identifier. Seven splits used these identifiers, which can isolate individual training examples. A follow-up experiment would drop that column and measure how much the tree changes."
        ]
      },
      {
        "title": "Regression and error measurement",
        "body": [
          "The regression experiments fit three single-variable models using 205 car records and 768 diabetes records. Two models predict car price from length or width. The third examines the relationship between BMI and blood pressure.",
          "Each model uses an 80/20 split and reports the slope, intercept and training R² alongside test errors measured by MAE, MSE and RMSE. The original Matplotlib figure below shows the spread of car prices around the fitted line for length."
        ]
      }
    ],
    [
      "Text & tabular data",
      "Preprocessing",
      "BERT / trees / regression",
      "Plots & predictions",
    ],
    {
      tech: [
        "Python",
        "PyTorch",
        "Hugging Face Transformers",
        "scikit-learn",
        "pandas",
        "NumPy",
        "Matplotlib",
        "Graphviz"
      ],
      sources: [
        {
          label: "Sentiment training and evaluation code",
          url: "https://github.com/iankuys/nlp-and-ml-experiments/blob/5032e19c0c344621f4616ce6ae5c1cb081a90ed8/main.py#L231-L356",
          public: true,
        },
        {
          label: "Archived Graphviz decision tree",
          url: "https://github.com/iankuys/nlp-and-ml-experiments/blob/5032e19c0c344621f4616ce6ae5c1cb081a90ed8/decision_tree",
          public: true,
        },
        {
          label: "Source repository and datasets",
          url: "https://github.com/iankuys/nlp-and-ml-experiments",
          public: true,
        },
      ],
      yearNote: "The project dates to 2023. Figures 2 and 3 use the archived datasets and decision tree to reconstruct the distributions and test results for this case study. Neither model was retrained.",
      thumbnailIndex: 1,
      figures: [
        {
          "src": "/projects/evidence/ml-bert.svg",
          "alt": "The example splits reopen into re and ##open. The mask excludes two padding tokens. Twelve BERT layers produce a pooled 768-feature representation for five sentiment logits.",
          "caption": "The example shows eight token positions for clarity. The training script allows up to 100, including [CLS] and [SEP]."
        },
        {
          "src": "/projects/evidence/ml-corpus.svg",
          "alt": "Training and test tweets have median lengths of 55 and 59 tokens. Positive is the largest training class at 27.7%. Negative leads the test file at 27.4%.",
          "caption": "Tweet lengths and sentiment labels across 32,925 training examples and 3,798 test examples."
        },
        {
          "src": "/projects/evidence/ml-email-evaluation.svg",
          "alt": "The email tree predicts class 0 for 1,036 of 1,097 true class 0 records and class 1 for 395 of 455 true class 1 records. Median paths take 8 and 18 decisions respectively.",
          "caption": "The matrix shows counts and percentages within each true class. The curves show the share of emails that reach a leaf within a given number of decisions."
        },
        {
          "src": "/projects/evidence/ml-classifier-tree.svg",
          "alt": "The root tests the word enron, followed by splits on ali, http and other features through depth four.",
          "caption": "The first four levels below the root retain the original thresholds, Gini impurity and class counts."
        },
        {
          "src": "/projects/evidence/ml-decision-tree.webp",
          "alt": "The complete archived email-classification decision tree.",
          "caption": "All 283 nodes of the archived email classifier, rendered from the original Graphviz PDF."
        },
        {
          "src": "/projects/evidence/ml-regression.png",
          "alt": "Original car-length versus price scatter plot with its fitted regression line.",
          "caption": "Car length and price with the original least-squares regression line."
        }
      ],
    },
  ),
  p(
    "Converge",
    "converge",
    "AI-07",
    2025,
    "Converge",
    "A unified messaging prototype with typed platform adapters, normalized message records, configurable AI classification, reply drafting, and a real-time inbox.",
    ["Agents", "Software"],
    ["Web", "Experiment"],
    "Messaging application · prototype",
    [
      {
        "title": "A common representation for different platforms",
        "body": [
          "Converge explores how one inbox can represent messages whose original platforms have different identifiers, participants, threads, and capabilities. A typed UnifiedMessage separates shared content from platform-specific metadata. Common fields describe text and HTML, attachments, sender and recipients, timestamps, processing status, priority, sentiment, tags, and reply relationships.",
          "PlatformMetadata retains the external message identifier together with optional thread, channel, and workspace identifiers and the original raw data. Normalization therefore gives the application a shared vocabulary without discarding the information needed to relate a record to its source platform."
        ]
      },
      {
        "title": "Adapter contracts and integration boundaries",
        "body": [
          "BasePlatformAdapter defines asynchronous operations for authentication, fetching and sending messages, read state, conversation discovery, and user lookup, plus platform-specific reply formatting. Fetching returns normalized records, while sending accepts a common request and returns an external message identifier. A processor selects an adapter from a platform connection rather than embedding each provider’s behavior in the inbox.",
          "The repository contains both development adapters and API-oriented integration code. MockAdapter supplies messages and simulated send operations; the selected Slack and WhatsApp development adapters extend that mock behavior. These implementations let the interface and processing pipeline be exercised independently of live provider credentials, while preserving the contract an actual integration must satisfy."
        ]
      },
      {
        "title": "Classification and reply preparation",
        "body": [
          "A universal classification request carries message content, subject, sender context, platform metadata, available labels, and confidence/label-count preferences. Platform-specific label profiles change the available vocabulary for work chat, business messages, or email. Classification returns intent, labels and scores, priority, sentiment, and handling flags in a common result shape.",
          "The processing service skips records that are no longer in the received state, classifies new records, and publishes a classified-message update. Rule checks decide whether to request a draft—for example, a high-priority business message or a Slack direct message—and exclude messages flagged as spam or phishing. The response passes through the adapter’s formatting function before becoming a suggested reply."
        ]
      },
      {
        "title": "Background processing and live presentation",
        "body": [
          "Background asyncio tasks poll adapters for new messages and inspect connection health. The WebSocket manager tracks connections, serializes message updates, and removes disconnected sockets. Its update payload exposes the normalized message identity, content preview, classification, priority, and processing state so the interface can respond to pipeline events.",
          "The Next.js/TypeScript workspace combines platform panels, message filtering, a shared list, and selected-message details. Keeping the interface centered on the normalized record makes the same interaction pattern usable across different message sources. The captured screen runs this original interface with synthetic messages, classifications, and connection states."
        ]
      },
      {
        "title": "Prototype scope and engineering focus",
        "body": [
          "The substantive implementation is the boundary between platform adapters, typed message data, classification, draft preparation, and a unified interface. The processor still marks pathway routing and database persistence as unfinished integration steps; the repository also contains separate pathway schemas and execution scaffolding. Its current message-update method broadcasts across connected sessions, so connection grouping alone should not be interpreted as completed multi-user isolation.",
          "Converge makes those integration boundaries visible: a common data model is useful only when provider-specific behavior, processing state, and user-facing actions remain connected. The prototype provides a concrete setting for inspecting that relationship and the work needed to turn an adapter abstraction into complete integrations."
        ]
      }
    ],
    [
      "Platform adapters",
      "Common message model",
      "Classification & routing",
      "Unified inbox",
    ],
    {
      tech: [
      "Python",
      "FastAPI",
      "Pydantic",
      "asyncio",
      "Next.js",
      "TypeScript",
      "WebSockets"
    ],
      figures: [
        {
          src: "/projects/evidence/converge-messages.jpg",
          alt: "Converge's unified message workspace with platform panels, a message list, and selected message details.",
          caption:
            "Original Next.js interface with synthetic messages, classifications, and platform states.",
        },
      ],
    },
  ),
  p(
    "Thread-Scheduling",
    "thread-scheduling",
    "SY-01",
    2023,
    "Thread Scheduling",
    "A C++ user-space scheduling study of periodic POSIX threads, FIFO/EDF/RM policy logic, and cooperative preemption, with timestamped execution traces.",
    ["Concurrency", "Software"],
    ["Experiment"],
    "Systems study · POSIX threads",
    [
      {
        "title": "Periodic work and scheduling decisions",
        "body": [
          "Thread Scheduling explores how a scheduling decision becomes an actual change in which worker can run. Four POSIX threads represent periodic tasks, each with an identifier, simulated execution time, period, and absolute deadline in a task-control block. Their execution-time/period pairs are 200/1,000, 500/2,000, 1,000/4,000, and 1,000/6,000 milliseconds.",
          "A command-line argument selects the policy, while a shared ready queue holds task identifiers. The scheduler controls permission to perform simulated work inside the application; the host operating system still schedules the underlying pthreads. Keeping those two levels visible makes this a concrete concurrency exercise."
        ]
      },
      {
        "title": "Worker lifecycle and synchronization",
        "body": [
          "On startup, each worker acquires a mutex, enters the ready queue, signals an initialization condition, and waits on its own resume condition. The main thread waits for each initialization signal before starting the scheduling loop. A shared running-thread identifier represents whether the simulated processor is idle.",
          "After a worker finishes an iteration, it releases that processor slot and signals a completion condition protected by a separate mutex. It advances its deadline and sleeps until the next period boundary before rejoining the queue. Completion more than 50 milliseconds beyond its deadline terminates that worker and records a miss. The main loop performs up to 240 scheduling decisions, using a timed condition wait that can wake early when work completes."
        ]
      },
      {
        "title": "Policy selection and cooperative preemption",
        "body": [
          "FIFO checks that the queue is nonempty and the simulated processor is idle, then resumes the worker at the front and removes its queue entry. The EDF helper scans ready tasks for the smallest absolute deadline. The RM helper attempts period-based selection, representing the fixed-priority alternative to EDF’s changing deadlines.",
          "The worker harness also supports cooperative preemption. Work consists of 100-millisecond sleep chunks; between chunks, a worker can observe a preemption request, clear the running slot, requeue itself, and acknowledge the handoff through another condition variable. Resuming continues the interrupted iteration with its remaining chunks. This mechanism exposes the relationship between policy choice, shared state, and signaling."
        ]
      },
      {
        "title": "Recorded behavior and implementation limits",
        "body": [
          "An archived local reproduction compiled the unchanged source with its Makefile. FIFO finished with one recorded deadline miss: thread 0 completed iteration 2 at 2,903 milliseconds against a 2,000-millisecond deadline. The accompanying timeline uses the observed start and completion timestamps from the first six seconds.",
          "EDF logged one preemption before aborting, and RM also aborted on a vector-bounds assertion. Both priority helpers read the ready queue before checking whether it is empty; the RM comparison also mixes period and deadline values. These incomplete runs do not establish a successful comparison of the three algorithms. The source and trace document an inspectable systems exercise, including its remaining defects; sleep-based work and host timing limit any performance interpretation."
        ]
      }
    ],
    [
      "Periodic tasks",
      "FIFO / EDF / RM",
      "Mutexes & conditions",
      "Execution trace",
    ],
    {
      tech: [
      "C++",
      "POSIX threads",
      "Mutexes",
      "Condition variables",
      "Make"
    ],
      figures: [
        {
          src: "/projects/evidence/scheduler-fifo-trace.svg",
          alt: "Observed first-six-second FIFO execution timeline for four worker threads.",
          caption:
            "Observed FIFO trace from one local run of the unchanged simulator. Thread 0 completed iteration 2 at 2,903 ms against a 2,000 ms deadline. Bars use actual log timestamps.",
        },
        {
          src: "/projects/diagrams/thread-scheduling.svg",
          alt: "Periodic tasks connected to policy selection, synchronization and execution logs.",
          caption:
            "Implementation schematic. The policies are present in source; this diagram does not assert successful execution of all three.",
        },
      ],
    },
  ),
  p(
    "cv_automated_curtains",
    "smart-curtains",
    "SY-03",
    2022,
    "Computer Vision Smart Curtains",
    "A Raspberry Pi curtain-control prototype combining MediaPipe hand landmarks, Flask web controls, GPIO motor actuation, and daily CronTab schedules.",
    ["Computer vision", "Embedded systems"],
    ["Hardware", "Web"],
    "UC Irvine project · 2022",
    [
      {
        "title": "From camera input to a physical action",
        "body": [
          "Computer Vision Smart Curtains connects a camera, a browser interface, and scheduled commands to a motorized curtain on a Raspberry Pi. Developed collaboratively at UC Irvine in 2022, the project brings perception, web requests, operating-system scheduling, and GPIO control into one embedded application.",
          "The camera supplies gesture input, the web page provides immediate open and close commands, and time forms configure recurring actions. Each input has a concrete implementation path to the motor, making the project an integration exercise across software and physical hardware."
        ]
      },
      {
        "title": "Landmarks and explicit gesture rules",
        "body": [
          "OpenCV captures camera frames and converts them from BGR to RGB for MediaPipe Hands. A finger-position helper runs one-hand landmark detection, converts normalized landmark coordinates into image pixels, and returns landmark identifiers with their x and y positions.",
          "Gesture decisions use coordinate comparisons over fingertip landmarks 4, 8, 12, 16, and 20. The thumb is counted as extended when its tip lies beyond the adjacent landmark horizontally; each other finger is counted when its tip is above the joint two landmarks earlier. Five extended fingers set the local gesture state to Play and request opening. A subsequent zero-finger detection changes that state to Pause and requests closing. MediaPipe supplies hand estimation; the application adds these gesture-to-action rules."
        ]
      },
      {
        "title": "Camera and web execution",
        "body": [
          "The camera loop starts in a Python background thread before Flask begins serving requests. This lets continuous capture coexist with the browser controls. The page uses jQuery POST requests to the open and close endpoints, which call methods on the same curtain object used by the gesture loop.",
          "Movement calls execute synchronously within their calling thread, so the camera loop waits during a gesture-triggered movement. Manual controls expose opening and closing through the same curtain object. These direct calls make the input-to-actuation path straightforward; coordination between concurrent motor requests remains an integration boundary."
        ]
      },
      {
        "title": "Motor control and daily scheduling",
        "body": [
          "The curtain class sets motor-direction outputs on BCM pins 23 and 24 and drives an enable pin with pulse-width modulation. Its open and close routines apply opposite output states and repeatedly sample two limit-switch inputs. The switch conditions govern how long each movement loop continues.",
          "For scheduled control, Flask splits the submitted time into hour and minute values. Python CronTab adds a daily entry for the Pi user that launches a separate opening or closing script. Scheduling therefore runs through independent processes rather than the live Flask object. The archived scripts use different motor-direction polarity settings from the main application, which is relevant when reproducing the hardware setup."
        ]
      },
      {
        "title": "My contribution and original evidence",
        "body": [
          "I integrated the motor-control routines with the Flask application, implemented the CronTab path and its standalone action scripts, and moved camera capture into a background thread. These contributions are visible in the project’s May 2022 commit history; the hardware and interface were collaborative work.",
          "The portfolio recording preserves the original interface and device demonstration, showing the connection between the web controls, camera-based interaction, and physical prototype. The project’s technical substance is the integration of landmark-based perception, concurrent application tasks, operating-system schedules, and GPIO actuation."
        ]
      }
    ],
    [
      "Camera & web input",
      "Direct motor methods",
      "Daily cron scripts",
      "GPIO hardware"
    ],
    {
      tech: [
      "Python",
      "Flask",
      "OpenCV",
      "MediaPipe Hands",
      "Raspberry Pi",
      "RPi.GPIO",
      "Python CronTab"
    ],
      yearNote:
        "UC Irvine project, March–June 2022, as documented in the original portfolio.",
      figures: [
        {
          src: "/projects/evidence/curtains-poster.webp",
          alt: "Original smart-curtain interface and hardware demonstration.",
          caption:
            "Original project demonstration of the web interface and curtain hardware.",
          animation: "/projects/cv-curtains/cv-curtains-2.gif",
        },
        {
          src: "/projects/diagrams/smart-curtains.svg",
          alt: "Conceptual schematic of camera, web, and scheduled curtain-control inputs.",
          caption: "Conceptual control schematic. Camera and web inputs use direct motor methods; scheduled actions run as separate cron scripts.",
        },
      ],
    },
  ),
  p(
    "KLAB-UCI/pyseg",
    "manual-segmentation",
    "RS-01",
    2022,
    "PySeg",
    "A deep-learning platform for cardiac MRI segmentation, contour refinement, ventricular measurements, and 3D visualization.",
    [
      "Computer vision",
      "Scientific software"
    ],
    [
      "Web",
      "Data"
    ],
    "KLAB · deep learning for cardiac imaging",
    [
      {
        "title": "Cardiac imaging workflow",
        "body": [
          "Cardiac MRI datasets contain image slices at multiple phases of the heartbeat. Analyzing ventricular function requires relating boundaries within a slice to anatomy across neighboring slices and changes across phases. Developed at KLAB, PySeg connects automatic left- and right-ventricular segmentation with visual inspection, manual correction, and measurements in one browser workspace.",
          "The application preserves a dataset’s phase and slice organization as DICOM images move through upload, segmentation, and review. Researchers can select a phase, compare slices, pin images for inspection, and view ventricular contours over the original MRI. Predictions become working research data that can be checked and refined before interpreting the resulting measurements."
        ]
      },
      {
        "title": "Model inference and asynchronous processing",
        "body": [
          "The TensorFlow/Keras backend reconstructs fully convolutional networks and loads trained weights for ventricular contours. Its model path accepts 128 × 128 grayscale images, applies mean–variance normalization, and combines convolutional features at several resolutions with transposed-convolution upsampling and intermediate score-map fusion. A sigmoid output produces a per-pixel mask; inference processes slices in batches rather than making an independent model call for every image.",
          "FastAPI exposes the application API, while Celery workers handle the longer segmentation work. Task records connect background jobs to pending, started, successful, and failed states in the interface. The frontend polls task progress and stops polling when a terminal state arrives, so the user can follow computation without keeping the model execution inside an interactive page request."
        ]
      },
      {
        "title": "Contours, measurements, and 3D geometry",
        "body": [
          "The Vue/TypeScript interface uses Fabric.js to draw ventricular boundaries as connected line segments with draggable vertices. Users can move points, insert or remove vertices, and pan or zoom the image. Canvas coordinates are transformed back into mask coordinates before updates enter Pinia state and are sent to the backend, keeping the displayed editing scale separate from the stored contour.",
          "The analysis utilities compute polygon area with the shoelace formula and convert pixel area using DICOM pixel spacing. Ventricular volume is estimated between adjacent slices using their areas and physical separation, then plotted across cardiac phases. The team’s Three.js viewer places contour vertices at their slice locations and constructs separate convex ventricular geometries with ConvexGeometry; OrbitControls supports rotating the view. This is an interactive geometric view of the segmentation, whose convex construction is a useful boundary when interpreting anatomical shape."
        ]
      },
      {
        "title": "My contribution and research context",
        "body": [
          "Within the KLAB team, I developed MRI canvas overlays, mask-outline and manual contour-editing tools, and task-queue and progress interfaces. I also worked on Pinia state and backend task-response handling, connecting asynchronous segmentation jobs to the review workspace. My contribution centered on the research interface and application infrastructure within the lab’s broader model and visualization platform.",
          "The result is a workflow in which model output, editable geometry, application state, and quantitative views remain connected. The figures preserve the team’s original application documentation and show how these parts come together during image review."
        ]
      }
    ],
    [
      "DICOM upload",
      "Neural-network segmentation",
      "Contour refinement",
      "Ventricular analysis & 3D"
    ],
    {
      "tech": [
      "Python",
      "TensorFlow",
      "Keras",
      "Vue",
      "TypeScript",
      "Pinia",
      "Fabric.js",
      "Three.js",
      "FastAPI",
      "Celery",
      "PostgreSQL",
      "RabbitMQ",
      "AWS"
    ],
      "sources": [
        {
          "label": "KLAB-UCI organization",
          "url": "https://github.com/KLAB-UCI",
          "public": true
        },
        {
          "label": "PySeg frontend",
          "url": "https://github.com/KLAB-UCI/pyseg-frontend",
          "public": false
        },
        {
          "label": "PySeg backend",
          "url": "https://github.com/KLAB-UCI/pyseg",
          "public": false
        }
      ],
      "yearNote": "KLAB collaborative research platform. The figures are the team’s original application documentation; platform repositories are currently private.",
      "figures": [
        {
          "src": "/projects/evidence/pyseg-manual-poster.webp",
          "alt": "A cardiac MRI slice in PySeg with editable ventricular contours and vertex handles.",
          "caption": "Cardiac MRI segmentation with editable ventricular contours in PySeg."
        },
        {
          "src": "/projects/evidence/pyseg-ventricles.webp",
          "alt": "Red and green 3D ventricular geometry in the original PySeg viewer.",
          "caption": "Left- and right-ventricular geometry in KLAB’s original PySeg workspace, cropped to the 3D viewer."
        },
        {
          "src": "/projects/evidence/pyseg-features-poster.webp",
          "alt": "PySeg’s phase selector, ventricular 3D viewer, measurements, and MRI slice panels.",
          "caption": "Original platform feature demonstration: reviewing phases, rotating the ventricular view, and inspecting measurement plots. Cropped below the application header.",
          "video": "/projects/evidence/pyseg-platform-features.mp4"
        },
        {
          "src": "/projects/evidence/pyseg-volume-phases.webp",
          "alt": "Left- and right-ventricular volume curves across cardiac phases in the original PySeg demonstration.",
          "caption": "Volume-over-phase chart excerpt from the original PySeg application demo. These are archived demonstration values."
        },
        {
          "src": "/projects/evidence/pyseg-workspace.webp",
          "alt": "The original KLAB PySeg workspace with phase controls, measurements, 3D ventricles, and pinned MRI slices.",
          "caption": "KLAB’s PySeg workspace, combining MRI slice review, ventricular measurements, and 3D visualization."
        }
      ]
    },
  ),
  p(
    "tissue-repo-discovery",
    "tissue-cohort-discovery",
    "RS-02",
    2023,
    "Tissue Cohort Discovery",
    "An R Shiny research tool connecting REDCap reports to reactive cohort selection, record-ID joins, distribution plots, and CSV export.",
    ["Scientific software", "Data analysis"],
    ["Web", "Data"],
    "UCI MIND · research software",
    [
      {
        "title": "Cohort discovery for tissue research",
        "body": [
          "At UCI MIND, I built an R Shiny application connected to the tissue repository’s REDCap records. The application brings cohort selection, summary statistics, and export into one research interface: users can choose demographic, diagnostic, and specimen-related criteria, inspect the resulting records, and carry the selected identifiers into subsequent repository work.",
          "The interface exposes age at death, sex, race, ethnicity, case year, neuropathological diagnosis, APOE, UDS primary diagnosis, and UDS syndrome. Optional ranges cover postmortem interval, CSF, plasma, serum, CDR, and CDR sum."
        ]
      },
      {
        "title": "From REDCap reports to query controls",
        "body": [
          "A data-access function sends a form-encoded POST request to a configured REDCap report. CSV output initializes the interface’s available values, while JSON records feed the server’s selection functions. The application therefore builds much of its query vocabulary from the repository report rather than requiring users to enter database field values manually.",
          "The control-building code derives categorical choices and numeric ranges from report columns. It presents blank sex and race values as Unknown, groups ages of 90 and above under a 90+ choice, and removes blank or N/A entries from several range controls. These transformations connect the report’s stored representation to the values shown in the interface."
        ]
      },
      {
        "title": "Reactive selection and record joins",
        "body": [
          "Each criterion has a Shiny reactive function that reads the relevant controls, selects matching report records, and returns a small table keyed by record_id. Numeric criteria use interval comparisons; categorical criteria use membership checks. Neuropathological diagnosis handling also splits comma-separated codes before checking selected values.",
          "A combined-cohort reactive expression collects non-empty criterion tables and repeatedly merges them on record_id. This makes identity the link between demographic, clinical, and specimen selections while retaining the selected fields in the merged table. Alongside that table, the function constructs a readable description of the contributing criteria. Individual count outputs let users inspect matches before examining the combined result."
        ]
      },
      {
        "title": "Distributions and export",
        "body": [
          "The combined-cohort table drives its record count, criteria description, ggplot2 distribution, and CSV download handler. Its plot chooses case year when that column is available, with race and sex as fallback categories. Separately enabled views summarize the selected age interval and case-year range before the criteria are joined, giving context for the combined cohort.",
          "The export handler writes the merged cohort table to a date-stamped CSV. That preserves record_id and the included criterion fields, connecting visual exploration to concrete records that can be identified in the repository."
        ]
      },
      {
        "title": "Research workflow and demonstration",
        "body": [
          "The engineering focus is the connection between a research data source, reactive query state, and interpretable outputs. Controls, per-criterion counts, a shared cohort table, and export make the selection process visible within the application. The portfolio captures run the original interface against 280 synthetic demonstration records; the displayed values are separate from the repository’s participant data."
        ]
      }
    ],
    [
      "Repository records",
      "Reactive cohort filters",
      "Distributions",
      "Identifier export",
    ],
    {
      tech: [
      "R",
      "Shiny",
      "REDCap API",
      "ggplot2",
      "tidyverse",
      "data.table",
      "shinyWidgets"
    ],
      figures: [
        {
          src: "/projects/evidence/tissue-cohort-selection.jpg",
          alt: "The original Tissue Repository Discovery interface with cohort filters and a case-year distribution for synthetic records.",
          caption:
            "Original R Shiny interface running on synthetic records, with a selected cohort and its case-year distribution.",
        },
        {
          src: "/projects/evidence/tissue-distributions.jpg",
          alt: "Common-cohort and overall-age distribution plots in the original Shiny interface.",
          caption:
            "Cohort and age distributions computed by the original Shiny server using local synthetic records.",
        },
      ],
    },
  ),
  p(
    "poker",
    "poker",
    "EX-01",
    2022,
    "Online Poker",
    "A C11 multiplayer game built directly on POSIX TCP sockets, with a binary state protocol, pthread coordination, and a GTK/Cairo client.",
    ["Networking", "Concurrency", "Software"],
    ["Desktop"],
    "Socket programming · concurrent multiplayer systems",
    [
      {
        "title": "From poker rules to a networked application",
        "body": [
          "Online Poker implements a multiplayer Texas Hold’em session using C, POSIX TCP sockets, and a native desktop interface. The source separates deck operations, betting and hand evaluation, client presentation, and server connections. Its game-state structure represents the current stage, player actions and balances, pot, amount to call, player turn, community cards, and shuffled deck.",
          "Explicit stage values represent preflop, flop, turn, river, and the winning state. GTK 2 supplies buttons and other input widgets; Cairo draws cards, player information, balances, turn highlights, and the table. This connects rule transitions to both a visual state and a state that can be exchanged between processes."
        ]
      },
      {
        "title": "Connection lifecycle and binary protocol",
        "body": [
          "The server creates an IPv4 stream socket, binds a port, listens, and accepts connections. Each accepted player receives an integer ID and a dedicated pthread. Player zero acts as host: it initializes the deck, deals cards, sets the player count and balances, and sends the initial GAMESTATE. The server waits for the configured players before distributing that snapshot.",
          "Two packet types distinguish publishing an update from requesting the current state. An update carries the client’s GAMESTATE; a request returns the server’s shared snapshot. The implementation writes C enums and structures directly to TCP, making its in-memory representation the wire format. This keeps serialization direct and assumes compatible type sizes, structure layout, and byte order between peers."
        ]
      },
      {
        "title": "Concurrency, polling, and move application",
        "body": [
          "A mutex serializes access to the server’s shared snapshot. During active play, each client uses a background network thread to request fresh state at roughly 100 ms intervals, while GTK processes input and redraws the interface. Local input handlers check whose turn it is, record actions such as fold, call, check, or raise, and run game logic before publishing the resulting state.",
          "The server coordinates shared snapshots while each client applies the game rules before publication. The GTK interface checks turn ownership, translates actions into changes to bids, balances, and the pot, and advances betting stages when a round completes. Network synchronization and rule execution are therefore separate responsibilities within the application."
        ]
      },
      {
        "title": "Representation and systems trade-offs",
        "body": [
          "Full-state snapshots include the deck and players’ cards. The interface hides opponents’ hands until the appropriate stage, while the protocol assumes cooperative peers. Enforcing private-card visibility or validating every move centrally would require a different server/protocol boundary. This makes the project’s trust model a concrete part of its systems design.",
          "Developed collaboratively as systems coursework, it brings connection setup, binary communication, thread coordination, game rules, and rendering into one application. The original screenshots document its client interface. The actual C11/GTK 2 build and archived source provide a concrete case study of how representation, synchronization, and presentation interact in a multiplayer program."
        ]
      }
    ],
    ["POSIX TCP sockets", "Binary state protocol", "pthreads & shared state", "GTK / Cairo client"],
    {
      tech: [
      "C11",
      "POSIX sockets",
      "TCP",
      "pthreads",
      "GTK 2",
      "Cairo"
    ],
      yearNote:
        "Collaborative project originally dated 2022; the current source repository is a later fork. Implementation details follow the C11/GTK 2 build and source code.",
      figures: [
        {
          src: "/projects/poker-game/poker-game.png",
          alt: "Original poker client displaying a preflop round, player balances, cards, and betting controls.",
          caption: "Original multiplayer client during a preflop betting round.",
        },
        {
          src: "/projects/evidence/poker-clients.webp",
          alt: "Two original poker clients showing the same community cards, pot, and completed round from different player views.",
          caption: "Two clients displaying a shared round with different player hands. Cropped from the original project screenshot to the application windows.",
        },
      ],
    },
  ),
  p(
    "Space-Hell",
    "space-hell",
    "EX-02",
    2021,
    "Space Hell",
    "A C++/SFML bullet-hell simulation with vector-based projectile dynamics, hitbox collision detection, and state-driven enemy waves.",
    ["Software"],
    ["Desktop"],
    "Interactive simulation · C++ / SFML",
    [
      {
        "title": "Coordinating an interactive simulation",
        "body": [
          "Space Hell is a two-dimensional bullet-hell game built in C++ with SFML. Its main engineering problem is coordinating player input, moving enemies, many projectiles, collision response, and encounter progression inside a responsive visual loop. The Game class owns collections of enemies, player bullets, enemy bullets, and upgrades, along with the current wave, score, combo, and boss state.",
          "The run loop processes window events, measures elapsed time, updates the game while the player remains alive, and renders the scene. Update routines handle mouse position, player control, enemy behavior, projectile movement, collisions, upgrade timers, and interface values. SFML supplies the window, graphics, input, and audio; the C++ logic defines how those resources participate in the game."
        ]
      },
      {
        "title": "Projectile geometry and reusable patterns",
        "body": [
          "Aimed fire begins with the displacement from an enemy to the player, normalized into a direction vector. An atan2-derived angle orients the enemy sprite. The spread routine rotates the aim vector in both directions using sine and cosine, producing a center shot and two angled shots whose separation is controlled by a pattern parameter.",
          "Radial fire generates twelve direction vectors at 30-degree intervals around a circle. Sequential wave fire retains a base aim direction and uses a shot counter to sweep through angular offsets. Cluster shots retain a target position and can burst into a radial pattern. These routines reuse a small set of geometric operations while varying texture, hitbox, projectile type, origin, speed, and angular offset."
        ]
      },
      {
        "title": "Collision events and entity lifetimes",
        "body": [
          "Rectangular hitbox intersections detect contacts between player bullets and enemies, enemy bullets and the player, and the player and enemies. A hit can remove a projectile, reduce health, increase score, destroy an enemy, or trigger an upgrade drop. Enemy destruction increases the combo multiplier; damage to the player resets it and starts a temporary invulnerability interval.",
          "Projectiles and enemies are stored in STL vectors and removed as their lifetimes end. Collision code therefore connects geometry to discrete state changes and collection updates. Direct intersection checks iterate over the relevant entity collections, so active entity counts determine how much pairwise collision work is performed during an update."
        ]
      },
      {
        "title": "Wave progression and timing",
        "body": [
          "A current-wave switch dispatches ten staged wave routines followed by a boss encounter. Enemy types select different movement and firing behavior, while boss pattern routines change attacks and firing rates with boss state. Encounter sequencing and projectile construction are distinct parts of the code, allowing a common firing primitive to appear in different waves.",
          "Timing combines measured elapsed time for upgrade lifetimes with counters advanced by individual updates for other mechanics, including player invulnerability. The archived gameplay recording shows the interaction of these systems in motion. As a collaborative game project, Space Hell brings interactive geometry, event-driven state changes, and resource and entity management into one interactive application."
        ]
      }
    ],
    ["Input & entity state", "Projectile geometry", "Collision events", "Progression & rendering"],
    {
      tech: [
      "C++",
      "SFML",
      "STL"
    ],
      yearNote: "Collaborative C++/SFML game project, originally developed in 2021.",
      figures: [
        {
          src: "/projects/evidence/space-hell-gameplay.webp",
          alt: "Space Hell gameplay with the player ship, enemy ships, colored projectile patterns, and score display.",
          caption: "Gameplay frame from the original Space Hell recording, showing enemy ships and projectile patterns.",
          video: "/projects/evidence/space-hell.mp4",
        },
      ],
    },
  ),
];
export const featuredSlugs = [
  "manual-segmentation",
  "tissue-cohort-discovery",
  "inflow",
  "linkedin-agent",
  "thread-scheduling",
  "ml-experiments",
];
export const fieldNames = [...new Set(projects.flatMap((p) => p.fields))];
export const mediumNames = [...new Set(projects.flatMap((p) => p.media))];
