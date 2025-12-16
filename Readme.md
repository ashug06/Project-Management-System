# TaskFlow - Project Management System

A full-stack, multi-tenant project management application built with Django (GraphQL) and React (TypeScript). Streamline team collaboration with an intuitive dashboard, Kanban board, and real-time task management.

## 🚀 Features

- **📊 Project Dashboard** - Create and manage projects with real-time status tracking
- **📋 Kanban Board** - Organize tasks with drag-and-drop functionality (Todo → In Progress → Done)
- **💬 Task Comments** - Collaborative comment system for team discussions
- **🏢 Multi-tenancy** - Secure data isolation using Organization slugs
- **📱 Responsive Design** - Mobile-friendly UI built with Tailwind CSS
- **⚡ GraphQL API** - Modern API with Apollo Client integration
- **🔐 Type-Safe** - Full TypeScript implementation for frontend robustness

## 🛠 Tech Stack

### Backend
- **Python** 3.10+
- **Django** 6.0
- **Graphene-Django** - GraphQL integration
- **Django CORS Headers** - Cross-origin resource sharing
- **PostgreSQL** / SQLite (dev)

### Frontend
- **React** 19
- **TypeScript** 5.9
- **Vite** - Build tool and dev server
- **Apollo Client** 3.8 - GraphQL client
- **React Router** 7.10 - Routing
- **Tailwind CSS** 3.4 - Styling
- **ESLint** - Code linting

### DevOps
- **Docker** & **Docker Compose** - Containerization
- **PostgreSQL 15** - Production database

## 📦 Installation & Setup

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm
- Docker & Docker Compose (optional, for containerized setup)

### Option 1: Local Development Setup

#### Backend Setup

```bash
# 1. Navigate to project root
cd "Project management tool"

# 2. Create and activate virtual environment
python -m venv venv

# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# 3. Install Python dependencies
pip install django graphene-django django-cors-headers python-decouple

# 4. Run database migrations
python manage.py makemigrations
python manage.py migrate

# 5. Create a superuser (required for Django admin and organization setup)
python manage.py createsuperuser

# 6. Start the development server
python manage.py runserver
# Server runs on http://localhost:8000
```

#### Frontend Setup

```bash
# 1. Open a new terminal and navigate to frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
# Frontend runs on http://localhost:5173
```

### Option 2: Docker Setup

```bash
# 1. Start all services with Docker Compose
docker-compose up -d

# 2. Run migrations inside the container
docker-compose exec web python manage.py migrate

# 3. Create superuser in container
docker-compose exec web python manage.py createsuperuser

# Services will be available at:
# - Frontend: http://localhost:3000
# - Backend: http://localhost:8000
# - Database: localhost:5432
```

## 🗂 Project Structure

```
.
├── config/                    # Django project settings
│   ├── settings.py           # Main settings file
│   ├── urls.py               # URL routing
│   ├── wsgi.py               # WSGI configuration
│   └── asgi.py               # ASGI configuration
│
├── core/                      # Main Django app
│   ├── models.py             # Database models (Project, Task, Organization)
│   ├── schema.py             # GraphQL schema definition
│   ├── views.py              # API views
│   ├── admin.py              # Django admin configuration
│   └── migrations/           # Database migrations
│
├── frontend/                  # React TypeScript frontend
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Dashboard.tsx
│   │   │   └── ProjectDetails.tsx
│   │   ├── App.tsx           # Main app component
│   │   ├── main.tsx          # React entry point
│   │   └── index.css         # Global styles
│   ├── vite.config.ts        # Vite configuration
│   ├── tsconfig.json         # TypeScript configuration
│   ├── tailwind.config.js    # Tailwind CSS configuration
│   └── package.json          # Frontend dependencies
│
├── docker-compose.yml        # Docker services configuration
├── manage.py                 # Django management script
└── README.md                 # This file
```

## 🔧 Configuration

### Django Settings
- **Debug Mode**: Enabled by default for development
- **Allowed Hosts**: Configure in `config/settings.py`
- **Database**: SQLite for development, PostgreSQL for production
- **CORS**: Configure allowed origins in `settings.py`

### Environment Variables
Create a `.env` file in the project root:

```env
DEBUG=True
SECRET_KEY=your-secret-key-here
DATABASE_URL=sqlite:///db.sqlite3
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

## 📝 API Endpoints

### GraphQL Endpoint
```
http://localhost:8000/graphql/
```

### Key Queries & Mutations
- **Query Organizations** - Get all organizations (multi-tenant)
- **Query Projects** - Fetch projects by organization
- **Query Tasks** - Get tasks for a project with filtering
- **Mutation CreateTask** - Create new tasks
- **Mutation UpdateTask** - Update task status/details
- **Mutation AddComment** - Add comments to tasks

## 🚀 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
source venv/bin/activate  # or venv\Scripts\activate on Windows
python manage.py runserver
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Production Build

**Frontend:**
```bash
cd frontend
npm run build
# Output files in `frontend/dist/`
```

**Backend:**
```bash
python manage.py collectstatic
# Use gunicorn or your preferred WSGI server
gunicorn config.wsgi:application
```

## 🧪 Testing

### Backend Tests
```bash
python manage.py test core
```

### Frontend Linting
```bash
cd frontend
npm run lint
npm run lint -- --fix  # Auto-fix issues
```

## 🐛 Troubleshooting

### Frontend Not Loading
- Ensure both frontend (`npm run dev`) and backend (`python manage.py runserver`) are running
- Check that CORS is properly configured in Django settings
- Verify GraphQL endpoint URL in Apollo Client configuration
- Clear browser cache and restart dev servers

### Database Issues
```bash
# Reset migrations (development only)
python manage.py migrate core zero
python manage.py migrate

