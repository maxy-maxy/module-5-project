import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="home-page">
      <div className="hero-box">
        <h1>Welcome to StudyMate</h1>
        <p>Build and share flashcard decks. Track progress and collaborate with classmates.</p>
        <div className="hero-actions">
          <Link className="button" to="/register">Get Started</Link>
          <Link className="button button-secondary" to="/login">Login</Link>
        </div>
      </div>
      <div className="feature-grid">
        <article>
          <h2>Study in Sessions</h2>
          <p>Flip through cards and practice with personalized study decks.</p>
        </article>
        <article>
          <h2>Create Collections</h2>
          <p>Add decks, questions, and answers for repeat review.</p>
        </article>
        <article>
          <h2>Collaborate securely</h2>
          <p>Subscribe to shared decks and keep private content protected.</p>
        </article>
      </div>
    </section>
  );
}
