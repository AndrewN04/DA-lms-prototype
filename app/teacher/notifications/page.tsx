"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Bell,
  ClipboardList,
  GraduationCap,
  Clock,
  Megaphone,
  Check,
  CheckCheck,
  Trash2,
  Plus,
  Send,
} from "lucide-react";
import {
  mockTeacherNotifications,
  mockCourses,
  type Notification,
} from "@/lib/mock-data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const notificationIcons: Record<Notification["type"], typeof Bell> = {
  assignment: ClipboardList,
  grade: GraduationCap,
  deadline: Clock,
  announcement: Megaphone,
  submission: ClipboardList,
};

const notificationColors: Record<Notification["type"], string> = {
  assignment: "bg-blue-100 text-blue-700",
  grade: "bg-green-100 text-green-700",
  deadline: "bg-amber-100 text-amber-700",
  announcement: "bg-purple-100 text-purple-700",
  submission: "bg-gray-100 text-gray-700",
};

export default function TeacherNotificationsPage() {
  const [notifications, setNotifications] = useState(mockTeacherNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: "",
    message: "",
    courseId: "",
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications =
    filter === "unread" ? notifications.filter((n) => !n.read) : notifications;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const sendAnnouncement = () => {
    if (
      !newAnnouncement.title ||
      !newAnnouncement.message ||
      !newAnnouncement.courseId
    ) {
      return;
    }

    const course = mockCourses.find((c) => c.id === newAnnouncement.courseId);
    const newNotif: Notification = {
      id: `tnotif-${Date.now()}`,
      type: "announcement",
      title: "Announcement Sent",
      message: `Your announcement "${newAnnouncement.title}" was sent to ${course?.title}`,
      courseId: newAnnouncement.courseId,
      courseName: course?.title,
      timestamp: new Date().toISOString(),
      read: true,
    };

    setNotifications((prev) => [newNotif, ...prev]);
    setNewAnnouncement({ title: "", message: "", courseId: "" });
    setDialogOpen(false);
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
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
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-muted-foreground">
            Stay updated with submissions and send announcements
          </p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <Button variant="outline" onClick={markAllAsRead} className="gap-2">
              <CheckCheck className="h-4 w-4" />
              Mark all read
            </Button>
          )}
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                New Announcement
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Announcement</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="course">Course</Label>
                  <Select
                    value={newAnnouncement.courseId}
                    onValueChange={(value) =>
                      setNewAnnouncement((prev) => ({
                        ...prev,
                        courseId: value,
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a course" />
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
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    placeholder="Announcement title"
                    value={newAnnouncement.title}
                    onChange={(e) =>
                      setNewAnnouncement((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <textarea
                    id="message"
                    placeholder="Write your announcement..."
                    className="w-full min-h-24 px-3 py-2 border rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                    value={newAnnouncement.message}
                    onChange={(e) =>
                      setNewAnnouncement((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                  />
                </div>
                <Button
                  className="w-full gap-2"
                  onClick={sendAnnouncement}
                  disabled={
                    !newAnnouncement.title ||
                    !newAnnouncement.message ||
                    !newAnnouncement.courseId
                  }
                >
                  <Send className="h-4 w-4" />
                  Send Announcement
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      {/* Stats & Filter */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="px-3 py-1">
            {unreadCount} unread
          </Badge>
          <Badge variant="outline" className="px-3 py-1">
            {notifications.length} total
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            All
          </Button>
          <Button
            variant={filter === "unread" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("unread")}
          >
            Unread
          </Button>
        </div>
      </motion.div>

      {/* Notifications List */}
      <motion.div variants={containerVariants} className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <motion.div variants={itemVariants}>
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Bell className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="font-semibold text-lg mb-1">No notifications</h3>
                <p className="text-muted-foreground text-center">
                  {filter === "unread"
                    ? "You've read all your notifications!"
                    : "You don't have any notifications yet."}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          filteredNotifications.map((notification) => {
            const Icon = notificationIcons[notification.type];
            return (
              <motion.div key={notification.id} variants={itemVariants}>
                <Card
                  className={`transition-colors ${
                    !notification.read ? "bg-primary/5 border-primary/20" : ""
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-2 rounded-lg ${
                          notificationColors[notification.type]
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold">
                              {notification.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mt-0.5">
                              {notification.message}
                            </p>
                            {notification.courseName && (
                              <Badge variant="outline" className="mt-2 text-xs">
                                {notification.courseName}
                              </Badge>
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            {formatTimestamp(notification.timestamp)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          {notification.link && (
                            <Link href={notification.link}>
                              <Button size="sm" variant="outline">
                                View
                              </Button>
                            </Link>
                          )}
                          {!notification.read && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => markAsRead(notification.id)}
                            >
                              <Check className="h-4 w-4 mr-1" />
                              Mark as read
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-muted-foreground hover:text-destructive"
                            onClick={() => deleteNotification(notification.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })
        )}
      </motion.div>
    </motion.div>
  );
}
