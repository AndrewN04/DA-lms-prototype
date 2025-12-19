// Mock data for the LMS portal

export interface Course {
    id: string;
    title: string;
    description: string;
    subject: string;
    grade: string;
    enrolledStudents: number;
    maxStudents: number;
    startDate: string;
    endDate: string;
    schedule: string;
    status: "active" | "upcoming" | "completed";
    coverImage?: string;
    teacherId: string;
}

export interface Student {
    id: string;
    name: string;
    email: string;
    grade: string;
    enrolledCourses: string[];
    avatar?: string;
    gpa: number;
    status: "active" | "inactive";
}

export interface Assignment {
    id: string;
    title: string;
    description: string;
    courseId: string;
    courseName: string;
    type: "homework" | "quiz" | "test" | "project" | "essay";
    dueDate: string;
    totalPoints: number;
    status: "draft" | "published" | "closed";
    submissionsCount: number;
    gradedCount: number;
}

export interface Submission {
    id: string;
    assignmentId: string;
    studentId: string;
    studentName: string;
    submittedAt: string;
    status: "submitted" | "late" | "graded" | "missing";
    grade?: number;
    feedback?: string;
}

// Mock Courses
export const mockCourses: Course[] = [
    {
        id: "course-1",
        title: "Algebra I",
        description: "Introduction to algebraic concepts including variables, equations, and functions. Students will learn to solve linear equations and understand graphing basics.",
        subject: "Mathematics",
        grade: "9th Grade",
        enrolledStudents: 28,
        maxStudents: 30,
        startDate: "2025-09-01",
        endDate: "2025-12-20",
        schedule: "Mon, Wed, Fri - 9:00 AM",
        status: "active",
        teacherId: "teacher-1",
    },
    {
        id: "course-2",
        title: "World History",
        description: "A comprehensive study of world civilizations from ancient times to the modern era. Focus on cultural, political, and economic developments.",
        subject: "Social Studies",
        grade: "10th Grade",
        enrolledStudents: 25,
        maxStudents: 30,
        startDate: "2025-09-01",
        endDate: "2025-12-20",
        schedule: "Tue, Thu - 10:30 AM",
        status: "active",
        teacherId: "teacher-1",
    },
    {
        id: "course-3",
        title: "Biology",
        description: "Study of living organisms, their structure, function, growth, and evolution. Includes laboratory experiments and hands-on learning.",
        subject: "Science",
        grade: "10th Grade",
        enrolledStudents: 24,
        maxStudents: 25,
        startDate: "2025-09-01",
        endDate: "2025-12-20",
        schedule: "Mon, Wed - 1:00 PM",
        status: "active",
        teacherId: "teacher-1",
    },
    {
        id: "course-4",
        title: "English Literature",
        description: "Exploration of classic and contemporary literature. Students will analyze texts, write essays, and develop critical thinking skills.",
        subject: "English",
        grade: "11th Grade",
        enrolledStudents: 22,
        maxStudents: 28,
        startDate: "2025-09-01",
        endDate: "2025-12-20",
        schedule: "Tue, Thu, Fri - 11:00 AM",
        status: "active",
        teacherId: "teacher-1",
    },
    {
        id: "course-5",
        title: "Physics",
        description: "Introduction to physics concepts including mechanics, thermodynamics, and waves. Hands-on experiments and problem-solving.",
        subject: "Science",
        grade: "11th Grade",
        enrolledStudents: 0,
        maxStudents: 25,
        startDate: "2026-01-15",
        endDate: "2026-05-30",
        schedule: "Mon, Wed, Fri - 2:00 PM",
        status: "upcoming",
        teacherId: "teacher-1",
    },
];

