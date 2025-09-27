import { ConvexHttpClient } from "convex/browser";

// Create a client using the deployment URL
const client = new ConvexHttpClient("https://utmost-caribou-645.convex.cloud");

// Test with Rick Astley video
const testVideoId = 'dQw4w9WgXcQ';

console.log('Testing transcript function with video ID:', testVideoId);

try {
  const result = await client.action("transcript:getTranscript", { videoId: testVideoId });
  if (result.error) {
    console.log('Error:', result.error);
  } else {
    console.log('Success! Got transcript with length:', result.transcript?.length);
    // Show first 500 characters of transcript
    console.log('First 500 chars:', result.transcript?.substring(0, 500) + '...');
  }
  console.log('Time taken:', result.timeTaken, 'ms');
} catch (error) {
  console.error('Error:', error.message);
}