# Article Site

A full-stack article website with React frontend and Node.js backend.

## Project Structure

- `front-end/` - React application built with Vite
- `back-end/` - Node.js Express server

## Getting Started

### Frontend

```bash
cd front-end
npm install
npm run dev
```

### Backend

```bash
cd back-end
npm install
npm start
```

## Development Workflow

This project uses feature-based development. Each feature should be developed in its own branch and pushed separately.

### Feature Development Process

1. Create a new feature branch: `git checkout -b feature/your-feature-name`
2. Develop your feature
3. Commit your changes: `git commit -m "Add: your feature description"`
4. Push the feature branch: `git push origin feature/your-feature-name`
5. Create a pull request on GitHub
6. Merge to main after review

### Example Feature Branches

- `feature/backend-setup` - Initial backend server setup
- `feature/frontend-setup` - Initial React frontend setup
- `feature/article-api` - Article CRUD API endpoints
- `feature/article-list-ui` - Article listing component
- `feature/article-detail-ui` - Individual article page
- `feature/navigation` - Navigation components
