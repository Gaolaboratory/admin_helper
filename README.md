# Admission Helper

A modern web application designed to streamline the evaluation process of PhD admission applications.

![Admission Helper](https://via.placeholder.com/800x400?text=Admission+Helper+Preview)

## Features

- **Batch PDF Processing**: Upload and manage multiple applicant PDFs simultaneously.
- **Smart Data Extraction**: Automatically extracts applicant names from filenames.
- **Interactive Scoring**:
  - **Radar Charts**: Visualizes scores in four categories (Academic, Research, Motivation, Overall).
  - **Inverted Scale**: Optimized for ranking where 1 is "Best" and 5 is "Worst".
- **Detailed Review**:
  - Split-screen interface for simultaneous PDF viewing and scoring.
  - **Notes**: Add custom comments and observations for each applicant.
- **Data Management**:
  - **Scoring Sheet**: Sortable and filterable table view of all assessments.
  - **CSV Export**: Download full results including scores and notes for offline analysis.

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS, Lucide React (Icons)
- **Visualization**: Recharts
- **Containerization**: Docker, Nginx

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm (v9+)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/admission_helper.git
   cd admission_helper
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Docker & Deployment

### Build Docker Image

```bash
docker build -t admission-helper:latest .
```

### Run with Docker

```bash
docker run -p 8080:80 admission-helper:latest
```
Access the app at `http://localhost:8080`.

### Kubernetes Deployment

Deploy to your Kubernetes cluster using the provided manifests:

```bash
kubectl apply -f k8s/deployment.yaml
```

The service is configured as a `LoadBalancer` by default.

## License

[MIT](LICENSE)
