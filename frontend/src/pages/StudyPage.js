import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchDeckFlashcards, createFlashcard } from '../services/api';

export default function StudyPage() {
  const { deckId } = useParams();
  const { token } = useAuth();
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState({});
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [message, setMessage] = useState('');

  const loadCards = async () => {
    if (!deckId || deckId === '0') return;
    const data = await fetchDeckFlashcards(token, deckId);
    if (data.flashcards) {
      setCards(data.flashcards);
    }
  };

  useEffect(() => {
    loadCards();
  }, [deckId, token]);

  const handleAddCard = async (event) => {
    event.preventDefault();
    if (!question || !answer) return;
    const data = await createFlashcard(token, deckId, question, answer);
    if (data.id) {
      setQuestion('');
      setAnswer('');
      setMessage('Flashcard added');
      loadCards();
      return;
    }
    setMessage(data.message || 'Unable to add card');
  };

  return (
    <section className="study-page">
      <div className="study-header">
        <h2>Study Deck</h2>
        <p>Use flashcards to review and track your progress.</p>
      </div>
      <div className="card-grid">
        {cards.length ? cards.map((card) => (
          <div
            key={card.id}
            className={`flashcard ${flipped[card.id] ? 'flipped' : ''}`}
            onClick={() => setFlipped((prev) => ({ ...prev, [card.id]: !prev[card.id] }))}
          >
            <div className="front">{card.question}</div>
            <div className="back">{card.answer}</div>
          </div>
        )) : <p>No flashcards available.</p>}
      </div>
      <form onSubmit={handleAddCard} className="card-form">
        <h3>Add Flashcard</h3>
        <label>
          Question
          <textarea value={question} onChange={(e) => setQuestion(e.target.value)} required />
        </label>
        <label>
          Answer
          <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} required />
        </label>
        <button type="submit">Add Card</button>
        {message && <div className="success-message">{message}</div>}
      </form>
    </section>
  );
}
