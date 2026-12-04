import { Link } from 'react-router-dom';

const DOCS = {
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy',
    accent: 'Policy',
    intro:
      'RIDEX is a demonstration storefront. This policy explains what the demo actually stores and what it does not.',
    sections: [
      {
        heading: 'What we store',
        body: 'The storefront keeps your cart and wishlist in your browser\u2019s local storage so they survive a page reload. We also store an email address in our demonstration database when you subscribe to the newsletter, and the name, email, address and cart contents of a demonstration order when you complete the demo checkout.',
      },
      {
        heading: 'What we do not do',
        body: 'We do not collect payment details, run advertising or analytics trackers, or sell data to anyone. There is no account system, so no password is ever stored.',
      },
      {
        heading: 'Cookies and storage',
        body: 'Only local storage is used, for your cart, wishlist and cookie-notice preference. No advertising or third-party tracking cookies are set. Clearing your browser storage removes all of it.',
      },
      {
        heading: 'Your choices',
        body: 'You can clear your cart and wishlist at any time by emptying them or clearing browser storage. Newsletter and order records are demonstration data; do not submit information you would not want stored in a demo database.',
      },
      {
        heading: 'Contact',
        body: 'This is a fictional project with no real company behind it. Questions about this demo can go to the person who built it.',
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms &',
    accent: 'Conditions',
    intro:
      'By using this demonstration storefront you accept the following terms. It exists to show a design, not to sell motorcycles.',
    sections: [
      {
        heading: 'Demonstration only',
        body: 'All products, brands, models, prices and specifications are fictional and provided for demonstration purposes. Nothing on this site is an offer for sale, and no order placed here creates a contract.',
      },
      {
        heading: 'No payment',
        body: 'The checkout is simulated. No payment method is requested, no card is charged and no order is fulfilled or shipped. Do not enter real payment details anywhere on this site.',
      },
      {
        heading: 'Intellectual property',
        body: 'All brand names, model names and artwork on this site are original to this project or generated for it. No real manufacturer, product or trademark is represented.',
      },
      {
        heading: 'Riding safety',
        body: 'Motorcycling is dangerous. Always wear protective gear, ride within your ability and follow local laws. Specifications shown are indicative and may not reflect any real machine.',
      },
      {
        heading: 'Liability',
        body: 'This site is provided as-is, without warranties of any kind. The authors are not liable for any loss arising from use of the demonstration or reliance on its content.',
      },
    ],
  },
  shipping: {
    eyebrow: 'Support',
    title: 'Shipping &',
    accent: 'Returns',
    intro:
      'This is a demo store, so nothing ships and nothing can be returned. Here is how it would work in a real store.',
    sections: [
      {
        heading: 'Shipping',
        body: 'In a live store, in-stock accessories would dispatch within two working days and motorcycles would be delivered to a partner workshop for a pre-delivery inspection. Shipping shown at checkout in this demo is always free.',
      },
      {
        heading: 'Delivery times',
        body: 'Indicative only: accessories 3–7 working days, motorcycles 10–21 working days depending on region. No delivery is attempted for demonstration orders.',
      },
      {
        heading: 'Returns',
        body: 'A live store would accept unused accessories within 30 days in original packaging, and would handle motorcycle returns under consumer distance-selling rules. No returns are possible here because no goods are sold.',
      },
      {
        heading: 'Damaged or missing items',
        body: 'In a real order you would contact support with your order number within 48 hours of delivery. In this demo, the order number on your confirmation page is the only record that exists.',
      },
      {
        heading: 'Need help?',
        body: 'Use the demo order number from your confirmation page if you want to talk through the flow with whoever built this project.',
      },
    ],
  },
};

export default function Legal({ doc }) {
  const content = DOCS[doc] || DOCS.privacy;

  return (
    <div className="page">
      <div className="shell prose">
        <p className="eyebrow">{content.eyebrow}</p>
        <h1 className="page-title">
          {content.title} <span className="accent">{content.accent}</span>
        </h1>
        <p className="page-lede">{content.intro}</p>

        <div className="demo-banner" role="note">
          <strong>Demo notice.</strong> Brands, models and products shown are fictional and for demonstration only.
          Specifications are indicative. Riding is dangerous: always wear protective gear and follow local laws.
        </div>

        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        <p className="tiny muted">Last updated: demonstration content, no legal effect.</p>
        <Link to="/" className="link-arrow">
          Back to home
        </Link>
      </div>
    </div>
  );
}
