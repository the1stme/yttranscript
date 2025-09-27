import { useState } from 'react';
import { useAction } from 'convex/react';
import { api } from '../convex/_generated/api';
import './App.css';

function App() {
  const [url, setUrl] = useState('');
  const [transcript, setTranscript] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [timeTaken, setTimeTaken] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const getTranscript = useAction(api.transcript.getTranscript);

  const extractVideoId = (url: string) => {
    const regex = /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([\w-]{11})|(?:https?:\/\/)?youtu\.be\/([\w-]{11})/;
    const match = url.match(regex);
    if (match) {
      return match[1] || match[2];
    }
    return null;
  };

  const handleFetch = async () => {
    setError('');
    setTranscript('');
    setTimeTaken(null);
    setCopied(false);
    const videoId = extractVideoId(url);
    if (!videoId) {
      setError('Invalid YouTube URL');
      return;
    }
    setIsLoading(true);
    try {
      const result = await getTranscript({ videoId });
      setTimeTaken(result.timeTaken);
      if (result.error) {
        setError(result.error);
      } else {
        setTranscript(result.transcript || 'No transcript found.');
      }
    } catch (e: any) {
      console.error(e);
      setError('An unexpected error occurred. Please check the console for details.');
    }
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      handleFetch();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(transcript);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>YouTube Transcript Extractor</h1>
        <div className="input-container">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter YouTube video URL"
            disabled={isLoading}
          />
          <button onClick={handleFetch} disabled={isLoading}>
            {isLoading ? <div className="loader" /> : 'Get Transcript'}
          </button>
        </div>
        {timeTaken !== null && (
          <div className="info">
            Time taken: {timeTaken}ms
          </div>
        )}
        {error && <div className="error">{error}</div>}
        {transcript && (
          <div className="transcript-wrapper">
            <div className="transcript-container">
              <button 
                onClick={copyToClipboard}
                className={`copy-button ${copied ? 'copied' : ''}`}
                title="Copy transcript to clipboard"
              >
                {copied ? '✓' : '📋'}
              </button>
              <pre>{transcript}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;