
export interface ProgressDetailItem {
  name: string;
  completedDate: string;
  period: string;
  courseName?: string; // Added for lessons to show which course they belong to
  courseId?: string; // Add course ID for navigation
  lessonId?: string; // Add lesson ID for navigation
}

export interface PeriodOption {
  value: string;
  label: string;
}
