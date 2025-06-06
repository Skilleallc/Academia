
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";
import VideoListDisplay from "./VideoListDisplay";
import { VideoMaterial } from "./VideoTypes";

interface VideoSidebarProps {
  videoList: VideoMaterial[];
  selectedVideo: VideoMaterial | null;
  hasPremiumAccess: boolean;
  onVideoSelect: (video: VideoMaterial) => void;
  onShowPremiumDialog: () => void;
  currentBranch?: {
    title: string;
    description: string;
  } | null;
}

const VideoSidebar: React.FC<VideoSidebarProps> = ({
  videoList,
  selectedVideo,
  hasPremiumAccess,
  onVideoSelect,
  onShowPremiumDialog,
  currentBranch,
}) => {
  const navigate = useNavigate();

  return (
    <div className="w-full md:w-80 bg-gray-50 border-r border-gray-200 overflow-y-auto">
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">
            {currentBranch ? currentBranch.title : "Material Formativo"}
          </h2>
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
        
        {currentBranch && (
          <div className="mb-4 p-3 bg-white rounded-lg">
            <p className="text-sm text-gray-600">{currentBranch.description}</p>
          </div>
        )}
        
        <VideoListDisplay
          videoList={videoList}
          selectedVideo={selectedVideo}
          hasPremiumAccess={hasPremiumAccess}
          onVideoSelect={onVideoSelect}
          onShowPremiumDialog={onShowPremiumDialog}
        />
      </div>
    </div>
  );
};

export default VideoSidebar;
