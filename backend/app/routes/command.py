from flask import Blueprint, request, jsonify
from backend.app.database.connection import db
from backend.app.models.chat import ChatSession, ChatMessage
from backend.app.services.jarvis import execute_jarvis_command

command_bp = Blueprint('command', __name__)

@command_bp.route('/command', methods=['POST'])
def process_command():
    """Receive a user text/speech command, execute it, persist in database, and return output."""
    data = request.get_json() or {}
    command_text = data.get("command", "").strip()
    session_id = data.get("session_id", "").strip()

    if not command_text:
        return jsonify({"error": "No command provided"}), 400

    # Ensure a valid session exists, or create a new one
    session = None
    if session_id:
        session = ChatSession.query.get(session_id)
    
    if not session:
        # Generate clean dynamic title (first 3 words of command)
        words = command_text.split()
        title = " ".join(words[:4]) + ("..." if len(words) > 4 else "")
        if not title:
            title = "New Command Session"
        session = ChatSession(title=title)
        db.session.add(session)
        db.session.commit()

    # 1. Log User Message to Database
    user_msg = ChatMessage(session_id=session.id, sender="user", content=command_text)
    db.session.add(user_msg)

    # 2. Execute Command
    response_text = execute_jarvis_command(command_text)

    # 3. Log Jarvis Response to Database
    jarvis_msg = ChatMessage(session_id=session.id, sender="jarvis", content=response_text)
    db.session.add(jarvis_msg)
    
    db.session.commit()

    return jsonify({
        "session_id": session.id,
        "session_title": session.title,
        "response": response_text
    }), 200
