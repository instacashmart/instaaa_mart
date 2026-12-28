import { Link } from "react-router-dom";
import { BackToHome } from "../components/BackToHome";
import { SellingSteps } from "../components/SellingSteps";

export function HowItWorksPage() {
  return (
    <main>
      <BackToHome />
      <section
        id="how-it-works"
        className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white py-8 lg:py-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SellingSteps heading="h1" />
          <div className="reveal mt-4 bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-xl shrink-0">
                <i className="fa-solid fa-shield-halved" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Worried about personal data on your old device?
                </h2>
                <p className="text-xs text-slate-500">
                  Every single purchased gadget undergoes DoD 5220.22-M
                  certified military standard data wipe with a digital
                  certificate.
                </p>
              </div>
            </div>
            <Link
              to="/sell"
              className="shrink-0 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition"
            >
              Sell Gadget Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
