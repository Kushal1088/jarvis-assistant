from flask import Flask
from backend.app.config.settings import Config
from backend.app.database.connection import db

def create_app():
    """Application factory for Flask backend initialization."""
    app = Flask(__name__)
    
    # Apply Configurations
    app.config['SQLALCHEMY_DATABASE_URI'] = Config.DATABASE_URL
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    # Bind Database
    db.init_app(app)

    # Register blueprints with API prefix
    from backend.app.routes.health import health_bp
    from backend.app.routes.command import command_bp
    from backend.app.routes.history import history_bp
    
    app.register_blueprint(health_bp, url_prefix='/api')
    app.register_blueprint(command_bp, url_prefix='/api')
    app.register_blueprint(history_bp, url_prefix='/api')

    # Custom CORS headers hook
    @app.after_request
    def add_cors_headers(response):
        response.headers['Access-Control-Allow-Origin'] = '*'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type,Authorization'
        response.headers['Access-Control-Allow-Methods'] = 'GET,PUT,POST,DELETE,OPTIONS'
        return response

    return app
