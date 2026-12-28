import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaqList } from "../../components/FaqList";

import { useApp } from "../../context/AppContext";
import { HomeReviews } from "./HomeReviews";
import { SellCategoryGrid } from "./SellCategoryGrid";
import { WhyUs } from "./WhyUs";


export function HomePage() {
  const { openTrack } = useApp();
  const [e] = useSearchParams();
  useEffect(() => {
    const t = e.get("track");
    if (t) {
      openTrack(t);
    }
  }, [e, openTrack]);
  return (
    <main className="storefront">
      <SellCategoryGrid />
      <WhyUs />
      <HomeReviews />
      <section id="faqs" className="sale-help" aria-labelledby="questions-title">
        <header>
          <h2 id="questions-title">Before you sell</h2>
          <Link to="/faqs">All FAQs <span aria-hidden="true">↗</span></Link>
        </header>
        <FaqList className="home-answers" />
      </section>
    </main>
  );
}
