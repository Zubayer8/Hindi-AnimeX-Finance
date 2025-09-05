import StaticPage from '../components/common/StaticPage';
import { Mail } from 'lucide-react';

const ContactPage = () => {
  return (
    <StaticPage title="Contact Us">
      <p>
        Have questions, feedback, or suggestions? We'd love to hear from you!
      </p>
      <p>
        Since we don't have a backend database to store messages, the best way
        to reach us is by email.
      </p>

      <div className="mt-6">
        <a
          href="mailto:contact@hindi-animex.top"
          className="inline-flex items-center gap-3 px-6 py-3 font-semibold text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors"
        >
          <Mail size={20} />
          <span>contact@hindi-animex.top</span>
        </a>
      </div>

      <h2 className="mt-8">Business Inquiries</h2>
      <p>
        For any business or partnership inquiries, please reach out to us at
        the same email address.
      </p>
    </StaticPage>
  );
};

export default ContactPage;
