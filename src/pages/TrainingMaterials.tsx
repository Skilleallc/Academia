import { useState, useEffect } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import VideoPlayer from "@/components/training/VideoPlayer";
import VideoSidebar from "@/components/training/VideoSidebar";
import PremiumDialog from "@/components/training/PremiumDialog";
import TrainingHeader from "@/components/training/TrainingHeader";
import { VideoMaterial } from "@/components/training/VideoTypes";
import { useBranchInfo, useTrainingVideos } from "@/components/training/hooks/useTrainingData";

const TrainingMaterials = () => {
  const { isAuthenticated, userProfile, isAdmin, isPremium } = useAuth();
  const [searchParams] = useSearchParams();
  const selectedBranch = searchParams.get('branch');
  
  const [selectedVideo, setSelectedVideo] = useState<VideoMaterial | null>(null);
  const [showPremiumDialog, setShowPremiumDialog] = useState(false);
  const [completedVideo, setCompletedVideo] = useState<string | null>(null);

  const currentBranch = useBranchInfo(selectedBranch);
  const videoList = useTrainingVideos(selectedBranch, isAdmin() || false);
  const hasPremiumAccess = isAdmin() || isPremium();

  useEffect(() => {
    if (videoList.length > 0) {
      const sortedVideos = videoList.sort((a, b) => (a.order || 0) - (b.order || 0));
      setSelectedVideo(sortedVideos[0]);
    }

    if (localStorage.getItem("completedVideos")) {
      const completedVideos = JSON.parse(localStorage.getItem("completedVideos") || "[]");
      if (completedVideos.length > 0 && userProfile) {
        // Note: updateUserStatus is meant for updating account type, not tracking video completion
        // We'll keep the video completion tracking in localStorage for now
      }
    }
  }, [userProfile, videoList]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleVideoEnd = () => {
    if (selectedVideo) {
      let completedVideos = JSON.parse(localStorage.getItem("completedVideos") || "[]");
      if (!completedVideos.includes(selectedVideo.id)) {
        completedVideos.push(selectedVideo.id);
        localStorage.setItem("completedVideos", JSON.stringify(completedVideos));
        
        const videoIndex = videoList.findIndex(v => v.id === selectedVideo.id);
        if (videoIndex === 0 && !hasPremiumAccess) {
          setCompletedVideo(selectedVideo.id);
          setTimeout(() => {
            setShowPremiumDialog(true);
          }, 500);
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <TrainingHeader currentBranch={currentBranch} />

      <div className="flex-grow flex flex-col md:flex-row">
        <VideoSidebar
          videoList={videoList}
          selectedVideo={selectedVideo}
          hasPremiumAccess={hasPremiumAccess}
          onVideoSelect={(video) => setSelectedVideo(video)}
          onShowPremiumDialog={() => setShowPremiumDialog(true)}
          currentBranch={currentBranch}
        />

        <div className="flex-grow p-4 md:p-8">
          <VideoPlayer
            selectedVideo={selectedVideo}
            onVideoEnd={handleVideoEnd}
          />
        </div>
      </div>

      <PremiumDialog
        open={showPremiumDialog}
        onOpenChange={setShowPremiumDialog}
        completedVideo={completedVideo}
      />

      <Footer />
    </div>
  );
};

export default TrainingMaterials;
