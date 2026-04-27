# 🍽️ Food AI — Intelligent Restaurant Assistant

A modern, AI-powered food menu assistant built with **Next.js**, **TypeScript**, and **Tailwind CSS**. Users can chat naturally to explore menu items — ask about ratings, prices, dietary info, cuisines, and more.

🔗 **Live Demo:** [https://food-ai-client-2.onrender.com](https://food-ai-client-2.onrender.com)

---

## ✨ Features

- 🤖 **AI-Powered Chat Interface** — Conversational assistant that answers menu-related queries in real time
- 🗂️ **Multi-Session Chat History** — Manage and switch between multiple chat sessions from the sidebar
- 💡 **Smart Prompt Suggestions** — Quick-tap prompts like *"Top rated desserts"*, *"Spicy dishes under $10"*, *"Gluten-free options"*
- ⭐ **Menu Intelligence** — Query by ratings, price range, dietary restrictions, cuisine type, and more
- ⌨️ **Keyboard Shortcuts** — `Enter` to send, `Shift+Enter` for a newline
- 📱 **Responsive Design** — Works seamlessly across desktop and mobile

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| State Management | React Hooks |
| Deployment | Render |

---

## 📁 Project Structure

```
food_ai_client/
├── app/                  # Next.js App Router pages & layouts
├── components/           # Reusable UI components
├── lib/                  # Utility functions & helpers
├── public/               # Static assets
├── components.json       # shadcn/ui component config
├── next.config.ts        # Next.js configuration
├── tailwind.config.*     # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v18+`
- npm / yarn / pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/samio11/food_ai_client.git
cd food_ai_client

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file in the root directory and add your required environment variables:

```env
# Add your API keys / backend URL here
NEXT_PUBLIC_API_URL=your_backend_url
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 💬 How to Use

1. Open the app and start a **New Chat** from the sidebar.
2. Type any food-related question in the chat input — e.g., *"What are the top rated desserts?"* or *"Show me gluten-free options under $15"*.
3. Use the **quick-tap suggestion buttons** to explore common queries instantly.
4. Switch between previous chat sessions anytime from the sidebar.

---

## 🌐 Deployment

This project is deployed on **Render**. To deploy your own instance:

1. Push your code to GitHub.
2. Create a new **Web Service** on [Render](https://render.com).
3. Set the build command to `npm run build` and start command to `npm start`.
4. Add your environment variables in the Render dashboard.

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Samio** — Full-Stack Web Developer  
[GitHub](https://github.com/samio11)
