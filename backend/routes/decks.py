from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
try:
    from ..extensions import db
    from ..models import Deck, Flashcard, User
except Exception:
    from extensions import db
    from models import Deck, Flashcard, User

decks_bp = Blueprint('decks', __name__, url_prefix='/decks')

@decks_bp.route('', methods=['GET'])
def get_all_decks():
    decks = Deck.query.all()
    return jsonify({'decks': [deck.to_dict() for deck in decks]})

@decks_bp.route('/user', methods=['GET'])
@jwt_required()
def get_user_decks():
    user_id = get_jwt_identity()
    decks = Deck.query.filter_by(owner_id=user_id).all()
    return jsonify({'decks': [deck.to_dict() for deck in decks]})

@decks_bp.route('', methods=['POST'])
@jwt_required()
def create_deck():
    user_id = get_jwt_identity()
    data = request.get_json() or {}
    deck = Deck(name=data.get('name', ''), description=data.get('description', ''), owner_id=user_id)
    db.session.add(deck)
    db.session.commit()
    return jsonify(deck.to_dict()), 201

@decks_bp.route('/<int:deck_id>', methods=['PUT'])
@jwt_required()
def update_deck(deck_id):
    user_id = get_jwt_identity()
    deck = Deck.query.get_or_404(deck_id)
    if deck.owner_id != user_id:
        return jsonify({'message': 'Unauthorized'}), 403
    data = request.get_json() or {}
    deck.name = data.get('name', deck.name)
    deck.description = data.get('description', deck.description)
    db.session.commit()
    return jsonify(deck.to_dict())

@decks_bp.route('/<int:deck_id>', methods=['DELETE'])
@jwt_required()
def remove_deck(deck_id):
    user_id = get_jwt_identity()
    deck = Deck.query.get_or_404(deck_id)
    if deck.owner_id != user_id:
        return jsonify({'message': 'Unauthorized'}), 403
    db.session.delete(deck)
    db.session.commit()
    return jsonify({'message': 'Deck removed'})

@decks_bp.route('/<int:deck_id>/flashcards', methods=['GET'])
@jwt_required()
def get_flashcards(deck_id):
    user_id = get_jwt_identity()
    deck = Deck.query.get_or_404(deck_id)
    if deck.owner_id != user_id and deck not in User.query.get(user_id).subscriptions:
        return jsonify({'message': 'Unauthorized'}), 403
    return jsonify({'flashcards': [card.to_dict() for card in deck.flashcards]})

@decks_bp.route('/<int:deck_id>/flashcards', methods=['POST'])
@jwt_required()
def create_flashcard(deck_id):
    user_id = get_jwt_identity()
    data = request.get_json() or {}
    deck = Deck.query.get_or_404(deck_id)
    if deck.owner_id != user_id:
        return jsonify({'message': 'Unauthorized'}), 403
    flashcard = Flashcard(question=data.get('question', ''), answer=data.get('answer', ''), deck_id=deck.id)
    db.session.add(flashcard)
    db.session.commit()
    return jsonify(flashcard.to_dict()), 201
