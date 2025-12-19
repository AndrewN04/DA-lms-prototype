"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Calendar,
  Clock,
  FileText,
  Video,
  Download,
  CheckCircle,
  ChevronRight,
  ArrowLeft,
  GraduationCap,
} from "lucide-react";
import { mockCourses, getAssignmentsByCourse } from "@/lib/mock-data";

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

// Mock course materials
const courseMaterials = [
  {
    id: "mat-1",
    title: "Week 1 - Introduction",
    type: "document",
    uploadedAt: "2025-09-01",
    size: "2.4 MB",
  },
  {
    id: "mat-2",
    title: "Lecture Recording - Basics",
    type: "video",
    uploadedAt: "2025-09-03",
    duration: "45 min",
  },
  {
    id: "mat-3",
    title: "Week 2 - Core Concepts",
    type: "document",
    uploadedAt: "2025-09-08",
    size: "3.1 MB",
  },
  {
    id: "mat-4",
    title: "Practice Problems Set 1",
    type: "document",
    uploadedAt: "2025-09-10",
    size: "1.2 MB",
  },
  {
    id: "mat-5",
    title: "Lecture Recording - Advanced Topics",
    type: "video",
    uploadedAt: "2025-09-15",
    duration: "52 min",
  },
];

// Mock announcements
const courseAnnouncements = [
  {
    id: "ann-1",
    title: "Midterm Exam Date Announced",
    content:
      "The midterm exam will be held on December 18th. Please review chapters 1-5.",
    date: "2025-12-10",
  },
  {
    id: "ann-2",
    title: "Office Hours Change",
    content:
      "Office hours will be moved to Thursdays 3-5 PM for the remainder of the semester.",
    date: "2025-12-05",
  },
  {
    id: "ann-3",
    title: "Assignment Extension",
    content:
      "Due to the holiday, the essay deadline has been extended by 2 days.",
    date: "2025-12-01",
  },
];

export default function StudentCourseDetailPage() {
  const params = useParams();
  const courseId = params.id as string;
  const [activeTab, setActiveTab] = useState("overview");

  const course = mockCourses.find((c) => c.id === courseId);
  const assignments = getAssignmentsByCourse(courseId);
  const materials = courseMaterials;
  const announcements = courseAnnouncements;

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold mb-2">Course Not Found</h2>
        <p className="text-muted-foreground mb-4">
          The course you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/student/courses">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Courses
          </Button>
        </Link>
      </div>
    );
  }

  // Mock progress data
  const courseProgress = 72;
  const completedAssignments = Math.floor(assignments.length * 0.7);
  const currentGrade = "B+";

  // Pre-compute assignment statuses based on assignment index for consistency
  const assignmentStatuses = assignments.map((_, index) => {
    const statusValue = index % 3;
    if (statusValue === 0)
      return {
        status: "completed",
        label: "Completed",
        color: "bg-green-100 text-green-700",
      };
    if (statusValue === 1)
      return {
        status: "pending",
        label: "Pending",
        color: "bg-amber-100 text-amber-700",
      };
    return {
      status: "upcoming",
      label: "Upcoming",
      color: "bg-blue-100 text-blue-700",
    };
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="h-4 w-4" />;
      case "document":
      default:
        return <FileText className="h-4 w-4" />;
    }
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
        <Link
          href="/student/courses"
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge
                variant="outline"
                className="bg-blue-100 text-blue-700 border-0"
              >
                {course.subject}
              </Badge>
              <Badge variant="outline">{course.grade}</Badge>
            </div>
            <h1 className="text-2xl font-bold">{course.title}</h1>
            <p className="text-muted-foreground mt-1">{course.description}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Current Grade</p>
              <p className="text-2xl font-bold text-green-600">
                {currentGrade}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Progress Overview */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-4 gap-4"
      >
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <BookOpen className="h-5 w-5 text-blue-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Progress</p>
                <p className="text-xl font-bold">{courseProgress}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100">
                <CheckCircle className="h-5 w-5 text-green-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-xl font-bold">
                  {completedAssignments}/{assignments.length}
                </p>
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
                <p className="text-sm font-bold">
                  {course.schedule.split(" - ")[0]}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100">
                <GraduationCap className="h-5 w-5 text-purple-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Grade</p>
                <p className="text-xl font-bold text-green-600">
                  {currentGrade}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="assignments">Assignments</TabsTrigger>
            <TabsTrigger value="materials">Materials</TabsTrigger>
            <TabsTrigger value="announcements">Announcements</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Course Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>Course Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Overall Progress</span>
                      <span className="font-medium">{courseProgress}%</span>
                    </div>
                    <Progress value={courseProgress} className="h-3" />
                  </div>
                  <div className="pt-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">
                        Assignments Completed
                      </span>
                      <span className="font-medium">
                        {completedAssignments}/{assignments.length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">
                        Materials Viewed
                      </span>
                      <span className="font-medium">4/5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">
                        Quizzes Taken
                      </span>
                      <span className="font-medium">2/3</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Deadlines */}
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Deadlines</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {assignments.slice(0, 3).map((assignment) => (
                      <Link
                        key={assignment.id}
                        href={`/student/assignments/${assignment.id}`}
                        className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted transition-colors"
                      >
                        <div>
                          <p className="font-medium">{assignment.title}</p>
                          <p className="text-sm text-muted-foreground">
                            Due:{" "}
                            {new Date(assignment.dueDate).toLocaleDateString()}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Announcements */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Announcements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {announcements.slice(0, 2).map((announcement) => (
                    <div
                      key={announcement.id}
                      className="p-4 rounded-lg border"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium">{announcement.title}</h4>
                        <span className="text-sm text-muted-foreground">
                          {new Date(announcement.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {announcement.content}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Assignments Tab */}
          <TabsContent value="assignments" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>All Assignments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {assignments.map((assignment, index) => {
                    const statusInfo = assignmentStatuses[index];
                    return (
                      <Link
                        key={assignment.id}
                        href={`/student/assignments/${assignment.id}`}
                        className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted transition-colors group"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium group-hover:text-primary transition-colors">
                              {assignment.title}
                            </h4>
                            <Badge className={statusInfo.color}>
                              {statusInfo.label}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {assignment.description.slice(0, 80)}...
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              Due:{" "}
                              {new Date(
                                assignment.dueDate
                              ).toLocaleDateString()}
                            </span>
                            <span>{assignment.totalPoints} points</span>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                      </Link>
                    );
                  })}
                </div>

                {assignments.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No assignments yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Materials Tab */}
          <TabsContent value="materials" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Course Materials</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {materials.map((material) => (
                    <div
                      key={material.id}
                      className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-lg ${
                            material.type === "video"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {getTypeIcon(material.type)}
                        </div>
                        <div>
                          <p className="font-medium">{material.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {material.type === "video"
                              ? material.duration
                              : material.size}{" "}
                            • Uploaded{" "}
                            {new Date(material.uploadedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Announcements Tab */}
          <TabsContent value="announcements" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>All Announcements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {announcements.map((announcement) => (
                    <div
                      key={announcement.id}
                      className="p-4 rounded-lg border"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium">{announcement.title}</h4>
                        <span className="text-sm text-muted-foreground">
                          {new Date(announcement.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-muted-foreground">
                        {announcement.content}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}
