# Code Sharing App

## Getting Started

## 🚀 Demo

Check out the live demo: [http://code.com](http://code.com)

## ✨ Features

- **Code Sharing**: Share code snippets with unique URLs
- **Real-time Editor**: Collaborative code editing experience
- **Syntax Highlighting**: Support for multiple programming languages
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean and intuitive user interface

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: MongoDB with Mongoose
- **Package Manager**: pnpm

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd code-sharing-app
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Run the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
code-sharing-app/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── api/            # API routes
│   │   ├── shared/         # Shared code pages
│   │   └── layout.tsx      # Root layout
│   ├── db/                 # Database configuration
│   │   └── models/         # Mongoose models
│   └── shared/             # Shared components
│       ├── components/     # React components
│       └── lib/           # Utility functions
├── public/                 # Static assets
└── package.json
```

## 🔧 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Heroicons](https://heroicons.com/)
