
import React from "react";
import { Lock, Play } from "lucide-react";
import { VideoMaterial } from "./VideoTypes";

interface VideoListDisplayProps {
  videoList: VideoMaterial[];
  selectedVideo: VideoMaterial | null;
  hasPremiumAccess: boolean;
  onVideoSelect: (video: VideoMaterial) => void;
  onShowPremiumDialog: () => void;
}

const VideoListDisplay: React.FC<VideoListDisplayProps> = ({
  videoList,
  selectedVideo,
  hasPremiumAccess,
  onVideoSelect,
  onShowPremiumDialog,
}) => {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium">Videos del Programa</h3>
      {videoList.length > 0 ? (
        videoList
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .map((video, index) => {
            const isPremiumVideo = index > 0; // First video is free, rest are premium
            const isLocked = isPremiumVideo && !hasPremiumAccess;
            
            return (
              <div
                key={video.id}
                onClick={() => isLocked ? onShowPremiumDialog() : onVideoSelect(video)}
                className={`p-3 rounded-lg cursor-pointer transition ${
                  selectedVideo?.id === video.id
                    ? "bg-primary/10 border border-primary/20"
                    : "hover:bg-gray-100"
                } ${isLocked ? "opacity-60" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-16 h-12 rounded bg-cover bg-center flex items-center justify-center relative"
                    style={
                      video.thumbnail
                        ? { backgroundImage: `url(${video.thumbnail})` }
                        : { backgroundColor: "rgba(0,0,0,0.1)" }
                    }
                  >
                    {isLocked ? (
                      <Lock size={16} className="text-foreground drop-shadow" />
                    ) : (
                      <Play size={16} className="text-foreground drop-shadow" />
                    )}
                  </div>
                  <div className="flex-grow overflow-hidden">
                    <h4 className="font-medium text-sm truncate">{video.title}</h4>
                    <p className="text-xs text-muted-foreground">{video.duration}</p>
                    {index === 0 && (
                      <span className="text-xs text-green-600 font-medium">Gratis</span>
                    )}
                    {isPremiumVideo && (
                      <span className="text-xs text-amber-600 font-medium">Premium</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
      ) : (
        <p className="text-sm text-muted-foreground py-4 text-center">
          No hay videos disponibles para este programa.
        </p>
      )}
    </div>
  );
};

export default VideoListDisplay;
