"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ArrowLeft,
  Users,
  Calendar,
  Clock,
  BookOpen,
  ClipboardList,
  Edit,
  Plus,
  ChevronRight,
} from "lucide-react";
import {
  getCourseById,
  getStudentsByCourse,
  getAssignmentsByCourse,
  subjectColors,
  statusColors,
  assignmentTypeColors,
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

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const course = getCourseById(id);

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] gap-4">
        <BookOpen className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Course not found</h2>
        <Button onClick={() => router.push("/teacher/courses")}>
          Back to Courses
        </Button>
      </div>
    );
  }

  const students = getStudentsByCourse(id);
  const assignments = getAssignmentsByCourse(id);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Back Button & Header */}
      <motion.div variants={itemVariants}>
        <Button
          variant="ghost"
          className="mb-4 gap-2"
          onClick={() => router.push("/teacher/courses")}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Button>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge
                variant="secondary"
                className={subjectColors[course.subject] || ""}
              >
                {course.subject}
              </Badge>
              <Badge variant="outline" className={statusColors[course.status]}>
                {course.status}
              </Badge>
              <Badge variant="outline">{course.grade}</Badge>
            </div>
            <h1 className="text-2xl font-bold">{course.title}</h1>
            <p className="text-muted-foreground max-w-2xl">
              {course.description}
            </p>
          </div>
          <Button className="gap-2 shrink-0">
            <Edit className="h-4 w-4" />
            Edit Course
          </Button>
        </div>
      </motion.div>

      {/* Course Info Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <Users className="h-5 w-5 text-blue-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Enrolled</p>
                <p className="text-xl font-bold">
                  {course.enrolledStudents} / {course.maxStudents}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100">
                <ClipboardList className="h-5 w-5 text-green-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Assignments</p>
                <p className="text-xl font-bold">{assignments.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-100">
                <Clock className="h-5 w-5 text-amber-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Schedule</p>
                <p className="text-sm font-medium">{course.schedule}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100">
                <Calendar className="h-5 w-5 text-purple-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-xs font-medium">
                  {formatDate(course.startDate)} - {formatDate(course.endDate)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs defaultValue="students" className="space-y-4">
          <TabsList>
            <TabsTrigger value="students">
              Students ({students.length})
            </TabsTrigger>
            <TabsTrigger value="assignments">
              Assignments ({assignments.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Enrolled Students</h3>
              <Button variant="outline" size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Student
              </Button>
            </div>

            {students.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">No students enrolled</p>
                  <p className="text-sm">Add students to get started</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-3">
                {students.map((student) => (
                  <Card
                    key={student.id}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    <CardContent className="py-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {getInitials(student.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{student.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {student.email}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-sm font-medium">
                              GPA: {student.gpa.toFixed(1)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {student.grade}
                            </p>
                          </div>
                          <ChevronRight className="h-5 w-5 text-muted-foreground" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="assignments" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Course Assignments</h3>
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Create Assignment
              </Button>
            </div>

            {assignments.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  <ClipboardList className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">No assignments yet</p>
                  <p className="text-sm">Create your first assignment</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-3">
                {assignments.map((assignment) => (
                  <Link
                    key={assignment.id}
                    href={`/teacher/assignments/${assignment.id}`}
                  >
                    <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
                      <CardContent className="py-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{assignment.title}</p>
                              <Badge
                                variant="secondary"
                                className={
                                  assignmentTypeColors[assignment.type]
                                }
                              >
                                {assignment.type}
                              </Badge>
                              <Badge
                                variant="outline"
                                className={statusColors[assignment.status]}
                              >
                                {assignment.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Due: {formatDate(assignment.dueDate)} •{" "}
                              {assignment.totalPoints} points
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm font-medium">
                                {assignment.gradedCount} /{" "}
                                {assignment.submissionsCount}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                graded
                              </p>
                            </div>
                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}