// Mock Students
export const mockStudents: Student[] = [
    { id: "student-1", name: "Alex Chen", email: "alex.chen@school.edu", grade: "10th Grade", enrolledCourses: ["course-1", "course-2", "course-3"], gpa: 3.4, status: "active" },
    { id: "student-2", name: "Emma Wilson", email: "emma.wilson@school.edu", grade: "10th Grade", enrolledCourses: ["course-1", "course-2"], gpa: 3.8, status: "active" },
    { id: "student-3", name: "Marcus Johnson", email: "marcus.j@school.edu", grade: "9th Grade", enrolledCourses: ["course-1"], gpa: 3.2, status: "active" },
    { id: "student-4", name: "Sofia Rodriguez", email: "sofia.r@school.edu", grade: "11th Grade", enrolledCourses: ["course-4"], gpa: 3.9, status: "active" },
    { id: "student-5", name: "Liam O'Brien", email: "liam.ob@school.edu", grade: "10th Grade", enrolledCourses: ["course-2", "course-3"], gpa: 3.1, status: "active" },
    { id: "student-6", name: "Aisha Patel", email: "aisha.p@school.edu", grade: "9th Grade", enrolledCourses: ["course-1"], gpa: 3.7, status: "active" },
    { id: "student-7", name: "Noah Kim", email: "noah.kim@school.edu", grade: "11th Grade", enrolledCourses: ["course-4"], gpa: 3.5, status: "active" },
    { id: "student-8", name: "Olivia Brown", email: "olivia.b@school.edu", grade: "10th Grade", enrolledCourses: ["course-1", "course-2", "course-3"], gpa: 3.6, status: "active" },
    { id: "student-9", name: "Ethan Davis", email: "ethan.d@school.edu", grade: "9th Grade", enrolledCourses: ["course-1"], gpa: 2.9, status: "active" },
    { id: "student-10", name: "Isabella Martinez", email: "isabella.m@school.edu", grade: "11th Grade", enrolledCourses: ["course-4"], gpa: 4.0, status: "active" },
];

// Mock Assignments
export const mockAssignments: Assignment[] = [
    {
        id: "assign-1",
        title: "Quadratic Equations Quiz",
        description: "Quiz covering solving quadratic equations using factoring, completing the square, and the quadratic formula.",
        courseId: "course-1",
        courseName: "Algebra I",
        type: "quiz",
        dueDate: "2025-12-20",
        totalPoints: 50,
        status: "published",
        submissionsCount: 24,
        gradedCount: 18,
    },
    {
        id: "assign-2",
        title: "WWII Essay",
        description: "Write a 1000-word essay analyzing the causes and effects of World War II on global politics.",
        courseId: "course-2",
        courseName: "World History",
        type: "essay",
        dueDate: "2025-12-21",
        totalPoints: 100,
        status: "published",
        submissionsCount: 20,
        gradedCount: 15,
    },
    {
        id: "assign-3",
        title: "Cell Biology Lab Report",
        description: "Complete lab report on cell observation under microscope. Include diagrams and analysis.",
        courseId: "course-3",
        courseName: "Biology",
        type: "project",
        dueDate: "2025-12-22",
        totalPoints: 75,
        status: "published",
        submissionsCount: 22,
        gradedCount: 10,
    },
    {
        id: "assign-4",
        title: "Poetry Analysis",
        description: "Analyze the themes and literary devices in Robert Frost's 'The Road Not Taken'.",
        courseId: "course-4",
        courseName: "English Literature",
        type: "homework",
        dueDate: "2025-12-23",
        totalPoints: 25,
        status: "published",
        submissionsCount: 18,
        gradedCount: 18,
    },
    {
        id: "assign-5",
        title: "Linear Functions Test",
        description: "Comprehensive test on linear functions, slope, and y-intercept.",
        courseId: "course-1",
        courseName: "Algebra I",
        type: "test",
        dueDate: "2025-12-18",
        totalPoints: 100,
        status: "closed",
        submissionsCount: 28,
        gradedCount: 28,
    },
    {
        id: "assign-6",
        title: "Renaissance Project",
        description: "Create a presentation on a Renaissance artist or inventor of your choice.",
        courseId: "course-2",
        courseName: "World History",
        type: "project",
        dueDate: "2025-12-15",
        totalPoints: 100,
        status: "closed",
        submissionsCount: 25,
        gradedCount: 25,
    },
    {
        id: "assign-7",
        title: "Genetics Homework",
        description: "Complete Punnett square exercises and answer genetics questions.",
        courseId: "course-3",
        courseName: "Biology",
        type: "homework",
        dueDate: "2026-01-05",
        totalPoints: 30,
        status: "draft",
        submissionsCount: 0,
        gradedCount: 0,
    },
];

