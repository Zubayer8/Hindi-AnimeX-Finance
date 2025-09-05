import StaticPage from '../components/common/StaticPage';

const PrivacyPolicyPage = () => {
  const lastUpdated = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <StaticPage title="Privacy Policy">
      <p className="lead">Last Updated: {lastUpdated}</p>
      <p>
        Welcome to Hindi AnimeX ("we," "us," or "our"). We are committed to
        protecting your privacy. This Privacy Policy explains how we collect,
        use, disclose, and safeguard your information when you visit our website
        [https://hindi-animex.top] (the "Site"). Please read this privacy policy
        carefully. If you do not agree with the terms of this privacy policy,
        please do not access the site.
      </p>

      <h2>Information We Collect</h2>
      <p>
        We do not have a user registration system or a database to store
        personal user data. The information we collect is limited and primarily
        non-personal.
      </p>

      <h3>Cookies and Web Beacons</h3>
      <p>
        Like any other website, Hindi AnimeX uses 'cookies'. These cookies are
        used to store information including visitors' preferences, and the pages
        on the website that the visitor accessed or visited. The information is
        used to optimize the users' experience by customizing our web page
        content based on visitors' browser type and/or other information.
      </p>
      <ul>
        <li>
          <strong>Language Preference:</strong> We use a cookie to remember your
          preferred language setting for future visits.
        </li>
        <li>
          <strong>Theme Preference:</strong> We use `localStorage` to remember
          your preferred theme (light/dark).
        </li>
        <li>
          <strong>Cookie Consent:</strong> We use a cookie to remember your
          choice regarding our cookie policy.
        </li>
      </ul>

      <h3>Third-Party Services</h3>
      <p>We use third-party services that may collect information.</p>
      <h4>1. Google AdSense</h4>
      <p>
        We use Google AdSense to display ads on our Site. Google uses cookies,
        including the DoubleClick DART cookie, to serve ads based on a user's
        prior visits to our website and other websites on the Internet. Users
        may opt out of the use of the DART cookie by visiting the Google Ad and
        Content Network privacy policy. For more information on how Google uses
        data when you use our Site, please visit{' '}
        <a href="https://www.google.com/policies/privacy/partners/" target="_blank" rel="noopener noreferrer">
          www.google.com/policies/privacy/partners/
        </a>.
      </p>
      <h4>2. Public APIs</h4>
      <p>
        Our Site fetches dynamic data from the following free, public third-party
        APIs. We do not send them any personal information, but your IP address
        may be visible to them as part of the standard HTTP request.
      </p>
      <ul>
        <li>CoinGecko: For cryptocurrency data.</li>
        <li>ExchangeRate.host: For foreign exchange rates.</li>
        <li>Public Metals APIs: For gold and silver prices.</li>
      </ul>
      <h4>3. AI Content Generation</h4>
      <p>
        Some content on our site is generated on-demand using an Artificial
        Intelligence (AI) service (e.g., OpenAI). We do not send any of your
        personal information to the AI service. The prompts sent to the AI are
        based on on-site actions and do not contain user data. AI-generated
        content is not stored or persisted on our servers.
      </p>

      <h2>How We Use Your Information</h2>
      <ul>
        <li>To operate and maintain the Site.</li>
        <li>To display personalized content and advertisements.</li>
        <li>To understand and analyze how you use our Site.</li>
        <li>To remember your preferences (language, theme).</li>
      </ul>

      <h2>Your Choices</h2>
      <p>
        You can choose to disable cookies through your individual browser
        options. To know more detailed information about cookie management with
        specific web browsers, it can be found at the browsers' respective
        websites.
      </p>
      <p>
        By using our website, you hereby consent to our Privacy Policy and agree
        to its terms.
      </p>
    </StaticPage>
  );
};

export default PrivacyPolicyPage;
