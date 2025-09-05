
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { CodeEditor } from './components/CodeEditor';
import { PythonIcon, AndroidIcon, ArrowRightIcon, BrainCircuitIcon } from './components/Icons';
import { convertPythonToAndroid } from './services/geminiService';
import type { AndroidCode } from './types';

type OutputTab = 'kotlin' | 'xml';

const App: React.FC = () => {
  const [pythonCode, setPythonCode] = useState<string>('');
  const [androidCode, setAndroidCode] = useState<AndroidCode | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<OutputTab>('kotlin');

  const placeholderPython = `
# Simple calculator
def add(x, y):
    return x + y

def subtract(x, y):
    return x - y

num1 = float(input("Enter first number: "))
num2 = float(input("Enter second number: "))

print(f"{num1} + {num2} = {add(num1, num2)}")
print(f"{num1} - {num2} = {subtract(num1, num2)}")
  `.trim();

  const handleConvert = useCallback(async () => {
    if (!pythonCode.trim()) {
      setError('Please enter some Python code to convert.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAndroidCode(null);

    try {
      const result = await convertPythonToAndroid(pythonCode);
      setAndroidCode(result);
      setActiveTab('kotlin');
    } catch (err) {
      console.error(err);
      setError('Failed to convert code. The AI model might be unavailable or the request failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [pythonCode]);
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result;
        if (typeof text === 'string') {
          setPythonCode(text);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="bg-yellow-900/30 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-lg relative mb-8 max-w-4xl mx-auto text-center">
          <strong className="font-bold">Important:</strong>
          <span className="block sm:inline ml-2">This tool generates Android source code (Kotlin/XML), not a functional APK file.</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Input Panel */}
          <div className="flex flex-col gap-4">
            <CodeEditor
              languageLabel="Python"
              icon={<PythonIcon />}
              value={pythonCode}
              onChange={(e) => setPythonCode(e.target.value)}
              placeholder={placeholderPython}
              readOnly={isLoading}
            />
             <div className="flex items-center justify-between gap-4">
              <label htmlFor="file-upload" className="relative cursor-pointer bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200 text-sm">
                  <span>Upload .py File</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".py" onChange={handleFileChange} />
              </label>
              <button
                onClick={handleConvert}
                disabled={isLoading}
                className="flex items-center justify-center gap-3 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out shadow-lg transform hover:scale-105"
              >
                {isLoading ? (
                  <>
                    <BrainCircuitIcon className="animate-pulse" />
                    <span>AI is Thinking...</span>
                  </>
                ) : (
                  <>
                    <span>Convert</span>
                    <ArrowRightIcon />
                  </>
                )}
              </button>
            </div>
          </div>
          
          {/* Output Panel */}
          <div className="bg-gray-800/50 rounded-lg border border-gray-700 min-h-[500px] flex flex-col">
            <div className="flex items-center p-2 border-b border-gray-700">
               <div className="flex items-center gap-2 text-lg font-semibold text-cyan-400 pl-2">
                  <AndroidIcon />
                  <span>Android Output</span>
               </div>
               <div className="ml-auto flex border border-gray-600 rounded-lg p-0.5">
                  <button onClick={() => setActiveTab('kotlin')} className={`px-3 py-1 text-sm rounded-md ${activeTab === 'kotlin' ? 'bg-indigo-500 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                      MainActivity.kt
                  </button>
                  <button onClick={() => setActiveTab('xml')} className={`px-3 py-1 text-sm rounded-md ${activeTab === 'xml' ? 'bg-indigo-500 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                      activity_main.xml
                  </button>
               </div>
            </div>
            <div className="flex-grow p-1">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-gray-400">
                    <BrainCircuitIcon className="mx-auto h-12 w-12 animate-pulse text-indigo-400" />
                    <p className="mt-4 text-lg">Generating Android code...</p>
                    <p className="text-sm">This may take a moment.</p>
                  </div>
                </div>
              ) : error ? (
                <div className="flex items-center justify-center h-full p-4">
                  <div className="text-center text-red-400 bg-red-900/50 border border-red-700 rounded-lg p-6">
                    <h3 className="font-bold text-lg mb-2">Conversion Failed</h3>
                    <p>{error}</p>
                  </div>
                </div>
              ) : androidCode ? (
                <CodeEditor
                  languageLabel={activeTab === 'kotlin' ? 'Kotlin' : 'XML'}
                  value={activeTab === 'kotlin' ? androidCode.kotlin : androidCode.xml}
                  readOnly={true}
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-gray-500">
                    <p>Generated code will appear here.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
