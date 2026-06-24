import os
from dotenv import load_dotenv

# Find .env inside backend/ folder
base_dir = os.path.abspath(os.path.dirname(os.path.dirname(os.path.dirname(__file__))))
env_path = os.path.join(base_dir, '.env')

if os.path.exists(env_path):
    load_dotenv(env_path)

class Config:
    FLASK_ENV = os.getenv('FLASK_ENV', 'development')
    FLASK_PORT = int(os.getenv('FLASK_PORT', 5000))
    DATABASE_URL = os.getenv('DATABASE_URL', 'sqlite:///jarvis.db')
    ENVIRONMENT = os.getenv('ENVIRONMENT', 'development')

    @classmethod
    def validate(cls):
        """Validate required configuration values."""
        errors = []
        if not cls.DATABASE_URL:
            errors.append("DATABASE_URL is missing")
        return errors
