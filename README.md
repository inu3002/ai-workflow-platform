# AI Workflow Automation Platform

A simplified AI workflow automation platform inspired by Zapier.

## Features
- Create workflows
- Execute AI workflows
- Workflow dashboard
- Execution logs
- FastAPI backend
- React frontend

## Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```