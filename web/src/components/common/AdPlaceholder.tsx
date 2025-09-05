import { Megaphone } from 'lucide-react';

interface AdPlaceholderProps {
  width?: string;
  height?: string;
  label?: string;
}

const AdPlaceholder = ({
  width = 'w-full',
  height = 'h-24',
  label = 'Advertisement',
}: AdPlaceholderProps) => {
  return (
    <div
      className={`${width} ${height} bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center`}
    >
      <div className="text-center text-gray-500 dark:text-gray-400">
        <Megaphone className="mx-auto h-8 w-8" />
        <p className="text-sm mt-1">{label}</p>
      </div>
    </div>
  );
};

export default AdPlaceholder;