# Clear database and start fresh
rm db.sqlite3
python manage.py migrate
python manage.py createsuperuser
```

### Port Conflicts
- Backend default: `8000`
- Frontend default: `5173`
- Database default: `5432` (PostgreSQL)

Change ports if needed in configuration files.

## 📚 Additional Resources

- [Django Documentation](https://docs.djangoproject.com/)
- [Graphene-Django](https://docs.graphene-python.org/projects/django/)
- [React Documentation](https://react.dev/)
- [Apollo Client](https://www.apollographql.com/docs/react/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push branch: `git push origin feature/amazing-feature`
4. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ✉️ Support

For issues, questions, or suggestions, please open an issue on the repository or contact the development team.

## 📖 Quick Start Guide

### Admin Setup
1. Navigate to http://127.0.0.1:8000/admin/
2. Login with your superuser credentials
3. Under **Core**, click **Organizations** and add a new one with slug: `my-company`
4. Access the app at http://localhost:5173/

### Create Your First Project
- Go to the dashboard and click "New Project"
- Add tasks and organize them in the Kanban board
- Collaborate with your team using the comment system

## 📚 API Documentation

### GraphQL Schema

#### Core Data Models

**Organization**
```graphql
type Organization {
  id: ID!
  name: String!
  slug: String!
  contactEmail: String!
  createdAt: DateTime!
  projects: [Project!]!
}
```

**Project**
```graphql
type Project {
  id: ID!
  organization: Organization!
  name: String!
  description: String
  status: ProjectStatus!
  dueDate: Date
  createdAt: DateTime!
  tasks: [Task!]!
  taskCount: Int!
  completedTasks: Int!
}

enum ProjectStatus {
  ACTIVE
  COMPLETED
  ON_HOLD
}
```

**Task**
```graphql
type Task {
  id: ID!
  project: Project!
  title: String!
  description: String
  status: TaskStatus!
  assigneeEmail: String
  dueDate: DateTime
  createdAt: DateTime!
  comments: [TaskComment!]!
}

enum TaskStatus {
  TODO
  IN_PROGRESS
  DONE
}
```

**TaskComment**
```graphql
type TaskComment {
  id: ID!
  task: Task!
  content: String!
  authorEmail: String!
  timestamp: DateTime!
}
```

### Key Queries

```graphql
# List projects for an organization
query GetProjects($organizationSlug: String!) {
  projectsByOrganization(slug: $organizationSlug) {
    id
    name
    status
    dueDate
    taskCount
    completedTasks
  }
}

# Get project details with tasks
query GetProjectDetails($projectId: ID!) {
  project(id: $projectId) {
    name
    description
    status
    tasks {
      id
      title
      status
      assigneeEmail
      comments {
        content
        authorEmail
        timestamp
      }
    }
  }
}

# Get organization statistics
query GetStatistics($organizationSlug: String!) {
  organizationStats(slug: $organizationSlug) {
    totalProjects
    activeProjects
    completedProjects
    totalTasks
    completedTasks
    completionRate
  }
}
```

### Key Mutations

```graphql
# Create a project
mutation CreateProject($input: CreateProjectInput!) {
  createProject(input: $input) {
    project {
      id
      name
      status
    }
    errors
  }
}

# Update project status
mutation UpdateProject($id: ID!, $status: ProjectStatus!) {
  updateProject(id: $id, status: $status) {
    project {
      id
      status
    }
  }
}

# Create a task
mutation CreateTask($input: CreateTaskInput!) {
  createTask(input: $input) {
    task {
      id
      title
      status
    }
  }
}

# Update task status
mutation UpdateTaskStatus($id: ID!, $status: TaskStatus!) {
  updateTask(id: $id, status: $status) {
    task {
      id
      status
    }
  }
}

