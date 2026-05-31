from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
try:
    from ..extensions import db
    from ..models import Deck, User
except Exception:
    from extensions import db
    from models import Deck, User

subscriptions_bp = Blueprint('subscriptions', __name__, url_prefix='/subscriptions')

@subscriptions_bp.route('', methods=['GET'])
@jwt_required()
def get_subscriptions():
    user = User.query.get(get_jwt_identity())
    return jsonify({'subscriptions': [deck.to_dict() for deck in user.subscriptions]})

@subscriptions_bp.route('/subscribe', methods=['POST'])
@jwt_required()
def subscribe():
    user = User.query.get(get_jwt_identity())
    data = request.get_json() or {}
    deck = Deck.query.get_or_404(data.get('deck_id'))
    if deck in user.subscriptions:
        return jsonify({'message': 'Already subscribed'}), 400
    user.subscriptions.append(deck)
    db.session.commit()
    return jsonify({'message': 'Subscribed', 'deck_id': deck.id})

@subscriptions_bp.route('/unsubscribe', methods=['POST'])
@jwt_required()
def unsubscribe():
    user = User.query.get(get_jwt_identity())
    data = request.get_json() or {}
    deck = Deck.query.get_or_404(data.get('deck_id'))
    if deck not in user.subscriptions:
        return jsonify({'message': 'Not subscribed'}), 400
    user.subscriptions.remove(deck)
    db.session.commit()
    return jsonify({'message': 'Unsubscribed'})
