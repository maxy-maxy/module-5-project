const baseUrl = process.env.REACT_APP_API_URL || '';

function authHeaders(token) {
  return token ? { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
}

export async function fetchJSON(path, token, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: authHeaders(token),
    ...options,
  });
  return response.json();
}

export function loginUser(email, password) {
  return fetchJSON('/auth/login', null, {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function registerUser(name, email, password) {
  return fetchJSON('/auth/register', null, {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
}

export function fetchAllDecks() {
  return fetchJSON('/decks');
}

export function fetchMyDecks(token) {
  return fetchJSON('/decks/user', token);
}

export function fetchSubscriptions(token) {
  return fetchJSON('/subscriptions', token);
}

export function createDeck(token, name, description) {
  return fetchJSON('/decks', token, {
    method: 'POST',
    body: JSON.stringify({ name, description }),
  });
}

export function createFlashcard(token, deck_id, question, answer) {
  return fetchJSON(`/decks/${deck_id}/flashcards`, token, {
    method: 'POST',
    body: JSON.stringify({ question, answer }),
  });
}

export function subscribeDeck(token, deckId) {
  return fetchJSON('/subscriptions/subscribe', token, {
    method: 'POST',
    body: JSON.stringify({ deck_id: deckId }),
  });
}

export function unsubscribeDeck(token, deckId) {
  return fetchJSON('/subscriptions/unsubscribe', token, {
    method: 'POST',
    body: JSON.stringify({ deck_id: deckId }),
  });
}

export function fetchDeckFlashcards(token, deckId) {
  return fetchJSON(`/decks/${deckId}/flashcards`, token);
}

export function updateDeck(token, deckId, name, description) {
  return fetchJSON(`/decks/${deckId}`, token, {
    method: 'PUT',
    body: JSON.stringify({ name, description }),
  });
}

export function deleteDeck(token, deckId) {
  return fetchJSON(`/decks/${deckId}`, token, {
    method: 'DELETE',
  });
}

export function updateFlashcard(token, cardId, question, answer) {
  return fetchJSON(`/flashcards/${cardId}`, token, {
    method: 'PUT',
    body: JSON.stringify({ question, answer }),
  });
}

export function deleteFlashcard(token, cardId) {
  return fetchJSON(`/flashcards/${cardId}`, token, {
    method: 'DELETE',
  });
}
