import { useQuery } from "@tanstack/react-query";
import { ExperienceService } from "@/services/experienceService";

export const useUserTraits = (userId: string | undefined | null) => {
  return useQuery({
    queryKey: ["user-traits", userId],
    enabled: !!userId,
    queryFn: () => ExperienceService.getUserTraits(userId!),
  });
};
