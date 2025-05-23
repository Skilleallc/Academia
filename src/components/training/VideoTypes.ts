
export interface VideoMaterial {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  level: number;
  duration: string;
  thumbnail?: string;
  createdAt?: Date;
  isPublished?: boolean;
}
