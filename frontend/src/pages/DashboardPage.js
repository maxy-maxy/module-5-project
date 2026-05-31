import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  fetchAllDecks,
  fetchMyDecks,
  fetchSubscriptions,
  createDeck,
  subscribeDeck,
  unsubscribeDeck,
  deleteDeck,
  updateDeck,
} from '../services/api';

export default function DashboardPage() {
  const { token, user } = useAuth();
  const [decks, setDecks] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [exploreDecks, setExploreDecks] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadData = async () => {
    const deckData = await fetchMyDecks(token);
    const subData = await fetchSubscriptions(token);
    const allDeckData = await fetchAllDecks();
    if (deckData.decks) setDecks(deckData.decks);
    if (subData.subscriptions) setSubscriptions(subData.subscriptions);
    if (allDeckData.decks) setExploreDecks(allDeckData.decks);
  };

  useEffect(() => {
    if (token) {
      loadData();
    }
  }, [token]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name) return;
    if (editId) {
      await updateDeck(token, editId, name, description);
      setEditId(null);
    } else {
      await createDeck(token, name, description);
    }
    setName('');
    setDescription('');
    loadData();
  };

  const handleEdit = (deck) => {
    setEditId(deck.id);
    setName(deck.name);
    setDescription(deck.description);
  };

  const handleDelete = async (id) => {
    await deleteDeck(token, id);
    loadData();
  };

  const handleSubscribe = async (id) => {
    const result = await subscribeDeck(token, id);
    if (result.message) setError(result.message);
    loadData();
  };

  const handleUnsubscribe = async (id) => {
    await unsubscribeDeck(token, id);
    loadData();
  };

  return (
    <section className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h2>My Dashboard</h2>
          <p>Welcome back, {user?.name || 'Student'}.</p>
        </div>
        <button
          className="button"
          onClick={() => {
            if (decks.length) {
              navigate(`/study/${decks[0].id}`);
            }
          }}
        >
          Start Study Session
        </button>
      </div>
      <div className="dashboard-grid">
        <div className="panel">
          <h3>{editId ? 'Edit Deck' : 'Create New Deck'}</h3>
          <form onSubmit={handleSubmit} className="deck-form">
            <label>
              Deck name
              <input value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label>
              Description
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
            </label>
            <button type="submit">{editId ? 'Update' : 'Create'}</button>
            {error && <div className="error-message">{error}</div>}
          </form>
        </div>
        <div className="panel">
          <h3>Your Decks</h3>
          <div className="deck-list">
            {decks.length ? decks.map((deck) => (
              <article key={deck.id} className="deck-card">
                <div>
                  <h4>{deck.name}</h4>
                  <p>{deck.description}</p>
                </div>
                <div className="deck-actions">
                  <button onClick={() => handleEdit(deck)}>Edit</button>
                  <button onClick={() => handleDelete(deck.id)}>Delete</button>
                  <Link className="button-small" to={`/study/${deck.id}`}>Study</Link>
                </div>
              </article>
            )) : <p>No decks created yet.</p>}
          </div>
        </div>
      </div>
      <div className="panel">
        <h3>Subscriptions</h3>
        <div className="subscription-list">
          {subscriptions.length ? subscriptions.map((sub) => (
            <article key={sub.deck_id} className="subscription-card">
              <div>
                <h4>{sub.name}</h4>
                <p>{sub.description}</p>
              </div>
              <div>
                <button onClick={() => handleUnsubscribe(sub.deck_id)}>Unsubscribe</button>
                <Link className="button-small" to={`/study/${sub.deck_id}`}>Study</Link>
              </div>
            </article>
          )) : <p>No subscriptions yet.</p>}
        </div>
      </div>
      <div className="panel">
        <h3>Explore Decks</h3>
        <div className="deck-list">
          {exploreDecks.length ? exploreDecks.map((deck) => (
            <article key={deck.id} className="deck-card">
              <div>
                <h4>{deck.name}</h4>
                <p>{deck.description}</p>
              </div>
              <div className="deck-actions">
                <button onClick={() => handleSubscribe(deck.id)}>Subscribe</button>
                <Link className="button-small" to={`/study/${deck.id}`}>Study</Link>
              </div>
            </article>
          )) : <p>No public decks found.</p>}
        </div>
      </div>
    </section>
  );
}
