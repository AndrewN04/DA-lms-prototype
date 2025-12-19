"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Users,
  CheckCircle,
  FileText,
  Download,
  Send,
  Search,
} from "lucide-react";
import {
  getAssignmentById,
  getCourseById,
  getSubmissionsByAssignment,
  mockStudents,
  assignmentTypeColors,
  statusColors,
  type Submission,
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

export default function TeacherAssignmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [gradingDialogOpen, setGradingDialogOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] =
    useState<Submission | null>(null);
  const [gradeInput, setGradeInput] = useState("");
  const [feedbackInput, setFeedbackInput] = useState("");
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [initialized, setInitialized] = useState(false);

  const assignment = getAssignmentById(id);
  const course = assignment ? getCourseById(assignment.courseId) : null;

  // Initialize submissions once
  if (!initialized && assignment) {
    const initialSubmissions = getSubmissionsByAssignment(id);
    // Add missing students as "missing" submissions
    const submittedStudentIds = new Set(
      initialSubmissions.map((s) => s.studentId)
    );
    const enrolledStudents = mockStudents.filter((s) =>
      s.enrolledCourses.includes(assignment.courseId)
    );
    const missingSubmissions: Submission[] = enrolledStudents
      .filter((s) => !submittedStudentIds.has(s.id))
      .map((student) => ({
        id: `missing-${student.id}`,
        assignmentId: id,
        studentId: student.id,
        studentName: student.name,
        submittedAt: "",
        status: "missing" as const,
      }));
    setSubmissions([...initialSubmissions, ...missingSubmissions]);
    setInitialized(true);
  }

  if (!assignment || !course) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] gap-4">
        <FileText className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Assignment not found</h2>
        <Button onClick={() => router.push("/teacher/assignments")}>
          Back to Assignments
        </Button>
      </div>
    );
  }

  const filteredSubmissions = submissions.filter((submission) => {
    const matchesSearch = submission.studentName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || submission.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: submissions.length,
    submitted: submissions.filter((s) => s.status === "submitted").length,
    graded: submissions.filter((s) => s.status === "graded").length,
    late: submissions.filter((s) => s.status === "late").length,
    missing: submissions.filter((s) => s.status === "missing").length,
  };

  const openGradingDialog = (submission: Submission) => {
    setSelectedSubmission(submission);
    setGradeInput(submission.grade?.toString() || "");
    setFeedbackInput(submission.feedback || "");
    setGradingDialogOpen(true);
  };

  const submitGrade = () => {
    if (!selectedSubmission || !gradeInput) return;

    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === selectedSubmission.id
          ? {
              ...s,
              grade: parseInt(gradeInput),
              feedback: feedbackInput,
              status: "graded" as const,
            }
          : s
      )
    );
    setGradingDialogOpen(false);
    setSelectedSubmission(null);
    setGradeInput("");
    setFeedbackInput("");
  };

  const getStatusColor = (status: Submission["status"]) => {
    switch (status) {
      case "graded":
        return "bg-green-100 text-green-700";
      case "submitted":
        return "bg-blue-100 text-blue-700";
      case "late":
        return "bg-amber-100 text-amber-700";
      case "missing":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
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
          onClick={() => router.push("/teacher/assignments")}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Assignments
        </Button>

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold">{assignment.title}</h1>
              <Badge className={assignmentTypeColors[assignment.type]}>
                {assignment.type}
              </Badge>
              <Badge className={statusColors[assignment.status]}>
                {assignment.status}
              </Badge>
            </div>
            <p className="text-muted-foreground">{assignment.description}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export Grades
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Assignment Info */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <FileText className="h-5 w-5 text-blue-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Course</p>
                <p className="font-semibold">{course.title}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-100">
                <Calendar className="h-5 w-5 text-amber-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Due Date</p>
                <p className="font-semibold">
                  {new Date(assignment.dueDate).toLocaleDateString()}
                </p>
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
                <p className="text-sm text-muted-foreground">Total Points</p>
                <p className="font-semibold">{assignment.totalPoints}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100">
                <Users className="h-5 w-5 text-purple-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Submissions</p>
                <p className="font-semibold">
                  {stats.submitted + stats.graded + stats.late} / {stats.total}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Bar */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="py-4">
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-sm">
                  <strong>{stats.graded}</strong> Graded
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-sm">
                  <strong>{stats.submitted}</strong> Submitted
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-sm">
                  <strong>{stats.late}</strong> Late
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-sm">
                  <strong>{stats.missing}</strong> Missing
                </span>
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
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search students..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Submissions</SelectItem>
            <SelectItem value="graded">Graded</SelectItem>
            <SelectItem value="submitted">Submitted</SelectItem>
            <SelectItem value="late">Late</SelectItem>
            <SelectItem value="missing">Missing</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      {/* Submissions List */}
      <motion.div variants={containerVariants} className="space-y-3">
        {filteredSubmissions.map((submission) => (
          <motion.div key={submission.id} variants={itemVariants}>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {getInitials(submission.studentName)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{submission.studentName}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        {submission.submittedAt ? (
                          <>
                            <Clock className="h-3 w-3" />
                            {formatDate(submission.submittedAt)}
                          </>
                        ) : (
                          <span className="text-red-500">Not submitted</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={getStatusColor(submission.status)}>
                      {submission.status}
                    </Badge>
                    {submission.grade !== undefined && (
                      <span className="font-semibold text-lg">
                        {submission.grade}/{assignment.totalPoints}
                      </span>
                    )}
                    {submission.status !== "missing" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openGradingDialog(submission)}
                      >
                        {submission.status === "graded"
                          ? "Edit Grade"
                          : "Grade"}
                      </Button>
                    )}
                  </div>
                </div>
                {submission.feedback && (
                  <div className="mt-3 p-3 bg-muted/50 rounded-lg text-sm">
                    <p className="text-muted-foreground font-medium mb-1">
                      Feedback:
                    </p>
                    <p>{submission.feedback}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Grading Dialog */}
      <Dialog open={gradingDialogOpen} onOpenChange={setGradingDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Grade Submission - {selectedSubmission?.studentName}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Score (out of {assignment.totalPoints})
              </label>
              <Input
                type="number"
                min={0}
                max={assignment.totalPoints}
                value={gradeInput}
                onChange={(e) => setGradeInput(e.target.value)}
                placeholder={`0-${assignment.totalPoints}`}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Feedback (optional)</label>
              <textarea
                className="w-full min-h-24 px-3 py-2 border rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Provide feedback for the student..."
                value={feedbackInput}
                onChange={(e) => setFeedbackInput(e.target.value)}
              />
            </div>
            <Button
              className="w-full gap-2"
              onClick={submitGrade}
              disabled={!gradeInput}
            >
              <Send className="h-4 w-4" />
              Submit Grade
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
