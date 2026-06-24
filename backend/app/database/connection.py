from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

def check_db_connection(app):
    """Verify that the database connects successfully."""
    try:
        with app.app_context():
            db.session.execute(db.text("SELECT 1"))
        return True
    except Exception as e:
        print(f"Database connection check failed: {str(e)}")
        return False
