
export interface VideoMaterial {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: string;
  thumbnail?: string;
  createdAt?: Date;
  isPublished?: boolean;
  branch?: string;
  order?: number;
}
