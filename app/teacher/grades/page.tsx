"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
  Search,
  Download,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import {
  mockStudents,
  mockCourses,
  getAssignmentsByCourse,
} from "@/lib/mock-data";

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

// Generate mock grades for students
function generateMockGrades(courseId: string) {
  const assignments = getAssignmentsByCourse(courseId);
  const students = mockStudents.filter((s) =>
    s.enrolledCourses.includes(courseId)
  );

  return students.map((student) => {
    const grades = assignments.map((assignment) => {
      const hasSubmitted = Math.random() > 0.1;
      const score = hasSubmitted ? Math.floor(Math.random() * 30) + 70 : null;
      return {
        assignmentId: assignment.id,
        assignmentTitle: assignment.title,
        score,
        totalPoints: assignment.totalPoints,
        percentage: score ? Math.round((score / 100) * 100) : null,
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
      studentId: student.id,
      studentName: student.name,
      grades,
      avgPercentage,
      letterGrade,
      trend:
        Math.random() > 0.5 ? "up" : Math.random() > 0.5 ? "down" : "stable",
    };
  });
}

export default function TeacherGradesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(
    mockCourses[0]?.id || ""
  );

  const courseAssignments = getAssignmentsByCourse(selectedCourse);
  const gradeData = generateMockGrades(selectedCourse);

  const filteredGrades = gradeData.filter((entry) =>
    entry.studentName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const classAverage =
    gradeData.length > 0
      ? Math.round(
          gradeData.reduce((acc, g) => acc + g.avgPercentage, 0) /
            gradeData.length
        )
      : 0;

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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold">Gradebook</h1>
          <p className="text-muted-foreground">
            View and manage student grades
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Export Grades
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <GraduationCap className="h-5 w-5 text-blue-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Class Average</p>
                <p className="text-2xl font-bold">{classAverage}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100">
                <TrendingUp className="h-5 w-5 text-green-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Passing Rate</p>
                <p className="text-2xl font-bold">
                  {gradeData.length > 0
                    ? Math.round(
                        (gradeData.filter((g) => g.avgPercentage >= 70).length /
                          gradeData.length) *
                          100
                      )
                    : 0}
                  %
                </p>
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
                <p className="text-sm text-muted-foreground">Assignments</p>
                <p className="text-2xl font-bold">{courseAssignments.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row gap-4"
      >
        <Select value={selectedCourse} onValueChange={setSelectedCourse}>
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue placeholder="Select Course" />
          </SelectTrigger>
          <SelectContent>
            {mockCourses
              .filter((c) => c.status === "active")
              .map((course) => (
                <SelectItem key={course.id} value={course.id}>
                  {course.title}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search students..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </motion.div>

      {/* Grades Table */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>
              {mockCourses.find((c) => c.id === selectedCourse)?.title} - Grades
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-40">Student</TableHead>
                    {courseAssignments.slice(0, 4).map((assignment) => (
                      <TableHead
                        key={assignment.id}
                        className="text-center min-w-24"
                      >
                        <div
                          className="truncate max-w-24"
                          title={assignment.title}
                        >
                          {assignment.title.length > 12
                            ? assignment.title.slice(0, 12) + "..."
                            : assignment.title}
                        </div>
                        <div className="text-xs font-normal text-muted-foreground">
                          {assignment.totalPoints} pts
                        </div>
                      </TableHead>
                    ))}
                    <TableHead className="text-center">Average</TableHead>
                    <TableHead className="text-center">Grade</TableHead>
                    <TableHead className="text-center">Trend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredGrades.map((entry) => (
                    <TableRow key={entry.studentId}>
                      <TableCell className="font-medium">
                        {entry.studentName}
                      </TableCell>
                      {entry.grades.slice(0, 4).map((grade) => (
                        <TableCell
                          key={grade.assignmentId}
                          className={`text-center ${getGradeColor(
                            grade.percentage
                          )}`}
                        >
                          {grade.score !== null ? `${grade.score}%` : "-"}
                        </TableCell>
                      ))}
                      <TableCell
                        className={`text-center font-semibold ${getGradeColor(
                          entry.avgPercentage
                        )}`}
                      >
                        {entry.avgPercentage}%
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge
                          className={getLetterGradeColor(entry.letterGrade)}
                        >
                          {entry.letterGrade}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        {entry.trend === "up" && (
                          <TrendingUp className="h-4 w-4 text-green-600 mx-auto" />
                        )}
                        {entry.trend === "down" && (
                          <TrendingDown className="h-4 w-4 text-red-600 mx-auto" />
                        )}
                        {entry.trend === "stable" && (
                          <Minus className="h-4 w-4 text-muted-foreground mx-auto" />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredGrades.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <GraduationCap className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">No grades found</p>
                <p className="text-sm">Select a course or adjust your search</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
