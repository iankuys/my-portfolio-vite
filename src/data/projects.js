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
    "A unified inbox prototype that maps messages to a shared schema and uses platform-specific labels to decide when to draft a reply.",
    ["Agents", "Software"],
    ["Web", "Experiment"],
    "Messaging application · prototype",
    [
      {
        "title": "What survives normalization?",
        "body": [
          "I designed a shared Pydantic model, UnifiedMessage, for an inbox that displays Slack, LinkedIn and WhatsApp conversations. Two adapters illustrate the design. A Slack post carries a channel and workspace, while a WhatsApp text arrives with a phone number and a provider message ID. Both map to the same sender, content and timestamp fields.",
          "The adapter keeps the external ID, optional channel and workspace IDs, and raw payload in PlatformMetadata. That distinction matters when composing a reply. The Slack formatter adds an @mention and checks for a thread, while the WhatsApp formatter passes the text through unchanged.",
          "The Slack adapter supplies five sample posts for development. The WhatsApp adapter maps incoming webhooks and returns an empty list when polled. In an isolated test, a sample text webhook failed validation because the converter omitted the required classification field."
        ]
      },
      {
        "title": "Classification before drafting",
        "body": [
          "The processor handles messages in the received state. It sends the text, subject, platform and a seven-label vocabulary to the classifier. The prompt requests a JSON response from GPT-3.5 Turbo with intent, priority, sentiment, confidence, labels and risk flags.",
          "The classifier discards labels outside that platform’s vocabulary and keeps at most three. The processor writes them to the tags field, marks the message as classified and broadcasts a WebSocket event with a preview of up to 100 characters. It checks whether to request a draft after the broadcast returns."
        ]
      },
      {
        "title": "When does a message qualify for a draft?",
        "figureIndex": 1,
        "body": [
          "The processor skips messages flagged as spam or phishing. Otherwise, a high or urgent priority message qualifies if it carries a business, meeting, question or support tag. A separate Slack rule accepts any priority if the subject contains the uppercase string “DM”.",
          "An offline test passed 4,096 synthetic inputs through the original decision function. Slack and WhatsApp each have seven labels, giving 64 possible sets of zero to three distinct tags per platform. The test paired each set with four priorities, two subject values and all four combinations of the risk flags.",
          "For unflagged, high-priority messages with no subject, 38 of 64 Slack tag sets qualified, compared with 22 of 64 WhatsApp sets. Two Slack labels match the rule, while only one WhatsApp label does."
        ]
      },
      {
        "title": "From a decision to a draft",
        "body": [
          "The Slack example puts “DM” in the channel field and leaves the subject empty. The rule checks the subject, so the example misses the direct-message shortcut. The processor also calls generate_reply, while the archived response agent exposes generate_response. That mismatch sends eligible messages to a fixed fallback response.",
          "The original Next.js interface below uses synthetic conversations and connection states. The prototype broadcasts updates to connected sessions. Per-user delivery, database writes and workflow routing remain unfinished in this processing loop."
        ]
      }
    ],
    [
      "Platform adapters",
      "Common message model",
      "Classification",
      "Reply policy",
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
      thumbnailIndex: 2,
      figures: [
        {
          src: "/projects/evidence/converge-architecture.svg",
          alt: "Slack fixtures and a WhatsApp text webhook target UnifiedMessage. The webhook mapping is incomplete. For valid records, the processor classifies, broadcasts an inbox event and checks draft eligibility.",
          caption: "The adapters preserve provider IDs and conversation context while the inbox reads a common message format.",
        },
        {
          src: "/projects/evidence/converge-rules.svg",
          alt: "Without a risk flag or subject, the high and urgent priority rules accept 38 of 64 Slack tag sets and 22 of 64 WhatsApp sets. A Slack subject containing DM accepts all 64 at each priority. Either risk flag blocks every request.",
          caption: "The test gave each combination equal weight and recorded whether the rule requested a draft. It ran without calling a model or sending messages.",
        },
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
    "A C++ simulator comparing FIFO, earliest deadline first and rate monotonic scheduling across 414 periodic jobs on four POSIX threads.",
    ["Concurrency", "Software"],
    ["Experiment"],
    "Real-time scheduling · controlled experiment",
    [
      {
        title: "Why did T0 miss its deadline?",
        body: [
          "One second into the first trial, T0 released a job that needed 200 ms of work by the two-second mark. Under first in, first out (FIFO), it had to wait for T2 to finish and for T3 to run. T0 finished at 2.905 s, already 905 ms late. Its next job missed too.",
          "Earliest deadline first (EDF) and rate monotonic (RM) both interrupted T2 at the next 100 ms boundary. They chose T0 for different reasons. EDF saw the earliest absolute deadline, while RM saw the shortest period. Both finished the job at 1.202 s."
        ]
      },
      {
        title: "When do the priority rules disagree?",
        figureIndex: 1,
        body: [
          "In the original workload, each job was due when its thread next released work. Across three trials, FIFO missed 6 of 69 deadlines. EDF and RM made the same dispatch choices and met all 69 deadlines each.",
          "I then gave T3 two seconds to finish each job while keeping its six-second period. That changed its urgency under EDF and left its RM priority unchanged. In the first trial, EDF ran T3 immediately after T1 and finished it at 1.70 s. FIFO finished it at 2.71 s and RM at 3.81 s.",
          "With the shorter deadline, FIFO missed 9 of 69 deadlines, RM missed 3 and EDF missed none. RM missed the first T3 job in every trial but met the second one each time."
        ]
      },
      {
        title: "How the dispatcher hands off work",
        figureIndex: 2,
        body: [
          "The original EDF and RM implementations both indexed an empty ready queue. I reproduced the crashes and revised the simulator so a single dispatcher owns the queue. It checks for work before selecting a job, compares deadlines or periods directly and keeps the current job on a priority tie.",
          "A mutex protects the worker selection. The dispatcher signals one worker’s condition variable and waits for that worker to finish a 100 ms quantum. At the next decision, the dispatcher can switch jobs without losing the remaining work. In the first EDF handoff, T2 paused with 700 ms left while T0 ran for two quanta."
        ]
      },
      {
        title: "Workload and measurement",
        body: [
          "T0 through T3 need 200, 500, 1,000 and 1,000 ms of service every 1, 2, 4 and 6 seconds, respectively. Their release pattern repeats every 12 seconds. Each run covers one cycle, with 23 jobs and 10.4 seconds of simulated work on one processor.",
          "The comparison keeps releasing jobs after a miss. The original simulator retired that worker, which would have changed the workload for the rest of the run. I rotated the policy order across three trials per condition and checked all 1,872 dispatch decisions against the jobs ready at each timestamp.",
          "A miss means completion more than 50 ms past the deadline, following the original tolerance. Counting any lateness gave the same totals. The workers simulate service with timed sleeps, so host wake-up delays affect the recorded times. The results describe these two workloads on this simulator."
        ]
      }
    ],
    ["Periodic releases", "Ready queue", "Policy selection", "Worker handoff"],
    {
      tech: ["C++17", "POSIX threads", "Condition variables", "Python", "Matplotlib"],
      sources: [
        {
          label: "Original scheduler on GitHub",
          url: "https://github.com/iankuys/Thread-Scheduling/tree/3cf8d974901b25e56a2bb20857bc4274d49bed03",
          public: true,
        },
      ],
      downloads: [
        {
          label: "Revised simulator, measured traces and analysis scripts (ZIP)",
          url: "/projects/evidence/scheduler-study.zip",
        },
      ],
      yearNote: "The 2023 project supplied the workload. The figures report new runs of the revised simulator.",
      figures: [
        {
          src: "/projects/evidence/scheduler-traces.svg",
          alt: "Four seconds of execution by thread. T0 finishes its second job 905 ms late under FIFO. EDF and RM interrupt T2 and finish T0 before its deadline.",
          caption: "At one second, T0 becomes ready. FIFO keeps T2 running. EDF and RM switch to T0.",
        },
        {
          src: "/projects/evidence/scheduler-deadlines.svg",
          alt: "With T3 due after two seconds, its first job finishes at 2.71 s under FIFO, 1.70 s under EDF and 3.81 s under RM. Across 69 jobs each, the policies miss 9, 0 and 3 deadlines respectively.",
          caption: "The purple bars show when T3 ran. Under RM, two interruptions delayed its first completion until 3.81 s.",
        },
        {
          src: "/projects/evidence/scheduler-dispatch.svg",
          alt: "At 1.002 s EDF selects T0 from three ready jobs. T0 finishes at 1.202 s and T2 resumes with 700 ms of work remaining.",
          caption: "The first EDF handoff in the original workload. The arrows show the worker signals at the switch and return.",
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
    "We built a Raspberry Pi controller that opens the curtains when it sees five fingers. In a replay of our camera test, a mirror image of my open hand counted as four.",
    ["Computer vision", "Embedded systems"],
    ["Hardware", "Web"],
    "Embedded vision · UC Irvine team project",
    [
      {
        title: "Getting five fingers to count",
        body: [
          "The dots in the test shots are on the wrong side of my face. We’d flipped the image going into MediaPipe but drawn the landmarks on the original camera view. I removed that flip on May 10. That fixed the overlay. Would the controller still send the same command if the hand itself were mirrored?",
          "Our controller uses 21 landmarks. For four fingers, it checks whether the fingertip sits above the joint two landmarks back. For the thumb, it checks whether the tip lies to the right of the next joint. That single horizontal comparison makes the count sensitive to a mirror image.",
          "Five fingers tell the curtain to open. A closed fist tells it to close only after an open gesture. Other counts leave the state alone."
        ],
        figureIndex: 4,
      },
      {
        title: "What changed in the replay",
        body: [
          "In a later replay of my recording, the archived detector found a hand in 324 of 331 frames. To isolate the counting rule, the replay script flips the detected coordinates horizontally and feeds both versions to the same controller.",
          "In frame 40, the reflection moved my thumb tip from the right side of its joint to the left. The count dropped from five to four, and the open request disappeared. Across the recording, reflection changed the open decision in 181 frames.",
          "A second rule compares the thumb’s direction with a line across my palm, from the base of my little finger to the base of my index finger. Both directions reverse together. With that change, all 324 pairs gave the same count. That measures consistency on one clip. There were no independent labels to score accuracy."
        ],
      },
      {
        title: "Moving the curtain",
        body: [
          "I connected the motor routines to Flask, moved camera capture into a background thread and added a daily timer. The camera and web buttons call the same Python controller. The timer writes a cron entry that runs a separate script on the Pi.",
          "Replaying a held pose exposed a timing detail. Each of the first 93 frames requested opening because the code checks for five fingers on every pass. The replay logged each call and returned immediately. On the Pi, the camera loop waits for the motor routine to finish, so those 93 requests don’t tell us how many times the curtain moved.",
          "A test with simulated limit switches revealed a difference between the motor routines. The shared controller requested 250 Hz. The scheduled scripts requested 500 Hz at the same 25% duty cycle and reversed the direction bits. I’d route all three inputs through the same driver so each command has one definition."
        ],
        figureIndex: 5,
      },
    ],
    ["Hand landmarks", "Gesture state", "Motor commands", "Limit switches"],
    {
      tech: ["Python", "MediaPipe Hands", "OpenCV", "Flask", "Raspberry Pi", "RPi.GPIO", "CronTab"],
      yearNote: "UC Irvine, March–June 2022. The gesture replay and motor simulations are later tests of the archived code.",
      sources: [
        {
          label: "Team camera test · May 4, 2022",
          url: "https://github.com/iankuys/cv_automated_curtains/commit/1f07d34a13b841e76567b8559a724f8c9dbf460c",
          public: true,
        },
        {
          label: "Five-finger gesture · May 7, 2022",
          url: "https://github.com/iankuys/cv_automated_curtains/commit/014987c4e1f2615daf9d493fe14e439a096f8e02",
          public: true,
        },
        {
          label: "Camera orientation fix · May 10, 2022",
          url: "https://github.com/iankuys/cv_automated_curtains/commit/4a1745cdc3397e2cb41ebd251dd145b37f00f516",
          public: true,
        },
        {
          label: "Archived controller on GitHub",
          url: "https://github.com/iankuys/cv_automated_curtains/tree/00d1affabde50b96d0582cc81353324abf1d830d",
          public: true,
        },
      ],
      downloads: [
        {
          label: "Hand landmarks, replay scripts and simulated motor tests (ZIP)",
          url: "/projects/evidence/curtains-study.zip",
        },
      ],
      thumbnailIndex: 4,
      coverStrip: [1, 2, 3],
      coverCaption: "“Figured out the camera” was the commit message for our team photo on May 4, 2022. Three days later, mine read “got 5 fingers to work!!”",
      figures: [
        {
          src: "/projects/evidence/curtains-team.png",
          alt: "Five teammates crowd around the camera as one holds a hand up to the lens.",
          caption: "Our team’s camera test at UC Irvine, May 4, 2022.",
        },
        {
          src: "/projects/evidence/curtains-frame-40.png",
          alt: "An open hand with the tracking overlay on the other side of the camera frame.",
          caption: "Frame 40 · Five fingers extended",
        },
        {
          src: "/projects/evidence/curtains-frame-210.png",
          alt: "Three fingers raised beside the mirrored hand landmarks.",
          caption: "Frame 210 · Three fingers extended",
        },
        {
          src: "/projects/evidence/curtains-frame-313.png",
          alt: "One index finger raised beside the mirrored hand landmarks.",
          caption: "Frame 313 · One finger extended",
        },
        {
          src: "/projects/evidence/curtains-landmarks.svg",
          alt: "Landmarks from frames 40, 210 and 313 show five, three and one extended fingers. The count drops in steps across 331 frames with seven missing detections.",
          caption: "Hand positions and finger counts from my camera test. The dots mark the three frames shown above.",
        },
        {
          src: "/projects/evidence/curtains-poster.webp",
          alt: "Exploded CAD assembly of the drive belt, pulleys, sliding ring, rod and mounting plate.",
          caption: "Our team’s CAD model shows how the belt pulls a sliding ring along the curtain rod.",
          animation: "/projects/cv-curtains/cv-curtains-2.gif",
          animationLabel: "View original CAD animation",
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
