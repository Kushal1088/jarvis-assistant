from flask import Blueprint, jsonify, request
from backend.app.database.connection import db
from backend.app.models.chat import ChatSession, ChatMessage

history_bp = Blueprint('history', __name__)

@history_bp.route('/sessions', methods=['GET'])
def get_sessions():
    """Retrieve all historical chat sessions ordered by created time (newest first)."""
    sessions = ChatSession.query.order_by(ChatSession.created_at.desc()).all()
    return jsonify([session.to_dict() for session in sessions]), 200

@history_bp.route('/sessions', methods=['POST'])
def create_session():
    """Manually start an empty chat session."""
    data = request.get_json() or {}
    title = data.get("title", "New Chat").strip()
    session = ChatSession(title=title)
    db.session.add(session)
    db.session.commit()
    return jsonify(session.to_dict()), 201

@history_bp.route('/sessions/<session_id>', methods=['GET'])
def get_session_messages(session_id):
    """Retrieve all conversational messages associated with a session ID."""
    session = ChatSession.query.get(session_id)
    if not session:
        return jsonify({"error": "Session not found"}), 404
    
    messages = ChatMessage.query.filter_by(session_id=session_id).order_by(ChatMessage.timestamp.asc()).all()
    return jsonify([msg.to_dict() for msg in messages]), 200

@history_bp.route('/sessions/<session_id>', methods=['DELETE'])
def delete_session(session_id):
    """Delete a chat session and all its messages."""
    session = ChatSession.query.get(session_id)
    if not session:
        return jsonify({"error": "Session not found"}), 404
    
    db.session.delete(session)
    db.session.commit()
    return jsonify({"success": True, "message": "Session deleted"}), 200
