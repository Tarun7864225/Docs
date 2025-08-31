# 📚 Virtual Notebook

A modern, collaborative document editor built with Next.js that enables real-time collaboration, rich text editing, and seamless document management. Think Google Docs, but with your own twist!

## ✨ Features

### 🤝 Real-time Collaboration

- Live Editing: Multiple users can edit documents simultaneously

- User Presence: See who's online with live cursors and avatars

- Comment System: Threaded comments with real-time notifications

- Conflict Resolution: Automatic merging of concurrent edits

### 📝 Rich Text Editor

- Advanced Formatting: Bold, italic, underline, strikethrough, colors

- Typography Controls: Custom fonts, sizes, and line heights

- Layout Tools: Text alignment, margins, and spacing

- Lists & Tables: Bullet lists, numbered lists, task lists, and full table editing

- Media Support: Image upload and resize capabilities

- Hyperlinks: Easy link creation and management

### 📂 Document Management

- Smart Search: Full-text search across all your documents

- Templates: Quick-start templates for resumes, letters, proposals

- Organization Workspaces: Team collaboration with role-based access

- Export Options: Download as JSON, HTML, PDF, or plain text

- Version Control: Real-time auto-saving with conflict resolution

### 🎨 User Interface

- Clean Design: Google Docs-inspired interface

- Responsive Layout: Works seamlessly on desktop and mobile

- Print Support: Professional print layouts

- Visual Ruler: Interactive margin and layout controls

- Dark Mode Ready: Built with theme support

## 🚀 Tech Stack

### Frontend

- [Next.js 15](https://nextjs.org/) - React framework with App Router

- [React 19](https://react.dev/) - Latest React with concurrent features

- [TypeScript](https://www.typescriptlang.org/) - Type-safe development

- [Tailwind CSS](https://tailwindcss.com/) - Utility-first styling

- [Radix UI](https://www.radix-ui.com/) - Accessible component primitives

### Backend & Database

- [Convex](https://convex.dev/) - Backend-as-a-Service with real-time database

- [Clerk](https://clerk.com/) - Authentication and user management

### Real-time Collaboration

- [Liveblocks](https://liveblocks.io/) - Real-time collaboration infrastructure

- [TipTap](https://tiptap.dev/) - Extensible rich text editor

### State Management

- [Zustand](https://zustand-demo.pmnd.rs/) - Lightweight state management

- [nuqs](https://nuqs.47ng.com/) - Type-safe URL state management

## 🛠️ Installation

### Prerequisites

- Node.js 18+ 

- npm or yarn

- Convex account

- Clerk account  

- Liveblocks account

### 1. Clone the repository

```bash

git clone <your-repo-url>

cd virtual_notebook

```

### 2. Install dependencies

```bash

npm install

# or

yarn install

```

### 3. Environment Setup

Create a .env.local file in the root directory:

```env

# Convex

NEXT_PUBLIC_CONVEX_URL=your_convex_url

CONVEX_DEPLOY_KEY=your_convex_deploy_key

# Clerk Authentication

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

CLERK_SECRET_KEY=your_clerk_secret_key

# Liveblocks

LIVEBLOCKS_SECRET_KEY=your_liveblocks_secret_key

```

### 4. Database Setup

```bash

# Initialize Convex

npx convex dev

```

### 5. Start Development Server

```bash

npm run dev

# or

yarn dev

```

---  

**[Development Site](https://virtual-notebook-vert.vercel.app/)**

