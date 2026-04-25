# Hướng dẫn cài đặt CP Wiki

CP Wiki là một nền tảng cơ sở tri thức dành cho cộng đồng lập trình thi đấu, hỗ trợ các bài viết Markdown, quản lý danh mục, thảo luận, hệ thống câu đố tương tác, lịch sử phiên bản và một trình chấm bài trực tuyến (Online Judge) mini.

## Yêu cầu hệ thống

- Python 3.10+
- Node.js 18+
- Git

### 0. Cài đặt các công cụ cần thiết

**Windows**
- [Python 3.10+](https://www.python.org/downloads/windows/) (Đảm bảo đã tích chọn "Add Python to PATH")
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

## Hướng dẫn cài đặt chi tiết

### 1. Tải mã nguồn từ GitHub
```bash
git clone https://github.com/tahoangphuc111/tht.git
cd tht
```

### 2. Thiết lập môi trường ảo (Virtual Environment)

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

### 3. Cài đặt các thư viện phụ thuộc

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

### 4. Cấu hình hệ thống
Hệ thống sử dụng file `config/local_settings.py` để quản lý các thiết lập riêng biệt cho từng môi trường.

- Tạo file mới tại `config/local_settings.py`
- Nội dung ví dụ:
```python
# config/local_settings.py
SECRET_KEY = 'your-secret-key-goes-here'
DEBUG = True
ALLOWED_HOSTS = ['*']

# Cấu hình Database (Tùy chọn)
# DATABASES = {
#     'default': {
#         'ENGINE': 'django.db.backends.sqlite3',
#         'NAME': 'path/to/your/db.sqlite3',
#     }
# }
```

### 5. Khởi tạo Database
```bash
python manage.py makemigrations
python manage.py migrate
```

### 6. Tạo tài khoản quản trị
```bash
python manage.py createsuperuser
```

### 7. Biên dịch SCSS sang CSS
```bash
npm run build:css
```

## Chạy ứng dụng

### Server phát triển (Development)
```bash
python manage.py runserver
```

### Chạy với ASGI (Hỗ trợ WebSocket)
Sử dụng Uvicorn hoặc Daphne cho môi trường production hoặc để hỗ trợ đầy đủ tính năng WebSocket.
```bash
uvicorn config.asgi:application --port 8001
```

## Hướng dẫn cập nhật từ Git

Để đảm bảo hệ thống luôn chạy phiên bản mới nhất và ổn định nhất, hãy thực hiện các bước sau định kỳ:

### 1. Đồng bộ mã nguồn
Lấy các thay đổi mới nhất từ kho lưu trữ (repository):
```bash
git fetch origin
git pull origin main
```

### 2. Cập nhật môi trường
Nếu có các thư viện mới được thêm vào:
```bash
# Cập nhật thư viện Python
pip install -r requirements.txt

# Cập nhật thư viện Node.js
npm install
```

### 3. Cập nhật cấu trúc Database
Áp dụng các thay đổi về cơ sở dữ liệu:
```bash
python manage.py migrate
```

### 4. Build lại tài nguyên (Assets)
Nếu có thay đổi về giao diện (CSS/JS):
```bash
npm run build:css
```

---

*Lưu ý: Luôn sao lưu database trước khi thực hiện cập nhật lớn.*
