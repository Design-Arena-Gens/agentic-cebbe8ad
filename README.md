# SSN Manager

A fullstack web application for storing and managing Social Security Numbers with associated person records.

## Live Demo

🚀 **Application URL**: [https://agentic-cebbe8ad.vercel.app](https://agentic-cebbe8ad.vercel.app)

## Features

- ✅ Add person records with name and SSN
- ✅ View all stored records
- ✅ Delete records
- ✅ SSN format validation (accepts XXX-XX-XXXX or XXXXXXXXX)
- ✅ Automatic SSN formatting for display
- ✅ Clean, modern UI with Tailwind CSS
- ✅ Real-time updates
- ✅ Error handling and user feedback

## Tech Stack

### Frontend
- **React** with TypeScript
- **Vite** for fast builds
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **Lucide React** for icons

### Backend
- **FastAPI** (Python)
- **In-memory storage** (data persists during runtime)
- **CORS enabled** for frontend integration

## Architecture

```
┌─────────────────┐         ┌─────────────────┐
│   Frontend      │         │    Backend      │
│   (Vercel)      │◄───────►│   (Fly.io)      │
│                 │  HTTPS  │                 │
│  React + Vite   │         │    FastAPI      │
└─────────────────┘         └─────────────────┘
```

## Deployment

- **Frontend**: Deployed to Vercel at [agentic-cebbe8ad.vercel.app](https://agentic-cebbe8ad.vercel.app)
- **Backend**: Deployed to Fly.io at [app-zjpwraff.fly.dev](https://app-zjpwraff.fly.dev)

## Local Development

### Prerequisites
- Node.js 18+ and npm
- Python 3.12+
- Poetry (Python package manager)

### Backend Setup

```bash
cd backend
poetry install
poetry run fastapi dev app/main.py
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Endpoints

- `GET /healthz` - Health check endpoint
- `GET /persons` - Get all persons
- `POST /persons` - Create a new person
  ```json
  {
    "name": "John Doe",
    "ssn": "123456789"
  }
  ```
- `DELETE /persons/{person_id}` - Delete a person by ID

## Security Note

⚠️ **This is a demo application**. In a production environment, you should:
- Use a persistent database (PostgreSQL, MongoDB, etc.)
- Encrypt SSNs at rest and in transit
- Implement proper authentication and authorization
- Add rate limiting and input sanitization
- Follow GDPR and other data protection regulations
- Use secure key management systems

## Data Persistence

The application uses in-memory storage. This means:
- Data is stored in RAM during runtime
- All data is lost when the server restarts
- Suitable for demos and proof-of-concepts
- Not suitable for production use

## License

MIT

## Built By

Built by [Devin](https://devin.ai) for Design Arena Founders (@grxxce)

Link to Devin run: https://app.devin.ai/sessions/e4350d2ee7fa4257b1e7b6fc6ce1d091
