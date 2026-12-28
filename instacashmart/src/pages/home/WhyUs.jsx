import { WHY_US } from "../../data/site";
import { Link } from "react-router-dom";

const benefits = [
  [2, "Free doorstep pickup", "Choose a time that suits you. We come to you."],
  [0, "A check you can see", "Review your device’s condition with our pickup partner."],
  [4, "You decide", "Accept the final price or decline at no cost."],
  [1, "Paid on the spot", "Get paid when you accept the offer."],
  [3, "Your data stays private", "Your device is wiped to protect personal information."],
  [5, "Responsible recycling", "Unusable devices go to certified e-waste handlers."]
];

export function WhyUs() {
  return (
    <section id="why-us" className="benefit-gallery">
      <header>
        <p>Pickup and payment</p>
        <h2>Why sell with InstaCashMart?</h2>
      </header>
      <ol>
        {benefits.map(([id, title, text]) => (
          <li key={id}>
            <figure><img src={WHY_US[id].image} loading="lazy" alt="" /></figure>
            <div><h3>{title}</h3><p>{text}</p></div>
          </li>
        ))}
      </ol>
      <Link to="/devices">Start selling <span aria-hidden="true">→</span></Link>
    </section>
  );
}