// Mock Submissions
export const mockSubmissions: Submission[] = [
    { id: "sub-1", assignmentId: "assign-1", studentId: "student-1", studentName: "Alex Chen", submittedAt: "2025-12-19T14:30:00", status: "graded", grade: 45, feedback: "Great work!" },
    { id: "sub-2", assignmentId: "assign-1", studentId: "student-2", studentName: "Emma Wilson", submittedAt: "2025-12-19T10:15:00", status: "graded", grade: 48, feedback: "Excellent understanding!" },
    { id: "sub-3", assignmentId: "assign-1", studentId: "student-3", studentName: "Marcus Johnson", submittedAt: "2025-12-20T09:00:00", status: "submitted" },
    { id: "sub-4", assignmentId: "assign-2", studentId: "student-1", studentName: "Alex Chen", submittedAt: "2025-12-20T18:45:00", status: "graded", grade: 88, feedback: "Well-researched essay." },
    { id: "sub-5", assignmentId: "assign-2", studentId: "student-5", studentName: "Liam O'Brien", submittedAt: "2025-12-21T23:59:00", status: "late" },
    { id: "sub-6", assignmentId: "assign-3", studentId: "student-1", studentName: "Alex Chen", submittedAt: "2025-12-21T16:00:00", status: "submitted" },
    { id: "sub-7", assignmentId: "assign-4", studentId: "student-4", studentName: "Sofia Rodriguez", submittedAt: "2025-12-22T11:30:00", status: "graded", grade: 25, feedback: "Perfect analysis!" },
    { id: "sub-8", assignmentId: "assign-4", studentId: "student-7", studentName: "Noah Kim", submittedAt: "2025-12-22T14:00:00", status: "graded", grade: 22 },
];

// Helper functions
export function getCourseById(id: string): Course | undefined {
    return mockCourses.find((course) => course.id === id);
}

export function getStudentsByCourse(courseId: string): Student[] {
    return mockStudents.filter((student) => student.enrolledCourses.includes(courseId));
}

export function getAssignmentsByCourse(courseId: string): Assignment[] {
    return mockAssignments.filter((assignment) => assignment.courseId === courseId);
}

export function getSubmissionsByAssignment(assignmentId: string): Submission[] {
    return mockSubmissions.filter((submission) => submission.assignmentId === assignmentId);
}

export function getAssignmentById(id: string): Assignment | undefined {
    return mockAssignments.find((assignment) => assignment.id === id);
}

// Subject colors for UI
export const subjectColors: Record<string, string> = {
    Mathematics: "bg-blue-100 text-blue-700",
    "Social Studies": "bg-amber-100 text-amber-700",
    Science: "bg-green-100 text-green-700",
    English: "bg-purple-100 text-purple-700",
};

// Assignment type colors
export const assignmentTypeColors: Record<string, string> = {
    homework: "bg-gray-100 text-gray-700",
    quiz: "bg-purple-100 text-purple-700",
    test: "bg-red-100 text-red-700",
    project: "bg-green-100 text-green-700",
    essay: "bg-blue-100 text-blue-700",
};

// Status colors
export const statusColors: Record<string, string> = {
    active: "bg-green-100 text-green-700",
    upcoming: "bg-blue-100 text-blue-700",
    completed: "bg-gray-100 text-gray-700",
    draft: "bg-yellow-100 text-yellow-700",
    published: "bg-green-100 text-green-700",
    closed: "bg-gray-100 text-gray-700",
};

// Notification types
export interface Notification {
    id: string;
    type: "assignment" | "grade" | "deadline" | "announcement" | "submission";
    title: string;
    message: string;
    courseId?: string;
    courseName?: string;
    timestamp: string;
    read: boolean;
    link?: string;
}

// Mock Notifications for Students
export const mockStudentNotifications: Notification[] = [
    {
        id: "notif-1",
        type: "assignment",
        title: "New Assignment Posted",
        message: "Quadratic Equations Quiz has been posted in Algebra I",
        courseId: "course-1",
        courseName: "Algebra I",
        timestamp: "2025-12-18T10:30:00",
        read: false,
        link: "/student/assignments/assign-1",
    },
    {
        id: "notif-2",
        type: "grade",
        title: "Grade Released",
        message: "Your grade for Linear Functions Test is now available",
        courseId: "course-1",
        courseName: "Algebra I",
        timestamp: "2025-12-18T09:15:00",
        read: false,
        link: "/student/grades",
    },
    {
        id: "notif-3",
        type: "deadline",
        title: "Assignment Due Tomorrow",
        message: "WWII Essay is due tomorrow at 11:59 PM",
        courseId: "course-2",
        courseName: "World History",
        timestamp: "2025-12-17T18:00:00",
        read: true,
        link: "/student/assignments/assign-2",
    },
    {
        id: "notif-4",
        type: "announcement",
        title: "Class Announcement",
        message: "No class next Monday due to teacher conference",
        courseId: "course-3",
        courseName: "Biology",
        timestamp: "2025-12-17T14:30:00",
        read: true,
    },
    {
        id: "notif-5",
        type: "grade",
        title: "Grade Released",
        message: "Your grade for Renaissance Project is now available: A",
        courseId: "course-2",
        courseName: "World History",
        timestamp: "2025-12-16T16:45:00",
        read: true,
        link: "/student/grades",
    },
    {
        id: "notif-6",
        type: "assignment",
        title: "New Assignment Posted",
        message: "Poetry Analysis has been posted in English Literature",
        courseId: "course-4",
        courseName: "English Literature",
        timestamp: "2025-12-15T11:00:00",
        read: true,
        link: "/student/assignments/assign-4",
    },
    {
        id: "notif-7",
        type: "deadline",
        title: "Assignment Due in 3 Days",
        message: "Cell Biology Lab Report is due on Dec 22",
        courseId: "course-3",
        courseName: "Biology",
        timestamp: "2025-12-19T08:00:00",
        read: false,
        link: "/student/assignments/assign-3",
    },
];

