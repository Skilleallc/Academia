
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Lock } from "lucide-react";
import { VideoMaterial } from "./VideoTypes";

interface VideoPlayerProps {
  selectedVideo: VideoMaterial | null;
  onVideoEnd: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ selectedVideo, onVideoEnd }) => {
  if (!selectedVideo) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Selecciona un video para comenzar.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-black rounded-lg overflow-hidden mb-4 relative">
        {/* Video player with security measures */}
        <video
          className="w-full aspect-video"
          src={selectedVideo.videoUrl}
          controls
          controlsList="nodownload"
          onContextMenu={(e) => e.preventDefault()}
          onEnded={onVideoEnd}
        >
          Your browser does not support the video tag.
        </video>
        
        {/* Security overlay notice */}
        <div className="absolute bottom-0 right-0 bg-black/70 text-foreground text-xs px-2 py-1 rounded-tl flex items-center">
          <Lock size={12} className="mr-1" />
          Reproducción segura
        </div>
      </div>
      
      <h1 className="text-2xl font-bold mb-2">{selectedVideo.title}</h1>
      <p className="text-sm text-muted-foreground mb-4">
        {selectedVideo.duration}
      </p>
      <Card>
        <CardContent className="pt-6">
          <h2 className="font-semibold mb-2">Descripción</h2>
          <p className="text-gray-700">{selectedVideo.description}</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default VideoPlayer;
