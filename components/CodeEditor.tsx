
import React from 'react';

interface CodeEditorProps {
  languageLabel: string;
  icon?: React.ReactNode;
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  readOnly?: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  languageLabel,
  icon,
  value,
  onChange,
  placeholder,
  readOnly = false,
}) => {
  return (
    <div className="bg-gray-800/50 rounded-lg border border-gray-700 h-full flex flex-col">
      {icon && (
         <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-700 text-lg font-semibold text-cyan-400">
            {icon}
            <span>{languageLabel}</span>
         </div>
      )}
      <div className="flex-grow p-1">
        <textarea
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          readOnly={readOnly}
          className="w-full h-full bg-transparent text-gray-300 font-mono text-sm p-3 resize-none focus:outline-none placeholder-gray-500"
          style={{ minHeight: '450px' }}
          spellCheck="false"
        />
      </div>
    </div>
  );
};
