# Task Management Application

A modern, responsive task management application built with React, TypeScript, and Tailwind CSS. This application provides a comprehensive interface for managing tasks, tracking progress, and generating reports.

## Technologies Used

- **React 19** - A JavaScript library for building user interfaces
- **TypeScript** - Strongly typed programming language that builds on JavaScript
- **Vite** - Next-generation frontend tooling for faster development
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Radix UI** - Unstyled, accessible components for building high-quality web interfaces
- **ShadCN Components** - Re-usable components built using Radix UI and Tailwind CSS
- **TanStack React Table** - Headless UI for building powerful tables & datagrids
- **Supabase** - Real-time, PostgreSQL database with authentication
- **Lucide React** - Beautifully simple, pixel-perfect icons
- **React Router DOM** - Declarative routing for React applications
- **Axios** - Promise-based HTTP client for making API requests

## Features

- **Task Management**: Create, view, edit, and track tasks with detailed information
- **Task Details**: View comprehensive details for individual tasks
- **Reporting**: Generate and view reports on task completion and progress
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface with professional aesthetics
- **Real-time Updates**: Sync data with backend using Supabase
- **Sidebar Navigation**: Easy navigation between different sections of the application
- **Data Tables**: Interactive tables with sorting and filtering capabilities

## Project Structure

```
front-end-app/
├── public/               # Static assets
├── src/                  # Source code
│   ├── components/       # Reusable UI components
│   ├── layout/           # Layout components (sidebar, header, etc.)
│   ├── pages/            # Application pages/views
│   ├── routes/           # Routing configuration
│   ├── services/         # API service functions
│   ├── utils/            # Utility functions
│   ├── types/            # TypeScript type definitions
│   ├── assets/           # Images, icons, and other assets
│   ├── App.tsx           # Main application component
│   └── main.tsx          # Application entry point
├── .env                  # Environment variables
├── index.html            # Main HTML file
├── package.json          # Project dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── vite.config.ts        # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd front-end-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root of the project with the following:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Creates a production build
- `npm run lint` - Lints and fixes code issues
- `npm run preview` - Locally preview the production build

## Environment Variables

- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key

## Application Sections

- **Tasks**: Main dashboard showing all tasks with filtering and sorting options
- **Task Detail**: Detailed view of individual tasks with all relevant information
- **Reports**: Analytics and reporting section for task completion and progress

## API Integration

The application integrates with Supabase for real-time database operations, authentication, and storage. The Supabase integration handles:

- User authentication
- Task data storage and retrieval
- Real-time updates
- Data validation and security

## Deployment

To build the application for production:
```bash
npm run build
```

This creates a `dist/` folder with the optimized production build. The contents can be deployed to any static hosting service.

For deployment to popular platforms like Netlify, Vercel, or GitHub Pages, refer to the Vite documentation for specific instructions.

## Learn More

To learn more about the technologies used in this project, check out the following resources:

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev/guide/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [TanStack React Table Documentation](https://tanstack.com/table)
- [ShadCN Documentation](https://ui.shadcn.com/docs)

## Support

If you encounter any issues or have questions about the application, please check the documentation first. If you can't find a solution, feel free to open an issue in the repository.

## Contributing

We welcome contributions to improve the task management application. Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Screenshots

Here are some screenshots of the application:

![Screenshot 1](./Reference/1.png)
![Screenshot 2](./Reference/2.png)
![Screenshot 3](./Reference/3.png)
![Screenshot 4](./Reference/4.png)
![Screenshot 5](./Reference/5.png)
![Screenshot 6](./Reference/6.png)
![Screenshot 7](./Reference/7.png)