# Add comment to task
mutation AddComment($input: AddCommentInput!) {
  addComment(input: $input) {
    comment {
      id
      content
      authorEmail
      timestamp
    }
  }
}
```

### GraphQL Endpoint
```
POST http://localhost:8000/graphql/
```

**Interactive GraphQL Explorer**: Visit http://localhost:8000/graphql (ensure DEBUG=True)

## 🏗 Architecture & Design

### Multi-Tenancy Implementation
- **Organization-based Isolation**: All data is isolated at the organization level using slug-based routing
- **Data Separation**: Foreign key relationships ensure projects belong to organizations, tasks to projects
- **Query Filtering**: All GraphQL queries automatically filter data by organization context
- **Security**: No cross-organization data access is possible through the API

### Frontend Architecture
- **Component Hierarchy**: Dashboard → ProjectList → ProjectDetails → TaskBoard → TaskList/Comments
- **State Management**: Apollo Client cache for GraphQL data, local React state for UI interactions
- **Type Safety**: Full TypeScript interfaces for all data models and API responses
- **Error Handling**: Apollo error policies with retry logic for network failures

### Backend Architecture
- **GraphQL Schema**: Auto-generated from Django models using Graphene
- **Mutation Handling**: Input types for clean mutation interfaces
- **Resolver Optimization**: Select/prefetch related to minimize database queries
- **CORS Configuration**: Configured for frontend development server

## 📋 Implementation Checklist

### Must Have (70%) ✅
- [x] Django models with proper relationships (Organization, Project, Task, TaskComment)
- [x] Functional GraphQL API with organization isolation
- [x] React components with TypeScript
- [x] Apollo Client integration with error handling
- [x] Clean code structure and organization
- [x] Responsive design with Tailwind CSS

### Should Have (20%) ✅
- [x] Form validation and error handling
- [x] Responsive UI design
- [x] Proper database migrations
- [x] GraphQL queries and mutations for all CRUD operations
- [ ] Comprehensive test coverage (in progress)
- [ ] Mock data seeding script (planned)

### Nice to Have (10%)
- [ ] Advanced GraphQL features (subscriptions for real-time updates)
- [ ] Docker containerization (docker-compose.yml provided)
- [ ] Performance optimizations (caching, pagination)
- [ ] Advanced UI features (drag-and-drop task board)
- [ ] Mobile-responsive design (foundation in place)

## 🔄 Technical Decisions & Trade-offs

### Architecture Choices

| Decision | Rationale | Trade-off |
|----------|-----------|-----------|
| GraphQL over REST | Single query endpoint, flexible data fetching, strong typing | Steeper learning curve, caching complexity |
| Organization-level isolation | Simple multi-tenancy model, easy to implement and audit | Doesn't support user-level permissions (future enhancement) |
| SQLite for dev, PostgreSQL ready | Easy local setup, scalable to production | Need to test migrations between databases |
| Apollo Client caching | Automatic query caching, optimistic updates | Memory usage for large datasets, cache invalidation |
| Tailwind CSS | Rapid UI development, consistent design system | Large CSS bundle, requires build step |

### Performance Considerations
- **Database Queries**: Using `select_related()` and `prefetch_related()` to minimize N+1 queries
- **GraphQL Batching**: Apollo Client automatic batching to reduce network requests
- **Frontend Rendering**: React memoization for expensive components
- **Caching Strategy**: Apollo cache + local storage for user preferences

## 🚀 Future Improvements

### Phase 2 - Enhanced Features
- [ ] **Real-time Updates**: WebSocket subscriptions for live task updates
- [ ] **User Management**: User roles and permissions (admin, member, viewer)
- [ ] **Advanced Filtering**: Filter tasks by assignee, date range, priority
- [ ] **Search**: Full-text search across projects and tasks
- [ ] **Kanban Board**: Drag-and-drop task organization with visual board
- [ ] **Activity Feed**: Track all changes to projects and tasks

### Phase 3 - Production Readiness
- [ ] **Authentication**: JWT-based authentication instead of Django admin
- [ ] **Test Coverage**: Unit tests for models and resolvers (70%+ coverage)
- [ ] **API Documentation**: Interactive API docs with examples
- [ ] **Monitoring**: Logging, error tracking (Sentry), performance monitoring
- [ ] **CI/CD**: GitHub Actions for automated testing and deployment
- [ ] **Docker**: Production-ready Dockerfile and compose configuration

### Phase 4 - Advanced Features
- [ ] **File Attachments**: Upload files to tasks and comments
- [ ] **Notifications**: Email/in-app notifications for task assignments
- [ ] **Analytics**: Project progress charts and reports
- [ ] **Mobile App**: React Native mobile client
- [ ] **Integrations**: Slack, GitHub, Jira integrations
- [ ] **Webhooks**: Outgoing webhooks for external systems

## 📊 Project Statistics

The system automatically tracks:
- **Project Metrics**: Total projects per organization, active vs completed
- **Task Metrics**: Task count by status, completion rate
- **Organization Stats**: Total team members, activity metrics
- **Time Tracking**: Due dates, creation dates, completion dates

Access statistics via the `organizationStats` GraphQL query.

## 🔐 Security Features

- **Organization Isolation**: Data automatically scoped to organization
- **CORS Protection**: Configured for specific origins
- **Admin Interface**: Django admin for organization and user management
- **HTTPS Ready**: Can be deployed behind SSL/TLS
- **Secret Key**: Should be moved to environment variables in production

## 🐛 Known Limitations & Planned Fixes

| Issue | Workaround | Timeline |
|-------|-----------|----------|
| No user authentication | Use Django admin for setup | Phase 2 |
| No task assignment notifications | Manual email communication | Phase 2 |
| Single-page app limitations | Full page refresh for org switching | Phase 3 |
| No offline support | Requires internet connection | Phase 4 |
| Limited to single file upload | Use external storage (S3) | Phase 3 |