import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ImageViewer } from './components/ImageViewer';
import { transformImage } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import { Spinner } from './components/Spinner';

const App: React.FC = () => {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (file: File | null) => {
    if (file) {
      setOriginalFile(file);
      setOriginalImageUrl(URL.createObjectURL(file));
      setGeneratedImageUrl(null);
      setError(null);
    }
  };
  
  const handleReset = () => {
      setOriginalFile(null);
      setOriginalImageUrl(null);
      setGeneratedImageUrl(null);
      setError(null);
      setIsLoading(false);
  };

  const handleTransform = useCallback(async () => {
    if (!originalFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const base64Data = await fileToBase64(originalFile);
      const mimeType = originalFile.type;
      
      const result = await transformImage(base64Data, mimeType);
      setGeneratedImageUrl(result);

    } catch (err) {
      console.error(err);
      setError('Failed to transform the image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [originalFile]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          {!originalImageUrl ? (
             <ImageUploader onFileChange={handleFileChange} />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <ImageViewer title="Original" imageUrl={originalImageUrl} />
                <ImageViewer 
                  title="Artistic Portrait" 
                  imageUrl={generatedImageUrl} 
                  isLoading={isLoading} 
                  error={error} 
                  downloadable={!!generatedImageUrl && !isLoading && !error}
                />
              </div>
              <div className="flex justify-center items-center space-x-4">
                <button
                  onClick={handleTransform}
                  disabled={isLoading}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out flex items-center shadow-lg hover:shadow-indigo-500/50"
                >
                  {isLoading && <Spinner />}
                  {isLoading ? 'Generating...' : 'Transform'}
                </button>
                 <button
                  onClick={handleReset}
                  disabled={isLoading}
                  className="bg-gray-600 hover:bg-gray-700 disabled:bg-gray-500 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300"
                >
                  Start Over
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
