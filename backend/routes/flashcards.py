from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
try:
    from ..extensions import db
    from ..models import Flashcard, Deck
except Exception:
    from extensions import db
    from models import Flashcard, Deck

flashcards_bp = Blueprint('flashcards', __name__, url_prefix='/flashcards')

@flashcards_bp.route('/<int:card_id>', methods=['PUT'])
@jwt_required()
def update_flashcard(card_id):
    user_id = get_jwt_identity()
    card = Flashcard.query.get_or_404(card_id)
    if card.deck.owner_id != user_id:
        return jsonify({'message': 'Unauthorized'}), 403
    data = request.get_json() or {}
    card.question = data.get('question', card.question)
    card.answer = data.get('answer', card.answer)
    db.session.commit()
    return jsonify(card.to_dict())

@flashcards_bp.route('/<int:card_id>', methods=['DELETE'])
@jwt_required()
def remove_flashcard(card_id):
    user_id = get_jwt_identity()
    card = Flashcard.query.get_or_404(card_id)
    if card.deck.owner_id != user_id:
        return jsonify({'message': 'Unauthorized'}), 403
    db.session.delete(card)
    db.session.commit()
    return jsonify({'message': 'Flashcard deleted'})
