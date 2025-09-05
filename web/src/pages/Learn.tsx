import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getAiExplanation } from '../api/internal';
import { Button } from '../components/ui/Button';
import { Loader2, BookOpen } from 'lucide-react';

const topics = [
  'What is a Blockchain?',
  'What is Compound Interest?',
  'Understanding Stocks and Shares',
  'What is an ETF?',
  'Basics of Cryptocurrency',
  'What is Inflation?',
  'Diversification in Investing',
  'Risk Management Strategies',
];

const LearnPage = () => {
  const { t, i18n } = useTranslation();
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTopicClick = async (topic: string) => {
    setSelectedTopic(topic);
    setContent('');
    setLoading(true);
    setError(null);
    try {
      const response = await getAiExplanation({
        promptType: 'learn_topic',
        instrument: topic,
        lang: i18n.language,
      });
      setContent(response.text);
    } catch (err) {
      setError('Failed to fetch explanation. Our AI sensei might be busy. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">{t('learn')}</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Select a topic to get a simple, anime-style explanation from our AI sensei.
      </p>

      <div className="flex flex-wrap gap-4 mb-8">
        {topics.map((topic) => (
          <Button
            key={topic}
            variant={selectedTopic === topic ? 'primary' : 'secondary'}
            onClick={() => handleTopicClick(topic)}
          >
            {topic}
          </Button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md min-h-[300px]">
        {loading && (
          <div className="flex justify-center items-center h-full">
            <Loader2 className="animate-spin h-12 w-12 text-primary" />
            <p className="ml-4">Our AI sensei is thinking...</p>
          </div>
        )}
        {error && <p className="text-red-500 text-center">{error}</p>}

        {!loading && !error && content && (
            <div className="prose prose-lg dark:prose-invert max-w-none">
                <h2 className="text-2xl font-bold mb-4">{selectedTopic}</h2>
                {/* Render newlines correctly */}
                {content.split('\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </div>
        )}

        {!loading && !content && !error && (
            <div className="flex flex-col justify-center items-center h-full text-center text-gray-500">
                <BookOpen size={48} className="mb-4"/>
                <p>Select a topic above to begin your learning journey!</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default LearnPage;
