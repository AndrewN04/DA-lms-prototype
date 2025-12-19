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

export interface GradeEntry {
    studentId: string;
    studentName: string;
    courseId: string;
    assignments: {
        assignmentId: string;
        assignmentTitle: string;
        score: number | null;
        totalPoints: number;
        status: "graded" | "submitted" | "missing";
    }[];
    overallGrade: string;
    percentage: number;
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
