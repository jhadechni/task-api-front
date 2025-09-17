# Notes Frontend

A modern React frontend for the Notes API, built with TypeScript, Tailwind CSS, and Apollo GraphQL. Deployed automatically via GitHub Actions to AWS S3 + CloudFront.

## 🚀 Features

- **Modern React App**: Built with React 18, TypeScript, and Vite
- **GraphQL Integration**: Apollo Client for seamless API communication
- **Responsive Design**: Tailwind CSS for mobile-first UI
- **Full CRUD Operations**: Create, read, update, delete notes
- **PDF Export**: Download notes as beautifully formatted PDFs
- **Search & Filter**: Find notes by content and filter by tags
- **AWS Deployment**: S3 + CloudFront with automatic CI/CD
- **Environment Support**: Separate dev/prod deployments

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **GraphQL**: Apollo Client
- **Deployment**: AWS S3, CloudFront, GitHub Actions
- **Infrastructure**: CloudFormation

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- AWS Account (for deployment)
- GitHub repository

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd notes-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your GraphQL API URL:
   ```
   VITE_GRAPHQL_URL=https://your-api-gateway-url/graphql
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Visit http://localhost:5173

## 🚢 Deployment

### GitHub Actions Setup

This project uses GitHub Actions for automatic deployment. Set up the following:

#### 1. Repository Secrets

Go to your GitHub repository → Settings → Secrets and variables → Actions, and add:

| Secret Name | Description | Example |
|-------------|-------------|---------|
| `AWS_ACCESS_KEY_ID` | AWS Access Key for deployment | `AKIA...` |
| `AWS_SECRET_ACCESS_KEY` | AWS Secret Key for deployment | `abc123...` |
| `VITE_GRAPHQL_URL` | GraphQL API endpoint | `https://api.example.com/graphql` |

#### 2. Environment Configuration

GitHub Environments are configured for:
- **development** (deploys from `develop` branch)
- **production** (deploys from `main` branch)

#### 3. Deployment Triggers

- **Push to `main`** → Production deployment
- **Push to `develop`** → Development deployment
- **Pull Request** → Build and test only

### Manual Deployment

If you prefer manual deployment:

```bash
# Build the application
npm run build

# Deploy using scripts
./scripts/deploy.sh prod  # or 'dev' for development
```

## 📁 Project Structure

```
notes-frontend/
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Actions workflow
├── infrastructure/
│   └── cloudformation.yaml     # AWS infrastructure template
├── public/                      # Static assets
├── scripts/
│   ├── deploy.sh               # Manual deployment script
│   └── destroy.sh              # Infrastructure cleanup
├── src/
│   ├── components/             # React components
│   │   ├── Layout.tsx
│   │   ├── NoteCard.tsx
│   │   ├── NoteForm.tsx
│   │   └── NoteList.tsx
│   ├── hooks/
│   │   └── useNotes.ts         # Custom GraphQL hook
│   ├── services/
│   │   └── graphql.ts          # Apollo Client setup
│   ├── types/
│   │   └── Note.ts             # TypeScript interfaces
│   ├── App.tsx                 # Main application
│   ├── index.css               # Global styles
│   └── main.tsx                # Application entry point
├── .env.example                # Environment variables template
├── package.json
├── tailwind.config.js          # Tailwind configuration
└── vite.config.ts              # Vite configuration
```

## 🎨 Components

### Layout
- **Header**: App title and branding
- **Main**: Content area with responsive container
- **Footer**: Attribution and links

### NoteList
- **Search**: Filter notes by title/content
- **Tag Filter**: Filter by multiple tags
- **Create Button**: Toggle new note form
- **Notes Grid**: Responsive card layout

### NoteCard
- **Display Mode**: Show note content with actions
- **Edit Mode**: Inline editing with form
- **Actions**: Edit, Delete, Export to PDF

### NoteForm
- **Title Input**: Required field with validation
- **Content Textarea**: Multi-line content editor
- **Tags Input**: Comma-separated tag entry
- **Submit/Cancel**: Form actions with loading states

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_GRAPHQL_URL` | GraphQL API endpoint | Required |

### Tailwind CSS

The project uses Tailwind with:
- **Responsive design**: Mobile-first approach
- **Custom colors**: Blue theme for consistency
- **Component classes**: Reusable button and form styles

### Apollo Client

Configured with:
- **Error handling**: All errors captured and displayed
- **Cache management**: Automatic cache updates
- **Query optimization**: Efficient data fetching

## 🚀 AWS Infrastructure

### Resources Created

- **S3 Bucket**: Static website hosting
- **CloudFront**: Global CDN with SSL
- **Route53**: Custom domain (optional)
- **Certificate Manager**: SSL certificates (optional)

### Environments

- **Development**: `notes-frontend-dev`
- **Production**: `notes-frontend-prod`

### URLs

After deployment, you'll get:
- **CloudFront URL**: `https://d123456789.cloudfront.net`
- **Custom Domain**: `https://your-domain.com` (if configured)

## 🔍 GraphQL Operations

### Queries
- `GET_NOTES`: Fetch all notes
- `GET_NOTE`: Fetch single note by ID

### Mutations
- `CREATE_NOTE`: Create new note
- `UPDATE_NOTE`: Update existing note
- `DELETE_NOTE`: Delete note
- `EXPORT_NOTE_TO_PDF`: Generate PDF export

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint (if configured)
npm run test         # Run tests (if configured)
```

### Adding Features

1. **New Component**: Add to `src/components/`
2. **GraphQL Operation**: Add to `src/services/graphql.ts`
3. **Custom Hook**: Add to `src/hooks/`
4. **Type Definition**: Add to `src/types/`

## 🛡️ Security

- **Environment Variables**: Sensitive data via GitHub Secrets
- **AWS IAM**: Least privilege access policies
- **CloudFront**: HTTPS redirect and security headers
- **CORS**: Configured for API communication

## 📊 Monitoring

- **GitHub Actions**: Build and deployment logs
- **CloudFront**: Access logs and metrics
- **S3**: Storage and request metrics
- **Browser DevTools**: Client-side debugging

## 🚨 Troubleshooting

### Common Issues

1. **Build Failures**
   - Check environment variables
   - Verify GraphQL endpoint accessibility
   - Review build logs in GitHub Actions

2. **Deployment Issues**
   - Verify AWS credentials
   - Check CloudFormation stack status
   - Review AWS service limits

3. **Runtime Errors**
   - Check browser console
   - Verify API connectivity
   - Check CORS configuration

### Debugging

```bash
# Check local build
npm run build && npm run preview

# Test GraphQL connection
curl -X POST your-graphql-url \
  -H "Content-Type: application/json" \
  -d '{"query":"query { notes { id title } }"}'
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review GitHub Actions logs
3. Check AWS CloudFormation events
4. Open GitHub issue with details