// Mock Notifications for Teachers
export const mockTeacherNotifications: Notification[] = [
    {
        id: "tnotif-1",
        type: "submission",
        title: "New Submission",
        message: "Alex Chen submitted Quadratic Equations Quiz",
        courseId: "course-1",
        courseName: "Algebra I",
        timestamp: "2025-12-18T14:30:00",
        read: false,
        link: "/teacher/assignments/assign-1",
    },
    {
        id: "tnotif-2",
        type: "submission",
        title: "New Submission",
        message: "Emma Wilson submitted WWII Essay",
        courseId: "course-2",
        courseName: "World History",
        timestamp: "2025-12-18T13:45:00",
        read: false,
        link: "/teacher/assignments/assign-2",
    },
    {
        id: "tnotif-3",
        type: "deadline",
        title: "Grading Reminder",
        message: "15 submissions pending grading for Linear Functions Test",
        courseId: "course-1",
        courseName: "Algebra I",
        timestamp: "2025-12-18T09:00:00",
        read: true,
        link: "/teacher/assignments/assign-5",
    },
    {
        id: "tnotif-4",
        type: "submission",
        title: "Late Submission",
        message: "Liam O'Brien submitted WWII Essay (1 day late)",
        courseId: "course-2",
        courseName: "World History",
        timestamp: "2025-12-17T23:59:00",
        read: true,
        link: "/teacher/assignments/assign-2",
    },
    {
        id: "tnotif-5",
        type: "announcement",
        title: "Announcement Sent",
        message: "Your announcement was sent to Biology class",
        courseId: "course-3",
        courseName: "Biology",
        timestamp: "2025-12-17T14:30:00",
        read: true,
    },
];

// Student Achievements
export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: string;
    earnedDate?: string;
    unlockedAt?: string;
    points: number;
    category: "academic" | "engagement" | "streak" | "special";
}

export const mockAchievements: Achievement[] = [
    {
        id: "ach-1",
        title: "Perfect Score",
        description: "Scored 100% on an assignment",
        icon: "trophy",
        unlockedAt: "2025-12-10",
        points: 100,
        category: "academic",
    },
    {
        id: "ach-2",
        title: "7-Day Streak",
        description: "Logged in for 7 consecutive days",
        icon: "flame",
        unlockedAt: "2025-12-15",
        points: 75,
        category: "streak",
    },
    {
        id: "ach-3",
        title: "Early Bird",
        description: "Submitted 5 assignments before the due date",
        icon: "zap",
        unlockedAt: "2025-12-08",
        points: 50,
        category: "engagement",
    },
    {
        id: "ach-4",
        title: "Honor Roll",
        description: "Maintained a GPA above 3.5",
        icon: "star",
        unlockedAt: "2025-11-30",
        points: 150,
        category: "academic",
    },
    {
        id: "ach-5",
        title: "Course Champion",
        description: "Completed all assignments in a course",
        icon: "target",
        points: 200,
        category: "academic",
    },
    {
        id: "ach-6",
        title: "Bookworm",
        description: "Accessed course materials 50+ times",
        icon: "book",
        points: 75,
        category: "engagement",
    },
];

// Mock Enrollments (for student profile)
export interface Enrollment {
    id: string;
    studentId: string;
    courseId: string;
    enrolledAt: string;
    progress: number;
}

