# CP Wiki Installation Guide

CP Wiki is a knowledge base platform designed for the competitive programming community, supporting Markdown articles, category management, discussions, interactive quiz system, version history, and a sub-mini Online Judge.

## System Requirements

- Python 3.10+
- Node.js 18+
- Git

### 0. Install Prerequisites

**Windows**
- [Python 3.10+](https://www.python.org/downloads/windows/) (Ensure "Add Python to PATH" is checked)
- [Node.js](https://nodejs.org/en/download/)
- [Git](https://git-scm.com/download/win)

**Linux (Ubuntu)**
```bash
sudo apt update
sudo apt install -y python3 python3-venv nodejs npm git
```

**macOS**
```bash
brew install python@3.10 node git
```

## Detailed Installation Guide

### 1. Clone the repository
```bash
git clone https://github.com/tahoangphuc111/tht.git
cd tht
```

### 2. Set up a Virtual Environment

**Windows PowerShell**
```powershell
python -m venv venv
.\venv\Scripts\activate
```

**Linux / macOS Terminal**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

**Linux (Ubuntu/Debian)**
```bash
sudo apt-get update
sudo apt-get install -y libcairo2-dev pkg-config
```

**Python & Node.js**
```bash
pip install -r requirements.txt
npm install
```

### 4. Configuration
The system uses `config/local_settings.py` to manage environment-specific settings.

- Create a file named `config/local_settings.py`
- Example content:
```python
# config/local_settings.py
SECRET_KEY = 'your-secret-key-goes-here'
DEBUG = True
ALLOWED_HOSTS = ['*']

# Optional Database Configuration
# DATABASES = {
#     'default': {
#         'ENGINE': 'django.db.backends.sqlite3',
#         'NAME': 'path/to/your/db.sqlite3',
#     }
# }
```

### 5. Initialize the Database
```bash
python manage.py makemigrations
python manage.py migrate
```

### 6. Create an Admin Account
```bash
python manage.py createsuperuser
```

### 7. Compile SCSS to CSS
```bash
npm run build:css
```

## Running the Application

### Development Server
```bash
python manage.py runserver
```

### ASGI for WebSockets
Use Uvicorn or Daphne for production or full WebSocket support.
```bash
uvicorn config.asgi:application --port 8001
```

## Update Guide (Git)

To ensure your system is always running the latest and most stable version, follow these steps periodically:

### 1. Sync Source Code
Fetch the latest changes from the repository:
```bash
git fetch origin
git pull origin main
```

### 2. Update Environment
If new libraries have been added:
```bash
# Update Python libraries
pip install -r requirements.txt

# Update Node.js libraries
npm install
```

### 3. Update Database Schema
Apply any database changes:
```bash
python manage.py migrate
```

### 4. Rebuild Assets
If there are UI changes (CSS/JS):
```bash
npm run build:css
```

---

*Note: Always backup your database before performing major updates.*
