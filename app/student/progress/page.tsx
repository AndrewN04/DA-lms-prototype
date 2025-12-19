"use client";

import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  TrendingUp,
  Target,
  Calendar,
  Clock,
  BookOpen,
  Award,
  CheckCircle,
  Flame,
  Zap,
  Star,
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

// Mock learning streak data
const learningStreak = {
  currentStreak: 12,
  longestStreak: 24,
  totalDays: 87,
  weeklyGoal: 5,
  daysThisWeek: 4,
};

// Mock achievements
const achievements = [
  {
    id: 1,
    title: "Fast Learner",
    description: "Complete 10 assignments on time",
    icon: Zap,
    progress: 80,
    unlocked: true,
  },
  {
    id: 2,
    title: "Perfect Week",
    description: "Study 7 days in a row",
    icon: Star,
    progress: 100,
    unlocked: true,
  },
  {
    id: 3,
    title: "Grade Master",
    description: "Achieve A grades in 3 courses",
    icon: Award,
    progress: 66,
    unlocked: false,
  },
  {
    id: 4,
    title: "Dedication",
    description: "30 day learning streak",
    icon: Flame,
    progress: 40,
    unlocked: false,
  },
];

// Mock weekly activity
const weeklyActivity = [
  { day: "Mon", hours: 2.5, assignments: 1 },
  { day: "Tue", hours: 3.0, assignments: 2 },
  { day: "Wed", hours: 1.5, assignments: 0 },
  { day: "Thu", hours: 4.0, assignments: 1 },
  { day: "Fri", hours: 2.0, assignments: 1 },
  { day: "Sat", hours: 0.5, assignments: 0 },
  { day: "Sun", hours: 0, assignments: 0 },
];

// Generate course progress data
const getCourseProgress = () => {
  return mockCourses
    .filter((c) => c.status === "active")
    .map((course) => {
      const assignments = mockAssignments.filter(
        (a) => a.courseId === course.id
      );
      const completed = Math.floor(Math.random() * assignments.length);
      const progress = Math.floor(Math.random() * 30) + 65;

      return {
        id: course.id,
        name: course.title,
        subject: course.subject,
        progress,
        assignmentsCompleted: completed,
        totalAssignments: assignments.length,
        hoursSpent: Math.floor(Math.random() * 20) + 10,
        lastAccessed: "2 hours ago",
      };
    });
};

export default function StudentProgressPage() {
  const courseProgress = getCourseProgress();

  const totalHoursThisWeek = weeklyActivity.reduce(
    (acc, day) => acc + day.hours,
    0
  );
  const totalAssignmentsThisWeek = weeklyActivity.reduce(
    (acc, day) => acc + day.assignments,
    0
  );

  const overallProgress =
    courseProgress.length > 0
      ? Math.round(
          courseProgress.reduce((acc, c) => acc + c.progress, 0) /
            courseProgress.length
        )
      : 0;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold">My Progress</h1>
        <p className="text-muted-foreground">
          Track your learning journey and achievements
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
                <Flame className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Learning Streak</p>
                <p className="text-2xl font-bold">
                  {learningStreak.currentStreak} days
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <Clock className="h-5 w-5 text-blue-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Hours This Week</p>
                <p className="text-2xl font-bold">{totalHoursThisWeek}h</p>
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
                <p className="text-sm text-muted-foreground">
                  Assignments Done
                </p>
                <p className="text-2xl font-bold">{totalAssignmentsThisWeek}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-100">
                <Target className="h-5 w-5 text-amber-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Overall Progress
                </p>
                <p className="text-2xl font-bold">{overallProgress}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Activity */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Weekly Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between gap-2 h-40 mb-4">
                {weeklyActivity.map((day, index) => {
                  const maxHours = Math.max(
                    ...weeklyActivity.map((d) => d.hours)
                  );
                  const height =
                    day.hours > 0 ? (day.hours / maxHours) * 100 : 5;
                  const isToday = index === new Date().getDay() - 1;

                  return (
                    <div
                      key={day.day}
                      className="flex-1 flex flex-col items-center gap-2"
                    >
                      <div
                        className={`w-full rounded-t-lg transition-all ${
                          isToday ? "bg-primary" : "bg-primary/30"
                        }`}
                        style={{ height: `${height}%`, minHeight: "8px" }}
                      />
                      <span
                        className={`text-xs ${
                          isToday
                            ? "font-bold text-primary"
                            : "text-muted-foreground"
                        }`}
                      >
                        {day.day}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <p className="text-sm text-muted-foreground">Weekly Goal</p>
                  <p className="font-medium">
                    {learningStreak.daysThisWeek}/{learningStreak.weeklyGoal}{" "}
                    days
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Best Day</p>
                  <p className="font-medium">Thursday (4h)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Learning Streak */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-orange-500" />
                Learning Streak
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center py-4">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-linear-to-br from-orange-400 to-red-500 mb-3">
                  <span className="text-3xl font-bold text-white">
                    {learningStreak.currentStreak}
                  </span>
                </div>
                <p className="text-lg font-medium">Day Streak!</p>
                <p className="text-sm text-muted-foreground">
                  Keep it going! 🔥
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Longest Streak</span>
                  <span className="font-medium">
                    {learningStreak.longestStreak} days
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Total Study Days
                  </span>
                  <span className="font-medium">
                    {learningStreak.totalDays} days
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Course Progress */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Course Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {courseProgress.map((course) => (
                <div key={course.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{course.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {course.subject} • {course.assignmentsCompleted}/
                        {course.totalAssignments} assignments •{" "}
                        {course.hoursSpent}h spent
                      </p>
                    </div>
                    <span className="text-lg font-bold text-primary">
                      {course.progress}%
                    </span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Achievements */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-4 rounded-lg border text-center ${
                    achievement.unlocked ? "bg-primary/5" : "bg-muted/50"
                  }`}
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-3 ${
                      achievement.unlocked
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <achievement.icon className="h-6 w-6" />
                  </div>
                  <h4 className="font-medium mb-1">{achievement.title}</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    {achievement.description}
                  </p>
                  {achievement.unlocked ? (
                    <Badge className="bg-green-100 text-green-700">
                      Unlocked!
                    </Badge>
                  ) : (
                    <div className="space-y-1">
                      <Progress
                        value={achievement.progress}
                        className="h-1.5"
                      />
                      <p className="text-xs text-muted-foreground">
                        {achievement.progress}% complete
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Study Goals */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Weekly Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Study Hours</span>
                  <span className="font-medium">{totalHoursThisWeek}/15h</span>
                </div>
                <Progress
                  value={(totalHoursThisWeek / 15) * 100}
                  className="h-2"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Assignments</span>
                  <span className="font-medium">
                    {totalAssignmentsThisWeek}/5
                  </span>
                </div>
                <Progress
                  value={(totalAssignmentsThisWeek / 5) * 100}
                  className="h-2"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Active Days</span>
                  <span className="font-medium">
                    {learningStreak.daysThisWeek}/{learningStreak.weeklyGoal}
                  </span>
                </div>
                <Progress
                  value={
                    (learningStreak.daysThisWeek / learningStreak.weeklyGoal) *
                    100
                  }
                  className="h-2"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
