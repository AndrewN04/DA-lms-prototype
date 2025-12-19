"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Trophy,
  Star,
  Flame,
  Target,
  BookOpen,
  Calendar,
  Clock,
  Award,
  Zap,
  TrendingUp,
  Edit,
  Save,
  X,
  CheckCircle,
  GraduationCap,
} from "lucide-react";
import {
  mockAchievements,
  mockStudents,
  mockCourses,
  mockEnrollments,
  mockGrades,
  getEnrollmentProgress,
} from "@/lib/mock-data";

export default function StudentProfilePage() {
  const student = mockStudents[0]; // Current logged-in student
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState({
    name: student.name,
    email: student.email,
  });

  // Get enrolled courses for this student
  const enrolledCourseIds = mockEnrollments
    .filter((e) => e.studentId === student.id)
    .map((e) => e.courseId);
  const enrolledCourses = mockCourses.filter((c) =>
    enrolledCourseIds.includes(c.id)
  );

  // Calculate overall grade
  const studentGrades = mockGrades.filter((g) => g.studentId === student.id);
  const averageGrade =
    studentGrades.length > 0
      ? studentGrades.reduce(
          (sum, g) => sum + (g.score / g.maxScore) * 100,
          0
        ) / studentGrades.length
      : 0;

  // Calculate study stats
  const totalAssignmentsCompleted = studentGrades.length;
  const currentStreak = 7; // Mock data
  const totalStudyHours = 42; // Mock data
  const weeklyGoalProgress = 75; // Mock data

  // Get achievement icon
  const getAchievementIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      trophy: <Trophy className="h-6 w-6" />,
      star: <Star className="h-6 w-6" />,
      flame: <Flame className="h-6 w-6" />,
      target: <Target className="h-6 w-6" />,
      book: <BookOpen className="h-6 w-6" />,
      zap: <Zap className="h-6 w-6" />,
    };
    return icons[iconName] || <Award className="h-6 w-6" />;
  };

  // Get achievement color
  const getAchievementColor = (category: string) => {
    const colors: Record<string, string> = {
      academic: "from-blue-500 to-blue-600",
      engagement: "from-green-500 to-green-600",
      streak: "from-orange-500 to-orange-600",
      special: "from-purple-500 to-purple-600",
    };
    return colors[category] || "from-gray-500 to-gray-600";
  };

  const handleSaveProfile = () => {
    // In a real app, this would save to the backend
    setIsEditing(false);
  };

  const unlockedAchievements = mockAchievements.filter((a) => a.unlockedAt);
  const lockedAchievements = mockAchievements.filter((a) => !a.unlockedAt);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
        <p className="text-muted-foreground">
          View and manage your profile, achievements, and progress
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-1"
        >
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 relative">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={student.avatar} alt={student.name} />
                  <AvatarFallback className="text-2xl">
                    {student.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 bg-linear-to-br from-yellow-400 to-orange-500 rounded-full p-2">
                  <Flame className="h-4 w-4 text-white" />
                </div>
              </div>
              {isEditing ? (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={editedProfile.name}
                      onChange={(e) =>
                        setEditedProfile({
                          ...editedProfile,
                          name: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={editedProfile.email}
                      onChange={(e) =>
                        setEditedProfile({
                          ...editedProfile,
                          email: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="flex gap-2 justify-center">
                    <Button size="sm" onClick={handleSaveProfile}>
                      <Save className="h-4 w-4 mr-1" />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                    >
                      <X className="h-4 w-4 mr-1" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <CardTitle className="text-xl">{student.name}</CardTitle>
                  <CardDescription>{student.email}</CardDescription>
                  <Badge variant="secondary" className="mt-2">
                    <GraduationCap className="h-3 w-3 mr-1" />
                    {student.grade}
                  </Badge>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="mt-3"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Edit Profile
                  </Button>
                </>
              )}
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center p-4 bg-linear-to-br from-primary/10 to-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary">
                    {averageGrade.toFixed(1)}%
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Overall Average
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-center gap-1 text-orange-500 font-bold text-xl">
                      <Flame className="h-5 w-5" />
                      {currentStreak}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Day Streak
                    </div>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-center gap-1 text-blue-500 font-bold text-xl">
                      <Clock className="h-5 w-5" />
                      {totalStudyHours}h
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Study Hours
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Weekly Goal</span>
                    <span className="font-medium">{weeklyGoalProgress}%</span>
                  </div>
                  <Progress value={weeklyGoalProgress} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Tabs defaultValue="achievements" className="space-y-4">
            <TabsList>
              <TabsTrigger value="achievements">
                <Trophy className="h-4 w-4 mr-2" />
                Achievements
              </TabsTrigger>
              <TabsTrigger value="courses">
                <BookOpen className="h-4 w-4 mr-2" />
                Courses
              </TabsTrigger>
              <TabsTrigger value="stats">
                <TrendingUp className="h-4 w-4 mr-2" />
                Statistics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="achievements" className="space-y-4">
              {/* Unlocked Achievements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-500" />
                    Unlocked Achievements
                  </CardTitle>
                  <CardDescription>
                    You&apos;ve earned {unlockedAchievements.length} of{" "}
                    {mockAchievements.length} achievements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {unlockedAchievements.map((achievement, index) => (
                      <motion.div
                        key={achievement.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center gap-4 p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                      >
                        <div
                          className={`p-3 rounded-full bg-linear-to-br ${getAchievementColor(
                            achievement.category
                          )} text-white`}
                        >
                          {getAchievementIcon(achievement.icon)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">
                              {achievement.title}
                            </h4>
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {achievement.description}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              +{achievement.points} XP
                            </Badge>
                            {achievement.unlockedAt && (
                              <span className="text-xs text-muted-foreground">
                                {new Date(
                                  achievement.unlockedAt
                                ).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Locked Achievements */}
              {lockedAchievements.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-muted-foreground">
                      <Target className="h-5 w-5" />
                      Locked Achievements
                    </CardTitle>
                    <CardDescription>
                      Keep going to unlock these achievements!
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {lockedAchievements.map((achievement) => (
                        <div
                          key={achievement.id}
                          className="flex items-center gap-4 p-4 rounded-lg border bg-muted/30 opacity-60"
                        >
                          <div className="p-3 rounded-full bg-muted text-muted-foreground">
                            {getAchievementIcon(achievement.icon)}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold">
                              {achievement.title}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {achievement.description}
                            </p>
                            <Badge variant="outline" className="text-xs mt-1">
                              +{achievement.points} XP
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="courses" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-blue-500" />
                    Enrolled Courses
                  </CardTitle>
                  <CardDescription>
                    You&apos;re enrolled in {enrolledCourses.length} courses
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {enrolledCourses.map((course, index) => {
                      const progress = getEnrollmentProgress(
                        student.id,
                        course.id
                      );

                      return (
                        <motion.div
                          key={course.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                        >
                          <div className="h-12 w-12 rounded-lg bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                            <BookOpen className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold">{course.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              {course.schedule} • {course.subject}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <Progress
                                value={progress}
                                className="h-2 flex-1"
                              />
                              <span className="text-sm font-medium">
                                {progress}%
                              </span>
                            </div>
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
                            {progress >= 80
                              ? "Excellent"
                              : progress >= 60
                              ? "Good"
                              : "In Progress"}
                          </Badge>
                        </motion.div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="stats" className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total XP Earned
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <Zap className="h-8 w-8 text-yellow-500" />
                      <span className="text-3xl font-bold">
                        {unlockedAchievements.reduce(
                          (sum, a) => sum + a.points,
                          0
                        )}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Assignments Completed
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-8 w-8 text-green-500" />
                      <span className="text-3xl font-bold">
                        {totalAssignmentsCompleted}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Best Streak
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <Flame className="h-8 w-8 text-orange-500" />
                      <span className="text-3xl font-bold">14 days</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Courses Enrolled
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-8 w-8 text-blue-500" />
                      <span className="text-3xl font-bold">
                        {enrolledCourses.length}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Weekly Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end justify-between gap-2 h-32">
                    {[
                      { day: "Mon", height: 65 },
                      { day: "Tue", height: 45 },
                      { day: "Wed", height: 80 },
                      { day: "Thu", height: 55 },
                      { day: "Fri", height: 90 },
                      { day: "Sat", height: 30 },
                      { day: "Sun", height: 25 },
                    ].map(({ day, height }, index) => (
                      <div
                        key={day}
                        className="flex-1 flex flex-col items-center gap-1"
                      >
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="w-full bg-linear-to-t from-primary to-primary/60 rounded-t"
                        />
                        <span className="text-xs text-muted-foreground">
                          {day}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
