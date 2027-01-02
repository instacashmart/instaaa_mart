import { useApp } from "../../context/AppContext";
import { CITIES } from "../../data/site";
import { Link } from "react-router-dom";
import { useSellerReviews } from "../../components/reviews/sellerReviews";
import conversation from "../../assets/conversation.webp";
import "./stories.css";

function Stars({ rating }) {
  if (!rating) return null;
  return (
    <span role="img" aria-label={rating + " out of 5 stars"} className="story-stars">
      {[1, 2, 3, 4, 5].map(n => (
        <svg key={n} viewBox="0 0 20 20" aria-hidden="true" fill={n <= rating ? "#ffb323" : "#dee3eb"}>
          <path d="M9 2q1-2 2 0l2.1 4.2 4.7.7q2.1.3.6 1.8L15 12l.8 4.8q.3 2-1.5 1L10 15.6l-4.3 2.2q-1.8 1-1.5-1L5 12 1.6 8.7q-1.5-1.5.6-1.8l4.7-.7Z"/>
        </svg>
      ))}
    </span>
  );
}

function SellerStory({ review }) {
  const { name, initials, meta, text, product, photo, badge, rating } = review;
  return (
    <article className="seller-story">
      <header>
        <span className="monogram" aria-hidden="true">{initials}</span>
        <div><h3>{name}</h3><p>{meta}</p></div>
        <Stars rating={rating}/>
      </header>
      <blockquote>{text.replace(/^"|"$/g, "")}</blockquote>
      {product && (
        <div className="sale-stub">
          <img src={photo} alt="" loading="lazy" />
          <span>{product}</span>
          <strong><small>Sold for</small>{badge}</strong>
        </div>
      )}
    </article>
  );
}

export function HomeReviews() {
  const reviews = useSellerReviews();
  const { city } = useApp();
  const pickupCity = CITIES.find(place => place.name === city);
  return (
    <section id="reviews" className="stories" aria-labelledby="story-title">
      <header>
        <img src={conversation} loading="lazy" alt="" />
        <h2 id="story-title">What sellers say</h2>
        {pickupCity && (
          <p className="mt-2 text-sm font-semibold text-brand-700">
            <i className="fa-solid fa-location-dot mr-1" aria-hidden="true" /> Pickup available in {pickupCity.name}
          </p>
        )}
      </header>
      <div className="story-grid">
        {reviews.slice(0, 3).map(review => <SellerStory key={review.key} review={review}/>)}
      </div>
      <div className="story-actions">
        <Link to="/reviews">All {reviews.length} reviews <span aria-hidden="true">↗</span></Link>
        <Link to="/feedback">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <path d="m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1Z M14 5l5 5"/>
          </svg>
          Write a review
        </Link>
      </div>
    </section>
  );
}
