from flask import Flask, jsonify
from flask_cors import CORS
# Support both package relative imports and direct script execution
try:
    from .config import Config
    from .extensions import db, jwt
    from .routes.auth import auth_bp, blacklist
    from .routes.decks import decks_bp
    from .routes.flashcards import flashcards_bp
    from .routes.subscriptions import subscriptions_bp
except Exception:
    from config import Config
    from extensions import db, jwt
    from routes.auth import auth_bp, blacklist
    from routes.decks import decks_bp
    from routes.flashcards import flashcards_bp
    from routes.subscriptions import subscriptions_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    CORS(app)
    db.init_app(app)
    jwt.init_app(app)
    app.register_blueprint(auth_bp)
    app.register_blueprint(decks_bp)
    app.register_blueprint(flashcards_bp)
    app.register_blueprint(subscriptions_bp)

    @app.route('/')
    def index():
        return jsonify({'message': 'StudyMate API is running'})

    @jwt.token_in_blocklist_loader
    def check_if_token_revoked(jwt_header, jwt_payload):
        return jwt_payload['jti'] in blacklist

    with app.app_context():
        db.create_all()

    return app


if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5000)
