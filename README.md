# ArchFlow

**ArchFlow** is an enterprise-grade, AI-assisted architecture analysis and decision support platform. It bridges the gap between deterministic static analysis and high-level architectural reasoning using modern LLMs.

![ArchFlow Dashboard](https://placehold.co/800x400/0f172a/3b82f6?text=ArchFlow+Dashboard)

## 🚀 Key Features

*   **Hybrid Analysis Pipeline**: Combines traditional static analysis metrics (complexity, coverage) with AI-powered pattern recognition to detect subtle architectural risks.
*   **Custom System Modeling**: Define your own architecture topology via JSON import and analyze it instantly.
*   **Decision Support Agent**: A specialized chatbot powered by Gemini 3.0 to help engineers draft Architecture Decision Records (ADRs) and evaluate trade-offs.
*   **Repository Health Monitoring**: Real-time dashboards for tracking technical debt, maintainability, and critical issues.
*   **Traceable Insights**: All AI-generated insights are tagged and linked to specific components, ensuring auditability.

## 🛠 Tech Stack

*   **Frontend**: React 19, TypeScript, Vite
*   **Styling**: Tailwind CSS
*   **Charting**: Recharts
*   **Icons**: Lucide React
*   **AI Integration**: Google GenAI SDK (`@google/genai`)
*   **Routing**: React Router DOM

## 🏁 Getting Started

### Prerequisites

*   Node.js v18+
*   A Google Gemini API Key

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/QuisTech/archflow.git
    cd archflow
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up your environment:
    *   Create a `.env` file in the root.
    *   Add your API key:
        ```env
        API_KEY=your_google_genai_api_key
        ```

4.  Start the development server:
    ```bash
    npm run dev
    ```

5.  Open `http://localhost:3000`.

## 📖 Usage Workflow

### 1. Analyze Your Architecture
ArchFlow allows you to analyze your own system instead of the mock data.

1.  Navigate to the **Analysis Pipeline** tab.
2.  Click the **Import / Edit** button in the top right.
3.  Paste a JSON definition of your system components. 
    *   *Example Format:*
    ```json
    [
      {
        "id": "my-service-1",
        "name": "Order Service",
        "type": "Service",
        "techStack": ["Go", "gRPC"],
        "complexityScore": 40,
        "testCoverage": 85,
        "maintainabilityIndex": 90,
        "status": "Healthy"
      }
    ]
    ```
4.  Click **Load System Definition**.
5.  Click **Run AI Synthesis**. The AI will analyze your specific topology for risks (e.g., single points of failure, tech stack mismatch).

### 2. Decision Support
Use the **Decision Support** tab to chat with the architecture assistant about trade-offs, draft ADRs, or get advice on specific patterns.

## 🧠 Design Philosophy

ArchFlow is built on the principle that **AI should augment, not replace, engineering judgment**. 

*   **Deterministic Base**: We rely on hard metrics for the "ground truth" of the system state.
*   **AI for Synthesis**: We use LLMs to connect the dots between disparate metrics.

## 📄 License

MIT License. See [LICENSE](./LICENSE) for details.
