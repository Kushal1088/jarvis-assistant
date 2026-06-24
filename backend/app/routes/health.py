from flask import Blueprint, jsonify
from backend.app.database.connection import db

health_bp = Blueprint('health', __name__)

@health_bp.route('/health', methods=['GET'])
def health_check():
    """API health check route verifying server and database connectivity."""
    db_connected = "connected"
    try:
        # Simple query verification
        db.session.execute(db.text("SELECT 1"))
    except Exception:
        db_connected = "disconnected"

    return jsonify({
        "status": "success",
        "database": db_connected,
        "server": "running"
    }), 200
