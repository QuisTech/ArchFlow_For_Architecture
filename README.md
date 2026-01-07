# ArchFlow

**ArchFlow** is an enterprise-grade, AI-assisted architecture analysis and decision support platform. It bridges the gap between deterministic static analysis and high-level architectural reasoning using modern LLMs.

![ArchFlow Demo](https://placehold.co/800x400/0f172a/3b82f6?text=ArchFlow+Dashboard)

## 🚀 Key Features

*   **Hybrid Analysis Pipeline**: Combines traditional static analysis metrics (complexity, coverage) with AI-powered pattern recognition to detect subtle architectural risks.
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

5.  Open `http://localhost:3000` (or the port shown in your terminal).

## 🧠 Design Philosophy

ArchFlow is built on the principle that **AI should augment, not replace, engineering judgment**. 

*   **Deterministic Base**: We rely on hard metrics for the "ground truth" of the system state.
*   **AI for Synthesis**: We use LLMs to connect the dots between disparate metrics (e.g., "High complexity in Service A + Low coverage in Database Layer = High Risk of Data Corruption").

## 📂 Project Structure

*   `/components` - UI building blocks and main Views (Dashboard, Analysis, Settings).
*   `/services` - External service integrations (GenAI).
*   `/types` - TypeScript definitions for domain entities.
*   `constants.ts` - Mock data simulating a real repository ingest.

## 📄 License

MIT License. See [LICENSE](./LICENSE) for details.
