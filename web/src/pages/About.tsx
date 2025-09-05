import StaticPage from '../components/common/StaticPage';

const AboutPage = () => {
  return (
    <StaticPage title="About Hindi AnimeX">
      <p>
        Welcome to Hindi AnimeX, your friendly guide to the world of finance,
        delivered with a unique anime twist!
      </p>
      <p>
        Our mission is to make learning about finance, cryptocurrency, and
        investing fun, accessible, and engaging for everyone, especially for
        audiences in India and across Asia. We believe that financial literacy
        is a superpower, and what better way to learn than with the help of
        charming anime characters and easy-to-understand stories?
      </p>

      <h2>What We Do</h2>
      <p>
        We combine real-time data from trusted financial APIs with the power of
        cutting-edge Artificial Intelligence to bring you:
      </p>
      <ul>
        <li>
          <strong>Live Market Data:</strong> Track the latest prices for
          cryptocurrencies, stocks, and foreign exchange.
        </li>
        <li>
          <strong>Powerful Calculators:</strong> Plan your financial future with
          our easy-to-use tools for SIP, compound interest, loans, and more.
        </li>
        <li>
          <strong>AI-Powered Explanations:</strong> Confused about a financial
          term or a calculation result? Our AI sensei will explain it to you in
          a simple, encouraging anime-style story.
        </li>
        <li>
          <strong>Multilingual Content:</strong> Access all our content in
          English, Hindi, Bengali, Japanese, Chinese, and Korean.
        </li>
      </ul>

      <h2>Our Philosophy</h2>
      <p>
        We are a "deploy once, maintain rarely" project. This means we don't
        have user accounts, we don't store your data, and we don't have a big,
        clunky database. Everything is designed to be lightweight, secure, and
        efficient, running on modern serverless technology.
      </p>
      <p>
        Thank you for joining us on this adventure. We hope Hindi AnimeX helps
        you on your journey to financial empowerment!
      </p>
    </StaticPage>
  );
};

export default AboutPage;