export const mockEnrollments: Enrollment[] = [
    { id: "enroll-1", studentId: "student-1", courseId: "course-1", enrolledAt: "2025-09-01", progress: 78 },
    { id: "enroll-2", studentId: "student-1", courseId: "course-2", enrolledAt: "2025-09-01", progress: 85 },
    { id: "enroll-3", studentId: "student-1", courseId: "course-3", enrolledAt: "2025-09-01", progress: 62 },
    { id: "enroll-4", studentId: "student-2", courseId: "course-1", enrolledAt: "2025-09-01", progress: 92 },
    { id: "enroll-5", studentId: "student-2", courseId: "course-2", enrolledAt: "2025-09-01", progress: 88 },
];

// Mock Grades (for student profile)
export interface Grade {
    id: string;
    studentId: string;
    assignmentId: string;
    score: number;
    maxScore: number;
    gradedAt: string;
}

export const mockGrades: Grade[] = [
    { id: "grade-1", studentId: "student-1", assignmentId: "assign-1", score: 45, maxScore: 50, gradedAt: "2025-12-18" },
    { id: "grade-2", studentId: "student-1", assignmentId: "assign-2", score: 88, maxScore: 100, gradedAt: "2025-12-17" },
    { id: "grade-3", studentId: "student-1", assignmentId: "assign-3", score: 95, maxScore: 100, gradedAt: "2025-12-16" },
    { id: "grade-4", studentId: "student-1", assignmentId: "assign-5", score: 78, maxScore: 100, gradedAt: "2025-12-15" },
    { id: "grade-5", studentId: "student-2", assignmentId: "assign-1", score: 48, maxScore: 50, gradedAt: "2025-12-18" },
];

// Helper functions for notifications
export function getUnreadNotificationCount(notifications: Notification[]): number {
    return notifications.filter((n) => !n.read).length;
}

export function getStudentById(id: string): Student | undefined {
    return mockStudents.find((student) => student.id === id);
}

export function getEnrollmentProgress(studentId: string, courseId: string): number {
    const enrollment = mockEnrollments.find(
        (e) => e.studentId === studentId && e.courseId === courseId
    );
    return enrollment?.progress ?? 0;
}

// Messages/Chat System
export interface Message {
    id: string;
    senderId: string;
    senderName: string;
    senderRole: "teacher" | "student";
    senderAvatar?: string;
    content: string;
    timestamp: string;
    read: boolean;
}

export interface Conversation {
    id: string;
    participants: {
        id: string;
        name: string;
        role: "teacher" | "student";
        avatar?: string;
    }[];
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
    messages: Message[];
}

