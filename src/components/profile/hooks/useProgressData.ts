
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { ProgressDetailItem } from "../types/progressTypes";

export const useProgressData = (selectedPeriod: string) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [coursesData, setCoursesData] = useState<ProgressDetailItem[]>([]);
  const [lessonsData, setLessonsData] = useState<ProgressDetailItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchProgressData();
    }
  }, [user, selectedPeriod]);

  const fetchProgressData = async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      let startDate: Date;
      let endDate = new Date();
      
      switch (selectedPeriod) {
        case "last3months":
          startDate = new Date();
          startDate.setMonth(startDate.getMonth() - 3);
          break;
        case "last6months":
          startDate = new Date();
          startDate.setMonth(startDate.getMonth() - 6);
          break;
        case "last12months":
          startDate = new Date();
          startDate.setFullYear(startDate.getFullYear() - 1);
          break;
        case "currentyear":
          startDate = new Date(new Date().getFullYear(), 0, 1);
          break;
        case "lastyear":
          startDate = new Date(new Date().getFullYear() - 1, 0, 1);
          endDate = new Date(new Date().getFullYear() - 1, 11, 31);
          break;
        default:
          startDate = new Date();
          startDate.setFullYear(startDate.getFullYear() - 1);
      }

      // Simulate fetching completed courses and lessons data
      // In a real app, this would come from your database
      const mockCoursesData: ProgressDetailItem[] = [
        {
          name: "Fundamentos de React",
          completedDate: "15 de marzo, 2024",
          period: "marzo",
          courseId: "11111111-1111-1111-1111-111111111111"
        },
        {
          name: "JavaScript Avanzado",
          completedDate: "8 de febrero, 2024",
          period: "febrero",
          courseId: "22222222-2222-2222-2222-222222222222"
        },
        {
          name: "TypeScript Esencial",
          completedDate: "22 de enero, 2024",
          period: "enero",
          courseId: "11111111-1111-1111-1111-111111111111"
        }
      ];

      const mockLessonsData: ProgressDetailItem[] = [
        {
          name: "Introducción a los Hooks",
          completedDate: "18 de marzo, 2024",
          period: "marzo",
          courseName: "Fundamentos de React",
          courseId: "11111111-1111-1111-1111-111111111111",
          lessonId: "lesson-1"
        },
        {
          name: "useState en Profundidad",
          completedDate: "16 de marzo, 2024",
          period: "marzo",
          courseName: "Fundamentos de React",
          courseId: "11111111-1111-1111-1111-111111111111",
          lessonId: "lesson-2"
        },
        {
          name: "useEffect y Ciclo de Vida",
          completedDate: "14 de marzo, 2024",
          period: "marzo",
          courseName: "Fundamentos de React",
          courseId: "11111111-1111-1111-1111-111111111111",
          lessonId: "lesson-3"
        },
        {
          name: "Promesas y Async/Await",
          completedDate: "10 de febrero, 2024",
          period: "febrero",
          courseName: "JavaScript Avanzado",
          courseId: "22222222-2222-2222-2222-222222222222",
          lessonId: "lesson-4"
        },
        {
          name: "Manejo de Errores",
          completedDate: "6 de febrero, 2024",
          period: "febrero",
          courseName: "JavaScript Avanzado",
          courseId: "22222222-2222-2222-2222-222222222222",
          lessonId: "lesson-5"
        },
        {
          name: "Tipos Básicos en TypeScript",
          completedDate: "25 de enero, 2024",
          period: "enero",
          courseName: "TypeScript Esencial",
          courseId: "11111111-1111-1111-1111-111111111111",
          lessonId: "lesson-6"
        },
        {
          name: "Interfaces y Tipos",
          completedDate: "23 de enero, 2024",
          period: "enero",
          courseName: "TypeScript Esencial",
          courseId: "11111111-1111-1111-1111-111111111111",
          lessonId: "lesson-7"
        }
      ];

      // Filter data based on selected period (simplified for demo)
      setCoursesData(mockCoursesData);
      setLessonsData(mockLessonsData);

    } catch (error) {
      console.error("Error fetching progress data:", error);
      toast({
        title: "Error",
        description: "No se pudieron cargar los datos de progreso.",
        variant: "destructive",
      });
      setCoursesData([]);
      setLessonsData([]);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    coursesData,
    lessonsData,
    isLoading,
    fetchProgressData
  };
};
