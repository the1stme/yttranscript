"use node";

import { action, ActionCtx } from "./_generated/server";
import { v } from "convex/values";
import { YoutubeLoader } from "@langchain/community/document_loaders/web/youtube";

export const getTranscript = action({
  args: {
    videoId: v.string(),
  },
  handler: async (_: ActionCtx, { videoId }: { videoId: string }) => {
    const startTime = Date.now();
    try {
      // Get transcript using LangChain
      let transcriptText = "";
      try {
        const loader = YoutubeLoader.createFromUrl(`https://youtu.be/${videoId}`, {
          language: "en",
          addVideoInfo: false,
        });

        const docs = await loader.load();
        if (!docs || docs.length === 0) {
          return { 
            error: "Transcript not available for this video.",
            timeTaken: Date.now() - startTime 
          };
        }
        
        transcriptText = docs[0].pageContent;
      } catch (transcriptError: any) {
        console.warn("Failed to get transcript:", transcriptError.message);
        return { 
          error: `Failed to get transcript: ${transcriptError.message}`,
          timeTaken: Date.now() - startTime 
        };
      }

      // Build output with just the transcript
      const output = `## Transcript\n\n${transcriptText}`;

      const endTime = Date.now();
      return { transcript: output.trim(), timeTaken: endTime - startTime };
    } catch (error: any) {
      const endTime = Date.now();
      return { error: `Unexpected error: ${error.message}`, timeTaken: endTime - startTime };
    }
  },
});
