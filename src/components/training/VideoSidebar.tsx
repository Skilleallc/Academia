
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Lock, Play } from "lucide-react";

interface VideoMaterial {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  level: number;
  duration: string;
  thumbnail?: string;
}

interface VideoSidebarProps {
  videoList: VideoMaterial[];
  levels: number[];
  selectedLevel: number;
  selectedVideo: VideoMaterial | null;
  hasPremiumAccess: boolean;
  onLevelSelect: (level: number) => void;
  onVideoSelect: (video: VideoMaterial) => void;
  onShowPremiumDialog: () => void;
}

const VideoSidebar: React.FC<VideoSidebarProps> = ({
  videoList,
  levels,
  selectedLevel,
  selectedVideo,
  hasPremiumAccess,
  onLevelSelect,
  onVideoSelect,
  onShowPremiumDialog,
}) => {
  const navigate = useNavigate();
  const filteredVideos = videoList.filter(video => video.level === selectedLevel);

  return (
    <div className="w-full md:w-80 bg-gray-50 border-r border-gray-200 overflow-y-auto">
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Material Formativo</h2>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft size={16} className="mr-2" />
              Volver
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/training">
                <Home size={16} className="mr-2" />
                Inicio
              </Link>
            </Button>
          </div>
        </div>
        
        {/* Level selection */}
        <div className="mb-4">
          <h3 className="text-sm font-medium mb-2">Niveles</h3>
          <div className="flex flex-wrap gap-2">
            {levels.map(level => (
              <Button
                key={level}
                variant={selectedLevel === level ? "default" : "outline"}
                size="sm"
                onClick={() => onLevelSelect(level)}
                className={level > 1 && !hasPremiumAccess ? "relative" : ""}
              >
                Nivel {level}
                {level > 1 && !hasPremiumAccess && (
                  <Lock size={12} className="ml-1 text-amber-500" />
                )}
              </Button>
            ))}
          </div>
        </div>
        
        {/* Video list */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium">Videos de Nivel {selectedLevel}</h3>
          {filteredVideos.length > 0 ? (
            filteredVideos.map(video => {
              const isPremiumVideo = video.level > 1;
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
                        <Lock size={16} className="text-white drop-shadow" />
                      ) : (
                        <Play size={16} className="text-white drop-shadow" />
                      )}
                    </div>
                    <div className="flex-grow overflow-hidden">
                      <h4 className="font-medium text-sm truncate">{video.title}</h4>
                      <p className="text-xs text-gray-500">{video.duration}</p>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-sm text-gray-500 py-4 text-center">
              No hay videos disponibles para este nivel.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoSidebar;
