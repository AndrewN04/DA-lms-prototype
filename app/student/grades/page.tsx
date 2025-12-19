"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  GraduationCap,
  TrendingUp,
  TrendingDown,
  Minus,
  Award,
  BookOpen,
  Target,
} from "lucide-react";
import { mockCourses, mockAssignments } from "@/lib/mock-data";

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

// Generate mock grades for the student
const generateStudentGrades = () => {
  return mockCourses
    .filter((c) => c.status === "active")
    .map((course) => {
      const assignments = mockAssignments.filter(
        (a) => a.courseId === course.id
      );
      const grades = assignments.map((assignment) => {
        const hasSubmitted = Math.random() > 0.15;
        const score = hasSubmitted ? Math.floor(Math.random() * 25) + 75 : null;
        return {
          assignmentId: assignment.id,
          assignmentTitle: assignment.title,
          type: assignment.type,
          score,
          totalPoints: assignment.totalPoints,
          percentage: score ? Math.round((score / 100) * 100) : null,
          dueDate: assignment.dueDate,
        };
      });

      const completedGrades = grades.filter((g) => g.score !== null);
      const avgPercentage =
        completedGrades.length > 0
          ? Math.round(
              completedGrades.reduce((acc, g) => acc + (g.percentage || 0), 0) /
                completedGrades.length
            )
          : 0;

      const letterGrade =
        avgPercentage >= 93
          ? "A"
          : avgPercentage >= 90
          ? "A-"
          : avgPercentage >= 87
          ? "B+"
          : avgPercentage >= 83
          ? "B"
          : avgPercentage >= 80
          ? "B-"
          : avgPercentage >= 77
          ? "C+"
          : avgPercentage >= 73
          ? "C"
          : avgPercentage >= 70
          ? "C-"
          : avgPercentage >= 67
          ? "D+"
          : avgPercentage >= 60
          ? "D"
          : "F";

      return {
        courseId: course.id,
        courseName: course.title,
        subject: course.subject,
        grades,
        avgPercentage,
        letterGrade,
        trend:
          Math.random() > 0.5 ? "up" : Math.random() > 0.5 ? "down" : "stable",
        credits: 3,
      };
    });
};

export default function StudentGradesPage() {
  const [selectedCourse, setSelectedCourse] = useState("all");

  const courseGrades = generateStudentGrades();

  // Calculate overall GPA
  const totalPoints = courseGrades.reduce((acc, c) => {
    const gradePoints =
      c.letterGrade === "A"
        ? 4.0
        : c.letterGrade === "A-"
        ? 3.7
        : c.letterGrade === "B+"
        ? 3.3
        : c.letterGrade === "B"
        ? 3.0
        : c.letterGrade === "B-"
        ? 2.7
        : c.letterGrade === "C+"
        ? 2.3
        : c.letterGrade === "C"
        ? 2.0
        : c.letterGrade === "C-"
        ? 1.7
        : c.letterGrade === "D+"
        ? 1.3
        : c.letterGrade === "D"
        ? 1.0
        : 0;
    return acc + gradePoints * c.credits;
  }, 0);
  const totalCredits = courseGrades.reduce((acc, c) => acc + c.credits, 0);
  const gpa =
    totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";

  const overallAverage =
    courseGrades.length > 0
      ? Math.round(
          courseGrades.reduce((acc, c) => acc + c.avgPercentage, 0) /
            courseGrades.length
        )
      : 0;

  const selectedCourseData =
    selectedCourse === "all"
      ? null
      : courseGrades.find((c) => c.courseId === selectedCourse);

  const getGradeColor = (percentage: number | null) => {
    if (percentage === null) return "text-muted-foreground";
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 80) return "text-blue-600";
    if (percentage >= 70) return "text-amber-600";
    return "text-red-600";
  };

  const getLetterGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "bg-green-100 text-green-700";
    if (grade.startsWith("B")) return "bg-blue-100 text-blue-700";
    if (grade.startsWith("C")) return "bg-amber-100 text-amber-700";
    if (grade.startsWith("D")) return "bg-orange-100 text-orange-700";
    return "bg-red-100 text-red-700";
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "quiz":
        return "bg-purple-100 text-purple-700";
      case "essay":
        return "bg-blue-100 text-blue-700";
      case "project":
        return "bg-green-100 text-green-700";
      case "test":
        return "bg-red-100 text-red-700";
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
        <h1 className="text-2xl font-bold">My Grades</h1>
        <p className="text-muted-foreground">
          View your grades across all courses
        </p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Award className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Current GPA</p>
                <p className="text-2xl font-bold">{gpa}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <Target className="h-5 w-5 text-blue-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Overall Average</p>
                <p className="text-2xl font-bold">{overallAverage}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100">
                <BookOpen className="h-5 w-5 text-green-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Courses</p>
                <p className="text-2xl font-bold">{courseGrades.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-100">
                <GraduationCap className="h-5 w-5 text-amber-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Credits</p>
                <p className="text-2xl font-bold">{totalCredits}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Course Filter */}
      <motion.div variants={itemVariants}>
        <Select value={selectedCourse} onValueChange={setSelectedCourse}>
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue placeholder="Select Course" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Courses Overview</SelectItem>
            {courseGrades.map((course) => (
              <SelectItem key={course.courseId} value={course.courseId}>
                {course.courseName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </motion.div>

      {/* Course Overview (All Courses) */}
      {selectedCourse === "all" && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Course Grades Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {courseGrades.map((course) => (
                  <div
                    key={course.courseId}
                    className="p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedCourse(course.courseId)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{course.courseName}</h4>
                        <p className="text-sm text-muted-foreground">
                          {course.subject}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          className={getLetterGradeColor(course.letterGrade)}
                        >
                          {course.letterGrade}
                        </Badge>
                        {course.trend === "up" && (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        )}
                        {course.trend === "down" && (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                        {course.trend === "stable" && (
                          <Minus className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className={getGradeColor(course.avgPercentage)}>
                          {course.avgPercentage}%
                        </span>
                      </div>
                      <Progress value={course.avgPercentage} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Detailed Course View */}
      {selectedCourseData && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{selectedCourseData.courseName}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedCourseData.subject}
                  </p>
                </div>
                <div className="text-right">
                  <Badge
                    className={`text-lg px-3 py-1 ${getLetterGradeColor(
                      selectedCourseData.letterGrade
                    )}`}
                  >
                    {selectedCourseData.letterGrade}
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedCourseData.avgPercentage}% average
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="min-w-48">Assignment</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead className="text-center">Score</TableHead>
                      <TableHead className="text-center">Grade</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedCourseData.grades.map((grade) => (
                      <TableRow key={grade.assignmentId}>
                        <TableCell className="font-medium">
                          {grade.assignmentTitle}
                        </TableCell>
                        <TableCell>
                          <Badge className={getTypeColor(grade.type)}>
                            {grade.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(grade.dueDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-center">
                          {grade.score !== null
                            ? `${grade.score}/${grade.totalPoints}`
                            : "-"}
                        </TableCell>
                        <TableCell
                          className={`text-center font-semibold ${getGradeColor(
                            grade.percentage
                          )}`}
                        >
                          {grade.percentage !== null
                            ? `${grade.percentage}%`
                            : "Not Graded"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {selectedCourseData.grades.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <GraduationCap className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No assignments graded yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}
