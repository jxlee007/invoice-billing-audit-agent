Here is your Learning-Driven Project Scope & Requirements Specification.
It is structured specifically so that you understand the "why" and data flow behind every module before writing prompts, allowing you to direct AI coding tools surgically instead of letting them generate sprawling, unexplainable code.

1. Project Identity & Core Problem Statement

• Project Name: (Replace Brightloop with your chosen original name, e.g., VeriBill or LedgerGuard)
• Core Architecture: An existing 3-Tier Subscription & Billing ERP (React + FastAPI + PostgreSQL) extended with an Agentic Invoice & Contract Auditing Engine (Model Context Protocol + LangGraph + Human-in-the-Loop).
• The Business Problem It Solves:
	1. Base System: Tracks recurring subscriptions, calculates taxes/discounts, prevents double-billing, and locks paid invoices.
	2. New AI Layer: Replaces manual invoice verification—an AI agent reads incoming PDF invoices, queries the live PostgreSQL database via MCP to verify prices, tax rates, and billing periods, auto-approves clean matches, and pauses for human review (interrupt()) when discrepancies occur.

2. Technical Requirements (backend/requirements.txt Additions)

Keep your existing backend/requirements.txt intact and append only these 8 targeted packages:
txt
# FastAPI File Upload Support
python-multipart>=0.0.12

# Agentic Workflow & Persistent State Checkpointing
langgraph>=0.2.50
langgraph-checkpoint-postgres>=2.0.0
langchain-core>=0.3.15
langchain-google-genai>=2.0.5

# Model Context Protocol (MCP)
mcp>=1.2.0
langchain-mcp-adapters>=0.1.0

# PDF Text Extraction & Telemetry
pymupdf>=1.24.10
langfuse>=2.50.0
Use code with caution.

3. Learning-First Scope & Deliverables (4 Milestones)

Every milestone pairs exact coding deliverables with the core concept you must master and the exact prompt strategy to keep AI assistants focused on single files.

Milestone 0: Base System Comprehension, White-Labeling & Bug Fixes

• What You Learn First:
	• How data flows from React (api.js) → FastAPI (routes/) → Business Logic (services/) → PostgreSQL (models/).
	• Why your database uses 3NF separation (products vs. plans), row-level locking (SELECT ... FOR UPDATE), and immutability triggers (protect_paid_invoices).
• Engineering Deliverables:
	• Rebrand all "Brightloop" and "Odoo x FLUX Hackathon" references to your original project name.
	• Delete unused Vite starter files (App.css, icons.svg, react.svg, vite.svg) and docs/PROJECT_REPORT.md.
	• Fix Login.jsx (remove undefined setError('')) and api.js (fix /api/products/{product_id}/variants URL).
• Done Criteria: You can run the 20-minute browser demo from memory and all 92 existing pytest tests pass.

Milestone 1: The MCP Tool Layer (backend/mcp_server/billing_mcp.py)

• What You Learn First:
	• Model Context Protocol (MCP): Why exposing typed, read-only/validated Python functions as MCP tools is vastly safer than giving an LLM direct SQL access.
	• Adapter Pattern: Wrapping your existing SQLAlchemy models (Subscription, DiscountRule, Invoice) without rewriting core business logic.
• Engineering Deliverables:
	• Build one standalone file backend/mcp_server/billing_mcp.py exposing 4 tools:
		1. get_subscription_contract(subscription_number: str)
		2. check_period_already_billed(subscription_id: int, billing_period_key: str)
		3. validate_discount_code(code: str, gross_amount: float)
		4. create_draft_invoice(subscription_id: int, billing_period_key: str, discount_code: str | None) (wraps invoice_service.generate_invoice).
• Done Criteria: You can test all 4 tools in isolation and explain what JSON schema each tool sends to Gemini.

Milestone 2: LangGraph Audit State Machine + Human-in-the-Loop (backend/ai_agent/)

• What You Learn First:
	• Stateful Graph Orchestration: How a TypedDict state object passes cleanly between nodes instead of messy if/else spaghetti.
	• Deterministic Math vs. LLM Reasoning: Using Python (Decimal) for exact price/tax checks and Gemini (Pydantic structured output) only for PDF extraction and semantic reasoning.
	• Human-in-the-Loop (interrupt()): How PostgresSaver freezes graph execution in PostgreSQL when an invoice is flagged and resumes later when a human clicks Approve/Reject.
• Engineering Deliverables:
	• backend/ai_agent/schemas.py: Pydantic models (ExtractedInvoice, DiscrepancyItem, AuditReport).
	• backend/ai_agent/graph.py: 5-node LangGraph workflow (extract_pdf → fetch_mcp_context → run_audit_checks → human_review_gate → finalize_decision).
• Done Criteria: Running a script on a tampered PDF pauses at human_review_gate, saves state in PostgreSQL, and creates a draft invoice only after you pass Command(resume="approve").

Milestone 3: API Integration, React Review UI & Verification

• What You Learn First:
	• End-to-End Integration & Observability: Connecting async FastAPI routes to LangGraph threads, tracing token/latency metrics with Langfuse, and writing integration tests with synthetic PDFs.
• Engineering Deliverables:
	• backend/app/routes/ai_audit.py: 3 RBAC-protected endpoints (POST /upload, GET /pending, POST /{thread_id}/resolve).
	• frontend/src/pages/AuditQueuePage.jsx: A clean side-by-side review screen (PDF Claim vs. Database Contract Truth) with Approve and Reject buttons.
	• backend/tests/test_ai_audit.py: 3 automated pytest tests (clean PDF auto-approves, overcharged PDF pauses, duplicate period PDF flags).
• Done Criteria: Full end-to-end demo works in the browser, Langfuse logs traces, and all 95 tests (92 base + 3 AI) pass.

4. Golden Rules for Prompting AI While You Build

To prevent AI tools from rewriting your working code or hallucinating bloat:
1. One File Per Prompt: Never ask AI to "build Milestone 2." Ask it to "write backend/ai_agent/schemas.py with these 3 Pydantic models."
2. Forbid Core Edits: Explicitly state in prompts: "Do NOT modify backend/app/services/ or backend/app/models/. Import them as read-only dependencies."
3. Require Inline Comments on "Why": Instruct the AI: "Add brief comments explaining why each LangGraph state transition or MCP check exists."
Are you ready to lock this as your master blueprint? Tell me your new project name and whether you want to start with Milestone 0 (cleanup & bug fixes) right now.
