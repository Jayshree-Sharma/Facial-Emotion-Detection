# Face Emotion Recognition ML Backend

FastAPI backend for detecting emotions in facial images using PyTorch CNN model.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
# Using uv (recommended)
uv sync
```

### 2. Start the Server
```bash
uv run fastapi dev main.py
```


## 📁 File Structure

```
ml-backend/
├── main.py              # Main FastAPI application
├── models/
│   ├── FER_trained_model.pt           # Pre-trained PyTorch model
│   └── haarcascade_frontalface_default.xml  # Face detection cascade
├── test_images/         # Sample images for testing
├── pyproject.toml       # Project dependencies
└── README.md           # This file
```

Just make sure the backend is running on `http://localhost:8000` when you test your React app! 🚀
