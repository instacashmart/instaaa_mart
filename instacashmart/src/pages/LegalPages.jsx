import { Link } from "react-router-dom";
import { BackToHome } from "../components/BackToHome";

const EMAIL = "instacashmart@gmail.com";
const Email = () => (
  <a href={`mailto:${EMAIL}`} className="font-bold text-brand-700 underline">{EMAIL}</a>
);

function LegalPage({ title, children }) {
  return (
    <main>
      <BackToHome />
      <article className="mx-3 mt-4 mb-10 max-w-3xl space-y-4 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-700 sm:mx-4 sm:p-8 md:mx-auto [&_h2]:pt-2 [&_h2]:text-base [&_h2]:font-extrabold [&_h2]:text-slate-900 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
        <h1 className="text-2xl font-extrabold text-slate-900">{title}</h1>
        <p className="text-xs text-slate-500">Last updated: 28 December 2026</p>
        {children}
      </article>
    </main>
  );
}

export function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        InstaCashMart (www.instacashmart.in) buys used phones, laptops and other
        devices, and lists used bikes and cars. This page explains what
        information we collect and how we use it.
      </p>
      <h2>Information from your Google account</h2>
      <p>
        When you choose “Continue with Google”, we receive your name, email
        address and profile photo. We use them to sign you in, show your profile
        and connect your orders to you. We never see your Google password, and we
        do not access your Gmail, contacts, Drive or other Google data.
      </p>
      <h2>Information you give us</h2>
      <ul>
        <li>Pickup and order details: phone number, address, city, date and time.</li>
        <li>Device details: model, condition, problems, accessories and expected price.</li>
        <li>Vehicle listings: vehicle details, photo, name and phone number.</li>
        <li>Reviews and feedback you send.</li>
      </ul>
      <p>
        If you allow location access, we use it to suggest your city. If you accept analytics cookies, we use Google Analytics and Vercel Web Analytics to measure visits and page views. Change your choice in Cookie settings in the footer.
      </p>
      <h2>How we use and share it</h2>
      <p>
        We use this information to give quotes, arrange pickups, complete orders,
        answer you and improve the service. We do not sell your information or use
        your Google account data for advertising. We share it only with people who
        help us complete your order, service providers that run the site (such as
        Google Firebase and Vercel), or when the law requires it. Vehicle listings
        and reviews that we approve are shown publicly.
      </p>
      <h2>Storage and deletion</h2>
      <p>
        Your information is stored in Google Firebase and only authorised
        InstaCashMart staff can manage it. We keep it for as long as needed for
        your orders and our legal duties. To see, correct or delete your
        information, email <Email />. You can also remove our access at any time
        in your Google Account settings.
      </p>
      <h2>Contact</h2>
      <p>For any privacy question, email <Email />.</p>
    </LegalPage>
  );
}

export function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>By using www.instacashmart.in you agree to these terms.</p>
      <h2>Prices and inspection</h2>
      <p>
        Online prices are estimates based on the details you give. The final price
        is confirmed after we inspect the device. If you do not accept the final
        price, you can keep your device.
      </p>
      <h2>What you must confirm</h2>
      <ul>
        <li>You own the device or vehicle, or have permission to sell it.</li>
        <li>It is not stolen, and the details you give are true.</li>
        <li>You have backed up your data and removed your accounts and screen locks.</li>
      </ul>
      <h2>Vehicle listings</h2>
      <p>We review listings and may refuse or remove any that are false or unlawful.</p>
      <h2>Your information</h2>
      <p>
        Our <Link to="/privacy" className="font-bold text-brand-700 underline">Privacy Policy</Link>{" "}
        explains how we handle your information.
      </p>
      <h2>Law and contact</h2>
      <p>These terms follow the laws of India. For questions, email <Email />.</p>
    </LegalPage>
  );
}
