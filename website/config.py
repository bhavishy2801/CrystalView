# EMCD Web Application Configuration

# Flask Settings
DEBUG = True
TESTING = False
SECRET_KEY = 'emcd-web-app-secret-key-2026'

# File Upload Settings
MAX_CONTENT_LENGTH = 50 * 1024 * 1024  # 50MB
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'struct', 'txt', 'csv'}

# Server Settings
HOST = '0.0.0.0'
PORT = 5000
THREADED = True

# Application Settings
APPLICATION_NAME = 'EMCD Suite'
APPLICATION_VERSION = '1.0.0'
