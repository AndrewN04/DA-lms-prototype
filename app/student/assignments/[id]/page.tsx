"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft,
  Calendar,
  Clock,
  FileText,
  Upload,
  CheckCircle,
  AlertCircle,
  Download,
  Send,
  Paperclip,
  X,
} from "lucide-react";
import { mockAssignments, mockCourses } from "@/lib/mock-data";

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

export default function AssignmentDetailPage() {
  const params = useParams();
  const assignmentId = params.id as string;
  const [textSubmission, setTextSubmission] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const assignment = mockAssignments.find((a) => a.id === assignmentId);
  const course = assignment
    ? mockCourses.find((c) => c.id === assignment.courseId)
    : null;

  // Mock submission status - randomly determine if already submitted
  const wasAlreadySubmitted = assignmentId.includes("1");
  const mockGrade = wasAlreadySubmitted ? 92 : null;
  const mockFeedback = wasAlreadySubmitted
    ? "Excellent work! Your analysis was thorough and well-structured. Consider adding more examples in future submissions."
    : null;

  if (!assignment) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <FileText className="h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold mb-2">Assignment Not Found</h2>
        <p className="text-muted-foreground mb-4">
          The assignment you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/student/assignments">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Assignments
          </Button>
        </Link>
      </div>
    );
  }

  const dueDate = new Date(assignment.dueDate);
  const now = new Date();
  const isPastDue = dueDate < now;
  const daysUntilDue = Math.ceil(
    (dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );

  const handleFileUpload = () => {
    // Mock file upload
    const mockFileName = `document_${Date.now()}.pdf`;
    setUploadedFiles([...uploadedFiles, mockFileName]);
  };

  const removeFile = (fileName: string) => {
    setUploadedFiles(uploadedFiles.filter((f) => f !== fileName));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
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
      {/* Back Button & Header */}
      <motion.div variants={itemVariants}>
        <Link
          href="/student/assignments"
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Assignments
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge className={getTypeColor(assignment.type)}>
                {assignment.type}
              </Badge>
              {wasAlreadySubmitted || isSubmitted ? (
                <Badge className="bg-green-100 text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Submitted
                </Badge>
              ) : isPastDue ? (
                <Badge className="bg-red-100 text-red-700">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  Past Due
                </Badge>
              ) : (
                <Badge className="bg-amber-100 text-amber-700">
                  <Clock className="h-3 w-3 mr-1" />
                  {daysUntilDue} days left
                </Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold">{assignment.title}</h1>
            <p className="text-muted-foreground mt-1">
              {course?.title || assignment.courseName}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Points</p>
            <p className="text-2xl font-bold">{assignment.totalPoints}</p>
          </div>
        </div>
      </motion.div>

      {/* Assignment Info Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <Calendar className="h-5 w-5 text-blue-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Due Date</p>
                <p className="font-semibold">
                  {dueDate.toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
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
                <p className="text-sm text-muted-foreground">Time Remaining</p>
                <p className="font-semibold">
                  {isPastDue
                    ? "Past Due"
                    : `${daysUntilDue} day${daysUntilDue !== 1 ? "s" : ""}`}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100">
                <FileText className="h-5 w-5 text-green-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Type</p>
                <p className="font-semibold capitalize">{assignment.type}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assignment Details */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Assignment Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {assignment.description}
              </p>
              <div className="mt-6 pt-6 border-t">
                <h4 className="font-medium mb-3">Instructions</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>
                    Read the assignment description carefully before starting.
                  </li>
                  <li>
                    Submit your work before the deadline to avoid late
                    penalties.
                  </li>
                  <li>Make sure to cite any sources you use in your work.</li>
                  <li>
                    You can resubmit your work until the deadline if needed.
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Submission Section */}
          {!wasAlreadySubmitted && !isSubmitted && (
            <Card>
              <CardHeader>
                <CardTitle>Your Submission</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Text Submission */}
                <div className="space-y-2">
                  <Label htmlFor="submission">Text Response (optional)</Label>
                  <textarea
                    id="submission"
                    placeholder="Enter your response here..."
                    value={textSubmission}
                    onChange={(e) => setTextSubmission(e.target.value)}
                    className="w-full min-h-32 p-3 rounded-lg border bg-background resize-y"
                  />
                </div>

                {/* File Upload */}
                <div className="space-y-3">
                  <Label>Attachments</Label>
                  <div
                    className="border-2 border-dashed rounded-lg p-6 text-center hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={handleFileUpload}
                  >
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm font-medium">Click to upload files</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      PDF, DOC, DOCX, or images up to 10MB
                    </p>
                  </div>

                  {uploadedFiles.length > 0 && (
                    <div className="space-y-2">
                      {uploadedFiles.map((file) => (
                        <div
                          key={file}
                          className="flex items-center justify-between p-3 rounded-lg bg-muted"
                        >
                          <div className="flex items-center gap-2">
                            <Paperclip className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{file}</span>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => removeFile(file)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleSubmit}
                  disabled={
                    isSubmitting ||
                    (!textSubmission && uploadedFiles.length === 0)
                  }
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Submit Assignment
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Submitted Confirmation */}
          {(wasAlreadySubmitted || isSubmitted) && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Submission Received
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                  <p className="text-green-700">
                    Your assignment was submitted successfully on{" "}
                    {new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                    .
                  </p>
                </div>

                {mockGrade && (
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-muted-foreground">Your Grade</span>
                      <span className="text-2xl font-bold text-green-600">
                        {mockGrade}/{assignment.totalPoints}
                      </span>
                    </div>
                    {mockFeedback && (
                      <div>
                        <h4 className="font-medium mb-2">Teacher Feedback</h4>
                        <p className="text-muted-foreground p-3 rounded-lg bg-muted">
                          {mockFeedback}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Sidebar */}
        <motion.div variants={itemVariants} className="space-y-6">
          {/* Submission Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Submission Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Status</span>
                {wasAlreadySubmitted || isSubmitted ? (
                  <Badge className="bg-green-100 text-green-700">
                    Submitted
                  </Badge>
                ) : (
                  <Badge className="bg-amber-100 text-amber-700">
                    Not Submitted
                  </Badge>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Attempts</span>
                <span className="font-medium">
                  {wasAlreadySubmitted || isSubmitted ? "1" : "0"} / Unlimited
                </span>
              </div>
              {mockGrade && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Grade</span>
                  <span className="font-medium text-green-600">
                    {mockGrade}%
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Download className="h-4 w-4" />
                Assignment Guidelines
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <FileText className="h-4 w-4" />
                Rubric (PDF)
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <FileText className="h-4 w-4" />
                Example Submission
              </Button>
            </CardContent>
          </Card>

          {/* Course Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Course</CardTitle>
            </CardHeader>
            <CardContent>
              <Link
                href={`/student/courses/${assignment.courseId}`}
                className="block p-3 rounded-lg border hover:bg-muted transition-colors"
              >
                <p className="font-medium">{assignment.courseName}</p>
                <p className="text-sm text-muted-foreground">
                  View course details →
                </p>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
