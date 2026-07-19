import React from 'react';

interface FormattedTextProps {
  text: string;
  className?: string;
}

export const FormattedText: React.FC<FormattedTextProps> = ({ text, className = '' }) => {
  // Parse inline bold markdown (**text**)
  const renderInline = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-extrabold text-white/95">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return <em key={index} className="italic text-yellow-300/90">{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  const lines = text.split('\n');

  return (
    <div className={`space-y-1.5 font-medium ${className}`}>
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={idx} className="h-1" />;
        }

        // Bullet point list item
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2 ml-2 my-0.5">
              <span className="text-blue-400 font-bold">•</span>
              <div>{renderInline(trimmed.substring(2))}</div>
            </div>
          );
        }

        // Numbered list item
        const numberMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
        if (numberMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 ml-2 my-0.5">
              <span className="text-purple-400 font-bold font-mono text-[10px]">{numberMatch[1]}.</span>
              <div>{renderInline(numberMatch[2])}</div>
            </div>
          );
        }

        return (
          <div key={idx} className="leading-relaxed">
            {renderInline(line)}
          </div>
        );
      })}
    </div>
  );
};
