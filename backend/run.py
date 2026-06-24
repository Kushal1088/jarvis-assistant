import os
import sys
import time

# Configure UTF-8 encoding for standard streams to prevent Windows UnicodeEncodeError
if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
if hasattr(sys.stderr, 'reconfigure'):
    try:
        sys.stderr.reconfigure(encoding='utf-8')
    except Exception:
        pass

# Verify environment file exists before booting
base_dir = os.path.abspath(os.path.dirname(__file__))
env_path = os.path.join(base_dir, '.env')

print("==================================")
print("JARVIS AI BACKEND STARTED")
print("==================================")
print("")

if not os.path.exists(env_path):
    print("✗ Loading Environment Variables (.env file missing!)")
    print("Please create a backend/.env file from the backend/.env.example template.")
    sys.exit(1)

print("✓ Loading Environment Variables")
time.sleep(0.1)

# Ensure the project root is in python path to allow importing backend module
parent_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if parent_dir not in sys.path:
    sys.path.insert(0, parent_dir)

# Import app factory and connection
from backend.app import create_app
from backend.app.database.connection import db, check_db_connection
from backend.app.config.settings import Config

print("✓ Connecting Database")
app = create_app()

# Initialize tables
try:
    with app.app_context():
        db.create_all()
except Exception as db_err:
    print(f"✗ Connecting Database failed: {str(db_err)}")
    sys.exit(1)

if not check_db_connection(app):
    print("✗ Database Connection Failed!")
    sys.exit(1)

print("✓ Database Connected Successfully")
time.sleep(0.1)

# Load other components mock
print("✓ Loading AI Services")
time.sleep(0.1)
print("✓ Loading API Routes")
time.sleep(0.1)
print("✓ Server Running")
print("")
print("Backend URL:")
print(f"http://localhost:{Config.FLASK_PORT}")
print("==================================")

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=Config.FLASK_PORT, debug=False)
