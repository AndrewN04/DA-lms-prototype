"use client";

import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth-context";
import {
  Users,
  BookOpen,
  ClipboardCheck,
  TrendingUp,
  Clock,
  AlertCircle,
} from "lucide-react";

// Mock data for dashboard
const stats = [
  { label: "Total Students", value: "127", icon: Users, trend: "+5 this week" },
  { label: "Active Courses", value: "4", icon: BookOpen, trend: "Fall 2025" },
  {
    label: "Pending Grades",
    value: "23",
    icon: ClipboardCheck,
    trend: "Due soon",
  },
  {
    label: "Avg. Performance",
    value: "84%",
    icon: TrendingUp,
    trend: "+3% vs last month",
  },
];

const recentActivity = [
  {
    id: 1,
    type: "submission",
    message: "Alex Chen submitted Math Homework #5",
    time: "10 min ago",
  },
  {
    id: 2,
    type: "grade",
    message: "You graded 15 assignments in Science 101",
    time: "1 hour ago",
  },
  {
    id: 3,
    type: "announcement",
    message: "New announcement posted in English Literature",
    time: "2 hours ago",
  },
  {
    id: 4,
    type: "submission",
    message: "Maria Garcia submitted Essay Draft",
    time: "3 hours ago",
  },
];

const upcomingDeadlines = [
  {
    id: 1,
    title: "Math Quiz #3",
    course: "Algebra II",
    due: "Tomorrow",
    urgent: true,
  },
  {
    id: 2,
    title: "Science Lab Report",
    course: "Biology",
    due: "Dec 20",
    urgent: false,
  },
  {
    id: 3,
    title: "Book Report",
    course: "English Lit",
    due: "Dec 22",
    urgent: false,
  },
];

export default function TeacherDashboard() {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          {getGreeting()}, {user?.name?.split(" ")[0] || "Teacher"}
        </h1>
        <p className="text-muted-foreground mt-1">
          Here&apos;s what&apos;s happening with your classes today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.trend}
                    </p>
                  </div>
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0"
                >
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{activity.message}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Deadlines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-muted-foreground" />
                Upcoming Deadlines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingDeadlines.map((deadline) => (
                <div
                  key={deadline.id}
                  className="flex items-center justify-between pb-3 border-b last:border-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium">{deadline.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {deadline.course}
                    </p>
                  </div>
                  <Badge
                    variant={deadline.urgent ? "destructive" : "secondary"}
                  >
                    {deadline.due}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