export const mockConversations: Conversation[] = [
    {
        id: "conv-1",
        participants: [
            { id: "teacher-1", name: "Mr. Johnson", role: "teacher" },
            { id: "student-1", name: "Alex Chen", role: "student" },
        ],
        lastMessage: "Great work on your last assignment! Keep it up.",
        lastMessageTime: "2025-12-18T10:30:00",
        unreadCount: 1,
        messages: [
            {
                id: "msg-1",
                senderId: "student-1",
                senderName: "Alex Chen",
                senderRole: "student",
                content: "Hi Mr. Johnson, I had a question about the upcoming quiz.",
                timestamp: "2025-12-17T14:00:00",
                read: true,
            },
            {
                id: "msg-2",
                senderId: "teacher-1",
                senderName: "Mr. Johnson",
                senderRole: "teacher",
                content: "Of course, Alex! What would you like to know?",
                timestamp: "2025-12-17T14:15:00",
                read: true,
            },
            {
                id: "msg-3",
                senderId: "student-1",
                senderName: "Alex Chen",
                senderRole: "student",
                content: "Will the quiz cover chapters 5 and 6, or just chapter 5?",
                timestamp: "2025-12-17T14:20:00",
                read: true,
            },
            {
                id: "msg-4",
                senderId: "teacher-1",
                senderName: "Mr. Johnson",
                senderRole: "teacher",
                content: "The quiz will cover both chapters. Make sure to review the key formulas from chapter 6.",
                timestamp: "2025-12-17T14:30:00",
                read: true,
            },
            {
                id: "msg-5",
                senderId: "teacher-1",
                senderName: "Mr. Johnson",
                senderRole: "teacher",
                content: "Great work on your last assignment! Keep it up.",
                timestamp: "2025-12-18T10:30:00",
                read: false,
            },
        ],
    },
    {
        id: "conv-2",
        participants: [
            { id: "teacher-1", name: "Mr. Johnson", role: "teacher" },
            { id: "student-2", name: "Emma Wilson", role: "student" },
        ],
        lastMessage: "Thank you for the extension, I really appreciate it!",
        lastMessageTime: "2025-12-17T16:45:00",
        unreadCount: 0,
        messages: [
            {
                id: "msg-6",
                senderId: "student-2",
                senderName: "Emma Wilson",
                senderRole: "student",
                content: "Mr. Johnson, I'm having trouble with the essay assignment. Can I get an extension?",
                timestamp: "2025-12-17T15:00:00",
                read: true,
            },
            {
                id: "msg-7",
                senderId: "teacher-1",
                senderName: "Mr. Johnson",
                senderRole: "teacher",
                content: "Hi Emma, I understand. You can have until Friday. Please let me know if you need any help with the topic.",
                timestamp: "2025-12-17T16:00:00",
                read: true,
            },
            {
                id: "msg-8",
                senderId: "student-2",
                senderName: "Emma Wilson",
                senderRole: "student",
                content: "Thank you for the extension, I really appreciate it!",
                timestamp: "2025-12-17T16:45:00",
                read: true,
            },
        ],
    },
    {
        id: "conv-3",
        participants: [
            { id: "teacher-2", name: "Ms. Davis", role: "teacher" },
            { id: "student-1", name: "Alex Chen", role: "student" },
        ],
        lastMessage: "Don't forget to submit your project proposal by tomorrow.",
        lastMessageTime: "2025-12-18T09:00:00",
        unreadCount: 1,
        messages: [
            {
                id: "msg-9",
                senderId: "teacher-2",
                senderName: "Ms. Davis",
                senderRole: "teacher",
                content: "Hi Alex, I noticed you haven't submitted your project proposal yet.",
                timestamp: "2025-12-17T11:00:00",
                read: true,
            },
            {
                id: "msg-10",
                senderId: "student-1",
                senderName: "Alex Chen",
                senderRole: "student",
                content: "I'm almost done! I'll have it ready by tomorrow morning.",
                timestamp: "2025-12-17T12:00:00",
                read: true,
            },
            {
                id: "msg-11",
                senderId: "teacher-2",
                senderName: "Ms. Davis",
                senderRole: "teacher",
                content: "Don't forget to submit your project proposal by tomorrow.",
                timestamp: "2025-12-18T09:00:00",
                read: false,
            },
        ],
    },
    {
        id: "conv-4",
        participants: [
            { id: "teacher-1", name: "Mr. Johnson", role: "teacher" },
            { id: "student-3", name: "Marcus Johnson", role: "student" },
        ],
        lastMessage: "Please see me after class about your recent test.",
        lastMessageTime: "2025-12-16T13:00:00",
        unreadCount: 0,
        messages: [
            {
                id: "msg-12",
                senderId: "teacher-1",
                senderName: "Mr. Johnson",
                senderRole: "teacher",
                content: "Please see me after class about your recent test.",
                timestamp: "2025-12-16T13:00:00",
                read: true,
            },
        ],
    },
    {
        id: "conv-5",
        participants: [
            { id: "teacher-3", name: "Mrs. Smith", role: "teacher" },
            { id: "student-1", name: "Alex Chen", role: "student" },
        ],
        lastMessage: "Your lab report was excellent! Very thorough analysis.",
        lastMessageTime: "2025-12-15T14:30:00",
        unreadCount: 0,
        messages: [
            {
                id: "msg-13",
                senderId: "teacher-3",
                senderName: "Mrs. Smith",
                senderRole: "teacher",
                content: "Your lab report was excellent! Very thorough analysis.",
                timestamp: "2025-12-15T14:30:00",
                read: true,
            },
            {
                id: "msg-14",
                senderId: "student-1",
                senderName: "Alex Chen",
                senderRole: "student",
                content: "Thank you Mrs. Smith! I really enjoyed working on that experiment.",
                timestamp: "2025-12-15T15:00:00",
                read: true,
            },
        ],
    },
];

// Helper to get conversations for a specific user
export function getConversationsForUser(userId: string): Conversation[] {
    return mockConversations.filter((conv) =>
        conv.participants.some((p) => p.id === userId)
    );
}

// Helper to get unread message count for a user
export function getUnreadMessageCount(userId: string): number {
    const userConversations = getConversationsForUser(userId);
    return userConversations.reduce((sum, conv) => {
        const unreadInConv = conv.messages.filter(
            (m) => m.senderId !== userId && !m.read
        ).length;
        return sum + unreadInConv;
    }, 0);
}
