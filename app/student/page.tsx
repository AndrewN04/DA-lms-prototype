"use client";

import { motion } from "motion/react";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BookOpen,
  ClipboardList,
  Trophy,
  TrendingUp,
  Clock,
  Calendar,
} from "lucide-react";

// Mock data for student dashboard
const enrolledCourses = [
  {
    id: 1,
    name: "Algebra I",
    teacher: "Ms. Johnson",
    progress: 72,
    grade: "B+",
  },
  {
    id: 2,
    name: "World History",
    teacher: "Mr. Davis",
    progress: 85,
    grade: "A-",
  },
  { id: 3, name: "Biology", teacher: "Dr. Martinez", progress: 68, grade: "B" },
  {
    id: 4,
    name: "English Literature",
    teacher: "Mrs. Thompson",
    progress: 90,
    grade: "A",
  },
];

const upcomingAssignments = [
  {
    id: 1,
    title: "Quadratic Equations Quiz",
    course: "Algebra I",
    dueDate: "Dec 20",
    type: "quiz",
  },
  {
    id: 2,
    title: "WWII Essay",
    course: "World History",
    dueDate: "Dec 21",
    type: "essay",
  },
  {
    id: 3,
    title: "Cell Biology Lab Report",
    course: "Biology",
    dueDate: "Dec 22",
    type: "lab",
  },
  {
    id: 4,
    title: "Poetry Analysis",
    course: "English Literature",
    dueDate: "Dec 23",
    type: "assignment",
  },
];

const recentGrades = [
  {
    id: 1,
    title: "Chapter 5 Test",
    course: "Algebra I",
    grade: "88%",
    date: "Dec 15",
  },
  {
    id: 2,
    title: "Renaissance Project",
    course: "World History",
    grade: "95%",
    date: "Dec 14",
  },
  {
    id: 3,
    title: "Mitosis Worksheet",
    course: "Biology",
    grade: "82%",
    date: "Dec 13",
  },
];

const statsCards = [
  {
    title: "Enrolled Courses",
    value: "4",
    icon: BookOpen,
    color: "bg-blue-500",
  },
  {
    title: "Pending Assignments",
    value: "6",
    icon: ClipboardList,
    color: "bg-amber-500",
  },
  {
    title: "Overall GPA",
    value: "3.4",
    icon: Trophy,
    color: "bg-green-500",
  },
  {
    title: "Avg. Progress",
    value: "79%",
    icon: TrendingUp,
    color: "bg-primary",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function StudentDashboard() {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "quiz":
        return "bg-purple-100 text-purple-700";
      case "essay":
        return "bg-blue-100 text-blue-700";
      case "lab":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold">
          {getGreeting()}, {user?.name?.split(" ")[0] || "Student"}! 👋
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s your learning progress for today
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {statsCards.map((stat) => (
          <motion.div key={stat.title} variants={itemVariants}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Courses */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                My Courses
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {enrolledCourses.map((course) => (
                <div
                  key={course.id}
                  className="p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">{course.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {course.teacher}
                      </p>
                    </div>
                    <Badge variant="outline" className="font-semibold">
                      {course.grade}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Assignments */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Upcoming Assignments
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingAssignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className="flex items-center gap-4 p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="flex-1">
                    <p className="font-medium">{assignment.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {assignment.course}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant="secondary"
                      className={getTypeColor(assignment.type)}
                    >
                      {assignment.type}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1 flex items-center justify-end gap-1">
                      <Clock className="h-3 w-3" />
                      {assignment.dueDate}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Grades */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Recent Grades
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recentGrades.map((grade) => (
                <div
                  key={grade.id}
                  className="p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">{grade.title}</p>
                    <Badge
                      variant="outline"
                      className={`font-bold ${
                        parseInt(grade.grade) >= 90
                          ? "border-green-500 text-green-600"
                          : parseInt(grade.grade) >= 80
                          ? "border-blue-500 text-blue-600"
                          : "border-amber-500 text-amber-600"
                      }`}
                    >
                      {grade.grade}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {grade.course}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {grade.date}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
