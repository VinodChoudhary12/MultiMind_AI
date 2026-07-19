# Self-Consistency Answer Engine

This project compares answers from multiple AI models and returns one final synthesized response. It has a React UI for entering a question and an Express backend that calls AI providers through OpenRouter.

## How The Project Works

The app is split into two parts:

- `client/`: React + TypeScript + Vite frontend.
- `server/`: Express API that receives prompts, calls AI models, and returns individual responses plus a final answer.

The frontend sends a prompt to:

```text
POST /api/ai/generate
```

The backend returns:

- the original question
- individual model responses
- one final synthesized answer

The backend also includes safety handling for risky prompts, such as WiFi password hacking requests. Those are answered with defensive security guidance instead of attack instructions.

## CLI-Based Or UI-Based?

This is primarily a **UI-based web app**.

Users interact through the React frontend, type a question, and view responses in the browser. The server can also be tested through CLI tools such as `curl`, Postman, or automated Node tests, but the main experience is the web UI.

## Models And Providers Used

The project uses OpenRouter as the API gateway. Current provider labels and default models are:

- OpenAI: `openai/gpt-oss-20b:free`
- Llama: `meta-llama/llama-3.3-70b-instruct`
- Gemini/Gemma: `google/gemma-4-26b-a4b-it:free`
- Evaluator: `openai/gpt-oss-20b:free`

These can be changed in `server/.env`:

```env
OPENROUTER_API_KEY=your_key_here
OPENAI_MODEL=openai/gpt-oss-20b:free
LLAMA_MODEL=meta-llama/llama-3.3-70b-instruct
GEMINI_MODEL=google/gemma-4-26b-a4b-it:free
EVALUATOR_MODEL=openai/gpt-oss-20b:free
```

## Self-Consistency Flow

The self-consistency flow is implemented in `server/src/services/selfConsistency.service.js`.

1. The user submits a prompt from the UI.
2. The backend sends the same prompt to OpenAI, Llama, and Gemini in parallel.
3. Each provider result is normalized into a success or failure response.
4. Empty responses and failed provider calls are filtered out.
5. If only one model succeeds, that answer is used as the final answer.
6. If multiple models succeed, their answers are passed to the evaluator model.
7. The evaluator compares the responses and generates one concise final answer.
8. If the evaluator fails, the app falls back to the first successful model answer.

## Running Locally

Start the backend:

```bash
cd server
npm install
npm run dev
```

Start the frontend:

```bash
cd client
npm install
npm run dev
```

Run backend tests:

```bash
cd server
npm test
```
