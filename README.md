
# AI Code Review

> An AI-powered code review platform that connects to your GitHub repositories and delivers automated, context-aware pull request reviews using Retrieval-Augmented Generation (RAG).

**🔗 Live App:** [aicodereview-k3lq.vercel.app](https://aicodereview-k3lq.vercel.app/login)

---

## ✨ Overview

AI Code Review is a full-stack SaaS platform that automates code review by connecting directly to a developer's GitHub repositories. When a pull request is opened, the app analyzes the diff using a Retrieval-Augmented Generation (RAG) pipeline — combining vector search over the codebase with an LLM — to produce reviews that understand surrounding context, not just the raw diff. This significantly improves review relevance compared to diff-only analysis.

Built to be production-ready, with authentication, subscription billing, background job processing, and a live dashboard.

## 🚀 Key Features

- **GitHub Integration** — Connect and manage up to 3 repositories via GitHub webhooks for automatic PR review triggers.
- **RAG-Powered Reviews** — Uses Pinecone vector search with Gemini embeddings to retrieve relevant code context before generating a review, rather than relying on the diff alone.
- **Background Job Processing** — Reviews are processed asynchronously via Inngest, so review time scales naturally with the size of the diff (typically ~2–3 minutes).
- **Authentication** — Secure GitHub OAuth login powered by Better Auth.
- **Subscription Management** — Free and Pro tiers with billing handled through Polar.
- **Live Dashboard** — Real-time stats pulled directly from the GitHub API, including connected repo and review counts.
- **Modern UI** — Built with shadcn/ui and TanStack Query for a fast, responsive interface.

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js](https://nextjs.org/) (TypeScript) |
| Database | PostgreSQL ([Neon](https://neon.tech/)) |
| ORM | [Prisma](https://www.prisma.io/) 7 |
| Auth | [Better Auth](https://www.better-auth.com/) (GitHub OAuth) |
| Vector DB | [Pinecone](https://www.pinecone.io/) |
| Embeddings / LLM | Google Gemini |
| Background Jobs | [Inngest](https://www.inngest.com/) |
| Billing | [Polar](https://polar.sh/) |
| UI | shadcn/ui, TanStack Query |
| Hosting | [Vercel](https://vercel.com/) |

## 🏗️ Architecture

1. A user connects a GitHub repository via OAuth and a webhook is registered.
2. On a new pull request, the webhook triggers an Inngest background job.
3. The job retrieves relevant code context from Pinecone (embedded with Gemini) and combines it with the PR diff.
4. The LLM generates a context-aware review, which is stored and surfaced on the dashboard.
5. Usage and subscription limits are enforced via Polar (Free/Pro tiers).

## 📦 Getting Started

### Prerequisites

- Node.js 18+
- A PostgreSQL database (e.g. [Neon](https://neon.tech/))
- API keys/accounts for: GitHub OAuth App, Pinecone, Google Gemini, Inngest, Polar

### Installation

```bash
# Clone the repository
git clone https://github.com/OmPrakash162002/<repo-name>.git
cd <repo-name>

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# then fill in your database, GitHub OAuth, Pinecone, Gemini, Inngest, and Polar credentials

# Run database migrations
npx prisma migrate dev

# Start the development server
npm run dev
```

The app will be available at `http://localhost:3000`.

### Environment Variables

```env
DATABASE_URL=
BETTER_AUTH_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
PINECONE_API_KEY=
GEMINI_API_KEY=
INNGEST_EVENT_KEY=
INNGEST_SIGNING_KEY=
POLAR_ACCESS_TOKEN=
```

> ⚠️ Never commit real credentials. Use `.env.local` for local development.

## 📸 Screenshots
<img width="1904" height="1025" alt="Screenshot 2026-08-08 193613" src="https://github.com/user-attachments/assets/b84c653d-7fc5-4eba-bd35-4d9defd1f1a7" />
<img width="1901" height="1026" alt="Screenshot 2026-08-08 194103" src="https://github.com/user-attachments/assets/0c3fc665-5adf-423b-bd53-fa48df5990f2" />
<img width="1904" height="1025" alt="Screenshot 2026-08-08 194122" src="https://github.com/user-attachments/assets/0ed30a71-b285-46c1-b67a-2f93cd3297c5" />
<img width="1898" height="1027" alt="Screenshot 2026-08-08 194139" src="https://github.com/user-attachments/assets/b5d9ff84-c881-42b5-9793-47338ee0e2cd" />
<img width="1916" height="1035" alt="Screenshot 2026-08-08 194150" src="https://github.com/user-attachments/assets/d42c5301-3b13-435e-99e4-eec299660483" />


## 🗺️ Roadmap

- [ ] Support for more than 3 connected repositories on Pro tier
- [ ] Inline PR comments (in addition to dashboard reviews)
- [ ] Support for GitLab / Bitbucket
- [ ] Team/organization accounts

## 🧑‍💻 Author

**Om Prakash Vishwakarma**
- Portfolio: [omsportfolio1.netlify.app](https://omsportfolio1.netlify.app/)
- GitHub: [@OmPrakash162002](https://github.com/OmPrakash162002)
- LinkedIn: [Om Prakash Vishwakarma](https://www.linkedin.com/in/om-prakash-vishwakarma-46b9222b9/)
- LeetCode: [Om_prakash16](https://leetcode.com/u/Om_prakash16/)

## 📄 License

This project is licensed under the MIT License.
