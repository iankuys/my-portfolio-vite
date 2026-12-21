export const sections = [
  { id: "AI", slug: "ai", shortName: "AI & ML", name: "AI & machine learning" },
  { id: "SY", slug: "systems", shortName: "Systems", name: "Systems & embedded" },
  { id: "RS", slug: "research", shortName: "Research", name: "Research software" },
  { id: "EX", slug: "applications", shortName: "Applications", name: "Applications & experiments" },
];
const p = (
  repo,
  slug,
  id,
  year,
  title,
  summary,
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
    "At UC Irvine’s KLAB, I built tools to review and edit the contours that PySeg’s neural networks predict for the left and right ventricles in cardiac MRI scans.",
    "Kheradvar Research Group · UC Irvine",
    [
      {
        title: "Editing a contour",
        body: [
          "Each cyan point in the MRI editor is a vertex. Dragging one moves two connected edges. A double-click on an edge inserts a point, and a double-click on a point removes it.",
          "One bug I fixed could distort the outline when someone added a point. My code was comparing a vertex object with a numeric ID. Comparing the two IDs instead kept the points in order around the contour.",
          "Switch between the original frames of slice 8 to see how moving the red outline changes the area of the right ventricle (RV).",
        ],
        comparison: {
          indices: [2, 3],
          crop: "mri",
          label: "Compare the right ventricular contour on slice 8",
          caption: "KLAB’s demo, slice 8. The area is rounded to the nearest square millimeter. Select the image for the full editor.",
        },
      },
      {
        title: "From a slice to a 3D view",
        body: [
          "A contour belongs to one slice at one phase of the heartbeat. The editor maps the points from the Fabric.js canvas back to mask coordinates before saving them. That keeps the outline aligned with the image when a researcher changes the display scale.",
          "Researchers can pin slices to compare the outlines at different depths. For the selected phase, the team’s Three.js viewer places the points at their slice locations and builds a separate convex hull for each ventricle. This makes the shapes easy to rotate and inspect, though the hull bridges any inward curves.",
        ],
        figureIndex: 4,
      },
      {
        title: "Measuring volume across phases",
        body: [
          "PySeg calculates volume directly from the contours. It uses the shoelace formula to find each polygon’s area in pixels, then multiplies by the two DICOM pixel spacings to get square millimeters.",
          "PySeg treats the space between neighboring slices as a truncated cone. The two areas and the distance between slices determine its volume. It sums those estimates for each ventricle and repeats the calculation across phases. The 3D display and the volume calculation use the same points, but the measurements never pass through the convex hull.",
        ],
        figureIndex: 6,
      },
      {
        title: "How a study reaches the editor",
        body: [
          "After a DICOM upload, Celery workers run the lab’s trained fully convolutional networks in batches. The TensorFlow models normalize 128 × 128 grayscale images by their mean and standard deviation. Transposed convolutions upsample the score maps, combining features at several resolutions before a sigmoid produces a per-pixel mask.",
          "I worked on the mask outlines, MRI overlays and editing tools, as well as the task queue that connects background processing to the review workspace. I updated the FastAPI task responses and used Pinia to share progress across the Vue interface. Each active task card checks for an update every 1.5 seconds and stops on success, failure or removal from the page.",
        ],
      },
    ],
    ["DICOM upload", "Neural-network segmentation", "Contour refinement", "Ventricular analysis & 3D"],
    {
      tech: [
        "Python", "TensorFlow", "Keras", "Vue", "TypeScript", "Pinia", "Fabric.js",
        "Three.js", "FastAPI", "Celery", "PostgreSQL", "RabbitMQ", "AWS",
      ],
      sources: [
        { label: "KLAB-UCI organization", url: "https://github.com/KLAB-UCI", public: true },
        { label: "PySeg frontend", url: "https://github.com/KLAB-UCI/pyseg-frontend", public: false },
        { label: "PySeg backend", url: "https://github.com/KLAB-UCI/pyseg", public: false },
      ],
      yearNote: "PySeg is a collaborative KLAB project. The lab developed the segmentation models and 3D viewer. All images and example measurements come from the team’s original application demos.",
      coverStrip: [1],
      coverCaption: "A single MRI slice and a 3D view across slices. Green marks the left ventricle and red marks the right.",
      figures: [
        {
          src: "/projects/evidence/pyseg-manual-poster.webp",
          alt: "Cardiac MRI slice with cyan control points along the green and red ventricular contours.",
          caption: "Editable ventricular contours on a cardiac MRI slice.",
        },
        {
          src: "/projects/evidence/pyseg-ventricles.webp",
          alt: "The green left ventricle and red right ventricle in PySeg’s 3D viewer.",
          caption: "The 3D viewer joins contours from multiple slices into two ventricular surfaces.",
        },
        {
          src: "/projects/evidence/pyseg-edit-before.webp",
          alt: "Before editing slice 8, the red contour has a small outward step on its left edge.",
          caption: "Slice 8 before editing. The right ventricular area reads 2,243 mm².",
          label: "Before edit",
          readout: "RV area · 2,243 mm²",
        },
        {
          src: "/projects/evidence/pyseg-edit-after.webp",
          alt: "After editing slice 8, the red outline follows a narrower path. The green contour is unchanged.",
          caption: "Slice 8 after editing. The right ventricular area reads 1,893 mm².",
          label: "After edit",
          readout: "RV area · 1,893 mm²",
        },
        {
          src: "/projects/evidence/pyseg-workspace.webp",
          alt: "Five pinned MRI slices below ventricular measurements, phase controls and a 3D view.",
          caption: "Five slices pinned for comparison at phase 1 in the PySeg workspace.",
        },
        {
          src: "/projects/evidence/pyseg-features-poster.webp",
          alt: "A rotated view of the red and green ventricular surfaces beside the phase selector in PySeg.",
          caption: "Another angle in the 3D viewer from KLAB’s platform demo.",
          video: "/projects/evidence/pyseg-platform-features.mp4",
        },
        {
          src: "/projects/evidence/pyseg-volume-phases.webp",
          alt: "A blue left ventricular volume curve and a pink right ventricular volume curve dip near the middle of the phase sequence and rise again.",
          caption: "Volume by phase in the demo dataset. The chart uses blue for the left ventricle and pink for the right.",
          wide: true,
        },
      ],
    },
  ),
  p(
    "tissue-repo-discovery",
    "tissue-cohort-discovery",
    "RS-02",
    2023,
    "Tissue Cohort Discovery",
    "At UCI MIND, I built an R Shiny app that lets researchers filter REDCap reports and export tissue repository records that meet a study’s criteria.",
    "UCI MIND · research software",
    [
      {
        title: "Which records match both filters?",
        body: [
          "Of 280 synthetic records, 113 had an age at death of 81–89 and 145 listed sex as female. The two groups shared 54 record IDs.",
          "Toggle either filter to compare four exports from the original app on a fixed scale.",
        ],
        cohorts: {
          all: {
            counts: [14, 8, 15, 24, 18, 33, 33, 42, 38, 55],
            url: "/projects/evidence/tissue-synthetic-all.csv",
          },
          age: {
            counts: [5, 3, 7, 10, 8, 13, 15, 15, 13, 24],
            url: "/projects/evidence/tissue-synthetic-age.csv",
          },
          female: {
            counts: [4, 2, 7, 18, 6, 18, 17, 26, 21, 26],
            url: "/projects/evidence/tissue-synthetic-female.csv",
          },
          both: {
            counts: [1, 1, 3, 8, 2, 6, 7, 8, 8, 10],
            url: "/projects/evidence/tissue-synthetic-both.csv",
          },
        },
      },
      {
        title: "From a REDCap report to a cohort",
        body: [
          "A researcher might need records with a particular neuropathological diagnosis, a short postmortem interval and enough stored plasma for a study. I built the controls from the report’s CSV columns so the choices reflect the values in the repository. The app reads the same report as JSON when it evaluates a query.",
          "I wrote a reactive expression for each filter. It returns the matching record IDs alongside the field it tested. The age filter includes both endpoints. The diagnosis filter first splits a record’s comma-separated codes so a single diagnosis can match a record with several codes.",
          "The server combines nonempty result tables with successive inner joins on record_id, keeping the IDs they share. The joined table supplies the count, the ggplot2 chart and the CSV download. I checked all four exports against the synthetic input, comparing individual IDs and the counts for each year.",
        ],
      },
      {
        title: "What happens at age 80?",
        body: [
          "The age chart counts records before applying the other filters. Its bars add up to 280 in the demo, where no age falls exactly on a decade boundary.",
          "I changed one age from 78 to 80 in a separate test. The bars now summed to 281 because the 70–80 and 80–90 bands both included 80.",
          "I repeated the count in R with each band including its lower endpoint and excluding its upper one. Age 80 landed in just the second band, and the total returned to 280.",
        ],
        figureIndex: 1,
      },
    ],
    ["REDCap report", "Reactive filters", "Join on record_id", "Cohort export"],
    {
      tech: ["R", "Shiny", "REDCap API", "ggplot2", "data.table", "shinyWidgets"],
      figures: [
        {
          src: "/projects/evidence/tissue-shiny.webp",
          thumbnailSrc: "/projects/evidence/tissue-preview.webp",
          alt: "The Shiny app with ages 81 to 89 and Female selected. The case-year chart shows 54 matches across 2014 to 2023.",
          caption: "Ages 81–89 and sex recorded as female. The Shiny app returns 54 of 280 synthetic records.",
        },
        {
          src: "/projects/evidence/tissue-age-bands.webp",
          alt: "Age distribution for 280 synthetic records. The largest band, 80 to 90, contains 113 records.",
          caption: "The original ggplot2 age chart before the boundary test. The 80–90 band contains 113 synthetic records.",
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
    "We built Texas Hold’em in C over POSIX TCP sockets. In a local replay, batching two writes cut the median delay by 42 ms at the server and less than 1 ms at the other client.",
    "Network programming · team project",
    [
      {
        title: "How long does a move take to reach the other seat?",
        body: [
          "I ran two GTK clients and a threaded server on the same machine. In our original protocol, a client makes two write calls for each move. It sends a 4-byte message type followed by a 1,260-byte copy of the game state. I tested a second version that passes both buffers to writev in one system call.",
          "Both versions send the same bytes. I started the clock just before the first write and recorded when the server finished reading the update and when the other client first read that same state back.",
        ],
        figureIndex: 2,
      },
      {
        title: "Why the second client still waited",
        body: [
          "The median time from the first write to the server’s completed read fell from 42.45 ms to 0.086 ms. At the other client, the medians were 72.46 ms and 72.02 ms. The server had the new state earlier. The other client still had to ask for it.",
          "During play, each client’s network thread requests a snapshot, reads the reply and sleeps for 100 ms. A move that arrives between requests waits for the next poll. Both versions kept that schedule. The measurements cover socket reads on loopback and exclude the time GTK takes to redraw the table.",
        ],
      },
      {
        title: "One call, seen from the other seat",
        body: [
          "Seat 1 raised the bet to $30. Seat 0 had already put in $10, so calling added $20 to the pot and brought both players’ balances to $470. With the bets equal, the acting client advanced the hand to the flop and published the new snapshot.",
          "These frames show seat 1 before and after it receives the new state. The pot rises from $40 to $60 and three cards turn face up. Seat 1’s own cards stay the same.",
        ],
        comparison: {
          indices: [3, 4],
          label: "Compare seat 1 before and after seat 0 calls",
          caption: "Seat 1’s GTK window. Both clients held identical game states at all eight checkpoints from the deal through the river.",
        },
      },
      {
        title: "What the server protects",
        body: [
          "The server assigns an ID and a POSIX thread to each connection. Player 0 shuffles and deals the first hand. Each handler uses a mutex to protect a single shared snapshot. GS_UPDATE replaces it and GS_REQUEST reads it back.",
          "The client applies the rules and Cairo draws only the cards that seat should see. The snapshot still contains every hand and the deck. For untrusted players, I’d move validation and dealing to the server and send each seat only its own cards and the public state.",
          "Sending the C structure directly also ties the protocol to the compiler’s layout and the machine’s byte order. A portable version would define field widths and byte order explicitly and loop until each complete message had arrived.",
        ],
      },
    ],
    ["POSIX TCP sockets", "Binary state protocol", "pthreads & shared state", "GTK / Cairo client"],
    {
      tech: ["C11", "POSIX sockets", "TCP", "pthreads", "GTK 2", "Cairo", "Matplotlib"],
      yearNote: "We built the game in 2022. I later replayed it locally to measure the protocol. The capture build uses light text for contrast.",
      sources: [
        {
          label: "Original C client and server on GitHub",
          url: "https://github.com/iankuys/poker/tree/eca0773a19096927edcf94ae7d6d72d3c8b9d3a1/src",
          public: true,
        },
      ],
      downloads: [
        {
          url: "/projects/evidence/poker-study.zip",
          label: "Socket traces, 84 measurements and analysis code (ZIP)",
        },
      ],
      coverStrip: [1],
      landscapeCover: true,
      coverCaption: "Two GTK clients at the river. Each shows its own hand below the same five community cards and $60 pot.",
      figures: [
        {
          src: "/projects/evidence/poker-river-0.webp",
          fullFrame: true,
          alt: "Seat 0 holds the king of clubs and six of spades at the river. The five community cards are face up.",
          caption: "Seat 0 at the river. The yellow outline marks the player whose turn it is.",
        },
        {
          src: "/projects/evidence/poker-river-1.webp",
          alt: "Seat 1 sees the same five community cards and $60 pot, with the king of hearts and four of spades in hand.",
          caption: "Seat 1 sees the same board and the backs of seat 0’s cards.",
        },
        {
          src: "/projects/evidence/poker-timing.svg",
          mobileSrc: "/projects/evidence/poker-timing-mobile.svg",
          alt: "Cumulative read times for 42 moves per method. Combining writes drops the server median from 42.45 to 0.086 milliseconds. Both client medians stay near 72 milliseconds.",
          caption: "Six pairs of runs, seven moves per run. I alternated which method ran first. Each curve shows the share of updates read by that time. The markers show medians.",
          wide: true,
        },
        {
          src: "/projects/evidence/poker-before-call.webp",
          alt: "Seat 1 before the call. All five community cards are face down and the pot is $40.",
          caption: "Seat 1 has raised to $30 and is waiting for seat 0.",
          label: "Before call",
          readout: "Pot · $40",
        },
        {
          src: "/projects/evidence/poker-after-call.webp",
          alt: "Seat 1 after the call. Three community cards are face up and the pot is $60.",
          caption: "After seat 0 calls, the six of hearts, eight of diamonds and jack of clubs appear.",
          label: "After call",
          readout: "Pot · $60",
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
    "We built a bullet-hell game in C++ and SFML. I tracked 12 projectiles through 20 frames of gameplay to measure how the space between shots opens up.",
    "Team project · C++ and SFML · Projectile motion",
    [
      {
        title: "When does a gap open?",
        body: [
          "One enemy fires twelve shots at once. Close to the ship they form an almost solid ring. Farther out, the player can slip between them. The shots never turn or accelerate.",
          "I went back to our recording and tracked one volley from 53.33 to 54.60 seconds. The distance between the two highlighted shots grew from 36.5 to 154.8 pixels. That measures the distance between their centers. To get through safely, the player’s hitbox still has to clear both projectiles.",
        ],
        volleySrc: "/projects/evidence/space-hell-volley.webp",
      },
      {
        title: "Why the spacing grows",
        body: [
          "Our C++ firing routine starts at a chosen angle and adds 30° after each shot. The cosine and sine of that angle give the horizontal and vertical components of a unit vector. Each update moves the projectile three game units along that vector.",
          "Neighboring shots and the launch point form an isosceles triangle. At radius r, the distance between the shots is 2r sin(15°), about 52% of the radius. Doubling the radius doubles the spacing.",
          "I used OpenCV to find red projectiles at a common distance from the launch point, then sorted their centers clockwise. Across 240 measurements, the angles between neighboring shots ranged from 29.54° to 30.47°. The detector used color, size and distance from the center, leaving the angles free to vary.",
        ],
      },
      {
        title: "A video frame can span several updates",
        body: [
          "The recording samples the game 15 times per second. I measured the mean radius of the twelve shots in each frame and subtracted the previous frame’s radius. The radius grew by about 12 pixels in 13 of the 19 intervals. In the other six, it grew by either 9 or 15 pixels.",
          "The recording can’t tell us how many simulation updates ran between frames. In the code, projectiles move once per update, while upgrades expire according to elapsed time. If the update rate drops by half, the shots cover half as much ground before the same upgrade expires.",
        ],
        figureIndex: 1,
      },
      {
        title: "What I’d change",
        body: [
          "A hit costs one health point, resets the score multiplier and gives the player 70 updates of protection. At 60 updates per second that lasts about 1.17 seconds. At 30, it lasts 2.33 seconds.",
          "I’d run motion, collision checks and damage timers on a fixed simulation step, then render independently. I’d test the change by replaying the same inputs at different rendering rates and comparing the update on which each hit occurs.",
        ],
      },
    ],
    ["Wave selection", "Projectile directions", "Position updates", "Hitbox intersections"],
    {
      tech: ["C++", "SFML", "Python", "OpenCV", "Matplotlib"],
      yearNote: "We developed Space Hell as a team in 2021. I measured the volley later using the original gameplay recording. All pixel distances refer to this 960 × 714 recording.",
      sources: [
        { label: "Space Hell on GitHub", url: "https://github.com/iankuys/Space-Hell", public: true },
        { label: "Radial firing routine in game.cpp", url: "https://github.com/iankuys/Space-Hell/blob/d29c6448d56b9bd3a093a426415acba2b7c1302a/groupGame/groupGame/game.cpp#L2068-L2080", public: true },
        { label: "Movement per update in bullet.cpp", url: "https://github.com/iankuys/Space-Hell/blob/d29c6448d56b9bd3a093a426415acba2b7c1302a/groupGame/groupGame/bullet.cpp#L68-L72", public: true },
      ],
      downloads: [
        { label: "Download the measurements and Python scripts (ZIP)", url: "/projects/evidence/space-hell-study.zip" },
        { label: "Download the original gameplay recording (MP4)", url: "/projects/evidence/space-hell.mp4" },
      ],
      figures: [
        {
          src: "/projects/evidence/space-hell-gameplay.webp",
          alt: "The player steers between red and green projectiles and fires toward the ships above.",
          caption: "Original gameplay, 2021. The volley analyzed below starts near 0:53.",
          video: "/projects/evidence/space-hell.mp4",
        },
        {
          src: "/projects/evidence/space-hell-steps.svg",
          mobileSrc: "/projects/evidence/space-hell-steps-mobile.svg",
          alt: "Across 19 intervals, the mean ring radius grows by about 9, 12 or 15 pixels. The last ten increments are all close to 12 pixels.",
          caption: "Each point shows how much the ring grew since the previous video frame. Over the last ten intervals, the ring grew by 12.0 to 12.2 pixels per frame.",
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
