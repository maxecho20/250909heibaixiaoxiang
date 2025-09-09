import React from 'react';
import { Spinner } from './Spinner';

interface ImageViewerProps {
  title: string;
  imageUrl: string | null;
  isLoading?: boolean;
  error?: string | null;
  downloadable?: boolean;
}

const ErrorIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const PlaceholderIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


export const ImageViewer: React.FC<ImageViewerProps> = ({ title, imageUrl, isLoading, error, downloadable }) => {
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-xl font-semibold text-gray-300 mb-4">{title}</h2>
      <div className="w-full aspect-square bg-gray-800/50 rounded-xl overflow-hidden flex items-center justify-center border border-gray-700/50">
        {isLoading ? (
          <div className="flex flex-col items-center text-gray-400">
            <Spinner large />
            <p className="mt-4">Creating your portrait...</p>
          </div>
        ) : error ? (
            <div className="text-center p-4">
               <ErrorIcon />
                <p className="mt-2 text-red-400">{error}</p>
            </div>
        ) : imageUrl ? (
          <img src={imageUrl} alt={title} className="w-full h-full object-contain" />
        ) : (
          <div className="text-center text-gray-500">
             <PlaceholderIcon />
             <p className="mt-2">Your portrait will appear here</p>
          </div>
        )}
      </div>
      {downloadable && imageUrl && (
        <div className="mt-4 w-full flex justify-center">
            <a
                href={imageUrl}
                download="artistic-portrait.png"
                className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 shadow-lg hover:shadow-green-500/50"
            >
                <DownloadIcon />
                Download
            </a>
        </div>
      )}
    </div>
  );
};
