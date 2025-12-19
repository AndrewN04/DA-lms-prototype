"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Mail,
  BookOpen,
  ClipboardList,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Clock,
  AlertTriangle,
  FileText,
  MessageSquare,
  Star,
} from "lucide-react";
import {
  mockStudents,
  mockCourses,
  mockAssignments,
  mockSubmissions,
  mockGrades,
  mockEnrollments,
} from "@/lib/mock-data";

export default function TeacherStudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const student = mockStudents.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <h1 className="text-2xl font-bold">Student Not Found</h1>
        <p className="text-muted-foreground">
          The student you&apos;re looking for doesn&apos;t exist.
        </p>
        <Button onClick={() => router.push("/teacher/students")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Students
        </Button>
      </div>
    );
  }

  // Get student's enrolled courses
  const studentEnrollments = mockEnrollments.filter(
    (e) => e.studentId === student.id
  );
  const enrolledCourses = mockCourses.filter((c) =>
    studentEnrollments.some((e) => e.courseId === c.id)
  );

  // Get student's submissions
  const studentSubmissions = mockSubmissions.filter(
    (s) => s.studentId === student.id
  );

  // Get student's grades - used for grade count display
  const studentGradesCount = mockGrades.filter(
    (g) => g.studentId === student.id
  ).length;

  // Calculate stats
  const totalAssignments = mockAssignments.filter((a) =>
    enrolledCourses.some((c) => c.id === a.courseId)
  ).length;
  const completedAssignments = studentSubmissions.filter(
    (s) => s.status === "graded" || s.status === "submitted"
  ).length;
  const lateSubmissions = studentSubmissions.filter(
    (s) => s.status === "late"
  ).length;
  const missingAssignments = totalAssignments - studentSubmissions.length;

  // Calculate average grade
  const gradedSubmissions = studentSubmissions.filter(
    (s) => s.grade !== undefined
  );
  const averageGrade =
    gradedSubmissions.length > 0
      ? gradedSubmissions.reduce((sum, s) => sum + (s.grade || 0), 0) /
        gradedSubmissions.length
      : 0;

  // Mock grade trend data
  const gradeTrend = [
    { month: "Sep", grade: 78 },
    { month: "Oct", grade: 82 },
    { month: "Nov", grade: 85 },
    { month: "Dec", grade: averageGrade },
  ];
  const isImproving =
    gradeTrend[gradeTrend.length - 1].grade > gradeTrend[0].grade;

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "graded":
        return <Badge className="bg-green-500">Graded</Badge>;
      case "submitted":
        return <Badge className="bg-blue-500">Submitted</Badge>;
      case "late":
        return <Badge className="bg-orange-500">Late</Badge>;
      case "missing":
        return <Badge variant="destructive">Missing</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-start justify-between"
      >
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/teacher/students")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Avatar className="h-16 w-16">
            <AvatarFallback className="text-xl bg-primary/10 text-primary">
              {getInitials(student.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {student.name}
            </h1>
            <div className="flex items-center gap-4 text-muted-foreground">
              <span>{student.email}</span>
              <Badge variant="secondary">{student.grade}</Badge>
              <Badge
                variant={student.status === "active" ? "default" : "secondary"}
              >
                {student.status}
              </Badge>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Mail className="h-4 w-4 mr-2" />
            Send Email
          </Button>
          <Button variant="outline">
            <MessageSquare className="h-4 w-4 mr-2" />
            Message
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Star className="h-4 w-4" />
              GPA
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{student.gpa.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Current semester
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              {isImproving ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
              Average Grade
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{averageGrade.toFixed(1)}%</div>
            <p
              className={`text-xs mt-1 ${
                isImproving ? "text-green-500" : "text-red-500"
              }`}
            >
              {isImproving ? "↑ Improving" : "↓ Needs attention"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {completedAssignments}/{totalAssignments}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {studentGradesCount} graded
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-orange-500" />
              Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-500">
              {lateSubmissions + missingAssignments}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {lateSubmissions} late, {missingAssignments} missing
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Content Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Tabs defaultValue="performance" className="space-y-4">
          <TabsList>
            <TabsTrigger value="performance">
              <TrendingUp className="h-4 w-4 mr-2" />
              Performance
            </TabsTrigger>
            <TabsTrigger value="courses">
              <BookOpen className="h-4 w-4 mr-2" />
              Courses
            </TabsTrigger>
            <TabsTrigger value="submissions">
              <ClipboardList className="h-4 w-4 mr-2" />
              Submissions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-4">
            {/* Grade Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Grade Trend</CardTitle>
                <CardDescription>Performance over the semester</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between gap-4 h-40">
                  {gradeTrend.map((item, index) => (
                    <div
                      key={item.month}
                      className="flex-1 flex flex-col items-center gap-2"
                    >
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${item.grade}%` }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className={`w-full rounded-t ${
                          item.grade >= 80
                            ? "bg-green-500"
                            : item.grade >= 70
                            ? "bg-blue-500"
                            : item.grade >= 60
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                      />
                      <span className="text-sm font-medium">
                        {item.grade.toFixed(0)}%
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {item.month}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Course Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Course Performance</CardTitle>
                <CardDescription>Grade breakdown by course</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {enrolledCourses.map((course) => {
                  const enrollment = studentEnrollments.find(
                    (e) => e.courseId === course.id
                  );
                  const progress = enrollment?.progress || 0;
                  return (
                    <div key={course.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{course.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {course.subject}
                          </p>
                        </div>
                        <Badge
                          variant={
                            progress >= 80
                              ? "default"
                              : progress >= 60
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {progress}%
                        </Badge>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="courses" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Enrolled Courses</CardTitle>
                <CardDescription>
                  {student.name} is enrolled in {enrolledCourses.length} courses
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {enrolledCourses.map((course, index) => {
                    const enrollment = studentEnrollments.find(
                      (e) => e.courseId === course.id
                    );
                    return (
                      <motion.div
                        key={course.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                      >
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <BookOpen className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{course.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {course.subject} • {course.schedule}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">
                            {enrollment?.progress || 0}%
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Progress
                          </p>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/teacher/courses/${course.id}`}>
                            View Course
                          </Link>
                        </Button>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="submissions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Submissions</CardTitle>
                <CardDescription>
                  All assignments submitted by {student.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {studentSubmissions.length > 0 ? (
                    studentSubmissions.map((submission, index) => {
                      const assignment = mockAssignments.find(
                        (a) => a.id === submission.assignmentId
                      );
                      return (
                        <motion.div
                          key={submission.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="flex items-center gap-4 p-4 rounded-lg border"
                        >
                          <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                            <FileText className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium">
                              {assignment?.title || "Unknown Assignment"}
                            </h4>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {new Date(
                                submission.submittedAt
                              ).toLocaleDateString()}
                            </div>
                          </div>
                          {getStatusBadge(submission.status)}
                          {submission.grade !== undefined && (
                            <div className="text-right">
                              <p className="font-bold">{submission.grade}%</p>
                              <p className="text-xs text-muted-foreground">
                                Grade
                              </p>
                            </div>
                          )}
                        </motion.div>
                      );
                    })
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <ClipboardList className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No submissions yet</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
