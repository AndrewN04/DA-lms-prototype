import { describe, it, expect } from "vitest";
import {
    mockCourses,
    mockStudents,
    mockAssignments,
    mockSubmissions,
    getCourseById,
    getStudentsByCourse,
    getAssignmentsByCourse,
    getSubmissionsByAssignment,
    getAssignmentById,
    subjectColors,
    assignmentTypeColors,
    statusColors,
    type Course,
    type Student,
    type Assignment,
    type Submission,
} from "./mock-data";

describe("Mock Data Integrity", () => {
    describe("mockCourses", () => {
        it("should have valid course structure", () => {
            expect(mockCourses.length).toBeGreaterThan(0);
            mockCourses.forEach((course) => {
                expect(course).toHaveProperty("id");
                expect(course).toHaveProperty("title");
                expect(course).toHaveProperty("description");
                expect(course).toHaveProperty("subject");
                expect(course).toHaveProperty("status");
                expect(["active", "upcoming", "completed"]).toContain(course.status);
            });
        });

        it("should have unique course IDs", () => {
            const ids = mockCourses.map((c) => c.id);
            const uniqueIds = new Set(ids);
            expect(uniqueIds.size).toBe(ids.length);
        });

        it("should have valid enrollment numbers", () => {
            mockCourses.forEach((course) => {
                expect(course.enrolledStudents).toBeGreaterThanOrEqual(0);
                expect(course.maxStudents).toBeGreaterThan(0);
                expect(course.enrolledStudents).toBeLessThanOrEqual(course.maxStudents);
            });
        });

        it("should have valid dates", () => {
            mockCourses.forEach((course) => {
                const startDate = new Date(course.startDate);
                const endDate = new Date(course.endDate);
                expect(startDate.getTime()).toBeLessThan(endDate.getTime());
            });
        });
    });

    describe("mockStudents", () => {
        it("should have valid student structure", () => {
            expect(mockStudents.length).toBeGreaterThan(0);
            mockStudents.forEach((student) => {
                expect(student).toHaveProperty("id");
                expect(student).toHaveProperty("name");
                expect(student).toHaveProperty("email");
                expect(student).toHaveProperty("grade");
                expect(student).toHaveProperty("gpa");
                expect(student).toHaveProperty("status");
                expect(["active", "inactive"]).toContain(student.status);
            });
        });

        it("should have unique student IDs", () => {
            const ids = mockStudents.map((s) => s.id);
            const uniqueIds = new Set(ids);
            expect(uniqueIds.size).toBe(ids.length);
        });

        it("should have valid GPA values", () => {
            mockStudents.forEach((student) => {
                expect(student.gpa).toBeGreaterThanOrEqual(0);
                expect(student.gpa).toBeLessThanOrEqual(4.0);
            });
        });

        it("should have valid email format", () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            mockStudents.forEach((student) => {
                expect(emailRegex.test(student.email)).toBe(true);
            });
        });

        it("should reference existing courses", () => {
            const courseIds = new Set(mockCourses.map((c) => c.id));
            mockStudents.forEach((student) => {
                student.enrolledCourses.forEach((courseId) => {
                    expect(courseIds.has(courseId)).toBe(true);
                });
            });
        });
    });

    describe("mockAssignments", () => {
        it("should have valid assignment structure", () => {
            expect(mockAssignments.length).toBeGreaterThan(0);
            mockAssignments.forEach((assignment) => {
                expect(assignment).toHaveProperty("id");
                expect(assignment).toHaveProperty("title");
                expect(assignment).toHaveProperty("courseId");
                expect(assignment).toHaveProperty("type");
                expect(assignment).toHaveProperty("totalPoints");
                expect(assignment).toHaveProperty("status");
                expect(["draft", "published", "closed"]).toContain(assignment.status);
                expect(["homework", "quiz", "test", "project", "essay"]).toContain(
                    assignment.type
                );
            });
        });

        it("should have unique assignment IDs", () => {
            const ids = mockAssignments.map((a) => a.id);
            const uniqueIds = new Set(ids);
            expect(uniqueIds.size).toBe(ids.length);
        });

        it("should reference existing courses", () => {
            const courseIds = new Set(mockCourses.map((c) => c.id));
            mockAssignments.forEach((assignment) => {
                expect(courseIds.has(assignment.courseId)).toBe(true);
            });
        });

        it("should have valid submission counts", () => {
            mockAssignments.forEach((assignment) => {
                expect(assignment.submissionsCount).toBeGreaterThanOrEqual(0);
                expect(assignment.gradedCount).toBeGreaterThanOrEqual(0);
                expect(assignment.gradedCount).toBeLessThanOrEqual(
                    assignment.submissionsCount
                );
            });
        });

        it("should have positive total points", () => {
            mockAssignments.forEach((assignment) => {
                expect(assignment.totalPoints).toBeGreaterThan(0);
            });
        });
    });

    describe("mockSubmissions", () => {
        it("should have valid submission structure", () => {
            expect(mockSubmissions.length).toBeGreaterThan(0);
            mockSubmissions.forEach((submission) => {
                expect(submission).toHaveProperty("id");
                expect(submission).toHaveProperty("assignmentId");
                expect(submission).toHaveProperty("studentId");
                expect(submission).toHaveProperty("submittedAt");
                expect(submission).toHaveProperty("status");
                expect(["submitted", "late", "graded", "missing"]).toContain(
                    submission.status
                );
            });
        });

        it("should have unique submission IDs", () => {
            const ids = mockSubmissions.map((s) => s.id);
            const uniqueIds = new Set(ids);
            expect(uniqueIds.size).toBe(ids.length);
        });

        it("should reference existing assignments", () => {
            const assignmentIds = new Set(mockAssignments.map((a) => a.id));
            mockSubmissions.forEach((submission) => {
                expect(assignmentIds.has(submission.assignmentId)).toBe(true);
            });
        });

        it("should reference existing students", () => {
            const studentIds = new Set(mockStudents.map((s) => s.id));
            mockSubmissions.forEach((submission) => {
                expect(studentIds.has(submission.studentId)).toBe(true);
            });
        });

        it("graded submissions should have grades", () => {
            mockSubmissions
                .filter((s) => s.status === "graded")
                .forEach((submission) => {
                    expect(submission.grade).toBeDefined();
                    expect(typeof submission.grade).toBe("number");
                });
        });
    });
});

describe("Helper Functions", () => {
    describe("getCourseById", () => {
        it("should return course when ID exists", () => {
            const course = getCourseById("course-1");
            expect(course).toBeDefined();
            expect(course?.id).toBe("course-1");
            expect(course?.title).toBe("Algebra I");
        });

        it("should return undefined for non-existent ID", () => {
            const course = getCourseById("non-existent-id");
            expect(course).toBeUndefined();
        });

        it("should return undefined for empty string", () => {
            const course = getCourseById("");
            expect(course).toBeUndefined();
        });
    });

    describe("getStudentsByCourse", () => {
        it("should return students enrolled in a course", () => {
            const students = getStudentsByCourse("course-1");
            expect(students.length).toBeGreaterThan(0);
            students.forEach((student) => {
                expect(student.enrolledCourses).toContain("course-1");
            });
        });

        it("should return empty array for course with no students", () => {
            const students = getStudentsByCourse("non-existent-course");
            expect(students).toEqual([]);
        });

        it("should return empty array for empty string", () => {
            const students = getStudentsByCourse("");
            expect(students).toEqual([]);
        });

        it("should return correct count for specific course", () => {
            const students = getStudentsByCourse("course-1");
            const expected = mockStudents.filter((s) =>
                s.enrolledCourses.includes("course-1")
            );
            expect(students.length).toBe(expected.length);
        });
    });

    describe("getAssignmentsByCourse", () => {
        it("should return assignments for a course", () => {
            const assignments = getAssignmentsByCourse("course-1");
            expect(assignments.length).toBeGreaterThan(0);
            assignments.forEach((assignment) => {
                expect(assignment.courseId).toBe("course-1");
            });
        });

        it("should return empty array for course with no assignments", () => {
            const assignments = getAssignmentsByCourse("non-existent-course");
            expect(assignments).toEqual([]);
        });

        it("should return correct count for specific course", () => {
            const assignments = getAssignmentsByCourse("course-2");
            const expected = mockAssignments.filter((a) => a.courseId === "course-2");
            expect(assignments.length).toBe(expected.length);
        });
    });

    describe("getSubmissionsByAssignment", () => {
        it("should return submissions for an assignment", () => {
            const submissions = getSubmissionsByAssignment("assign-1");
            expect(submissions.length).toBeGreaterThan(0);
            submissions.forEach((submission) => {
                expect(submission.assignmentId).toBe("assign-1");
            });
        });

        it("should return empty array for assignment with no submissions", () => {
            const submissions = getSubmissionsByAssignment("non-existent-assignment");
            expect(submissions).toEqual([]);
        });

        it("should return correct count for specific assignment", () => {
            const submissions = getSubmissionsByAssignment("assign-2");
            const expected = mockSubmissions.filter(
                (s) => s.assignmentId === "assign-2"
            );
            expect(submissions.length).toBe(expected.length);
        });
    });

    describe("getAssignmentById", () => {
        it("should return assignment when ID exists", () => {
            const assignment = getAssignmentById("assign-1");
            expect(assignment).toBeDefined();
            expect(assignment?.id).toBe("assign-1");
            expect(assignment?.title).toBe("Quadratic Equations Quiz");
        });

        it("should return undefined for non-existent ID", () => {
            const assignment = getAssignmentById("non-existent-id");
            expect(assignment).toBeUndefined();
        });

        it("should return undefined for empty string", () => {
            const assignment = getAssignmentById("");
            expect(assignment).toBeUndefined();
        });
    });
});

describe("Color Constants", () => {
    describe("subjectColors", () => {
        it("should have colors for all subjects in courses", () => {
            const subjects = new Set(mockCourses.map((c) => c.subject));
            subjects.forEach((subject) => {
                expect(subjectColors[subject]).toBeDefined();
                expect(typeof subjectColors[subject]).toBe("string");
            });
        });

        it("should have valid Tailwind class format", () => {
            Object.values(subjectColors).forEach((colorClass) => {
                expect(colorClass).toMatch(/^bg-\w+-\d+ text-\w+-\d+$/);
            });
        });
    });

    describe("assignmentTypeColors", () => {
        it("should have colors for all assignment types", () => {
            const types = new Set(mockAssignments.map((a) => a.type));
            types.forEach((type) => {
                expect(assignmentTypeColors[type]).toBeDefined();
                expect(typeof assignmentTypeColors[type]).toBe("string");
            });
        });

        it("should have valid Tailwind class format", () => {
            Object.values(assignmentTypeColors).forEach((colorClass) => {
                expect(colorClass).toMatch(/^bg-\w+-\d+ text-\w+-\d+$/);
            });
        });
    });

    describe("statusColors", () => {
        it("should have colors for all course statuses", () => {
            const statuses = new Set(mockCourses.map((c) => c.status));
            statuses.forEach((status) => {
                expect(statusColors[status]).toBeDefined();
                expect(typeof statusColors[status]).toBe("string");
            });
        });

        it("should have colors for all assignment statuses", () => {
            const statuses = new Set(mockAssignments.map((a) => a.status));
            statuses.forEach((status) => {
                expect(statusColors[status]).toBeDefined();
                expect(typeof statusColors[status]).toBe("string");
            });
        });

        it("should have valid Tailwind class format", () => {
            Object.values(statusColors).forEach((colorClass) => {
                expect(colorClass).toMatch(/^bg-\w+-\d+ text-\w+-\d+$/);
            });
        });
    });
});

describe("Type Interfaces", () => {
    it("Course type should be properly structured", () => {
        const testCourse: Course = {
            id: "test-1",
            title: "Test Course",
            description: "Test description",
            subject: "Mathematics",
            grade: "9th Grade",
            enrolledStudents: 10,
            maxStudents: 30,
            startDate: "2025-01-01",
            endDate: "2025-05-30",
            schedule: "Mon, Wed",
            status: "active",
            teacherId: "teacher-1",
        };
        expect(testCourse.id).toBe("test-1");
        expect(testCourse.status).toBe("active");
    });

    it("Student type should be properly structured", () => {
        const testStudent: Student = {
            id: "test-student-1",
            name: "Test Student",
            email: "test@school.edu",
            grade: "10th Grade",
            enrolledCourses: ["course-1"],
            gpa: 3.5,
            status: "active",
        };
        expect(testStudent.id).toBe("test-student-1");
        expect(testStudent.enrolledCourses).toContain("course-1");
    });

    it("Assignment type should be properly structured", () => {
        const testAssignment: Assignment = {
            id: "test-assign-1",
            title: "Test Assignment",
            description: "Test description",
            courseId: "course-1",
            courseName: "Algebra I",
            type: "quiz",
            dueDate: "2025-12-20",
            totalPoints: 100,
            status: "published",
            submissionsCount: 0,
            gradedCount: 0,
        };
        expect(testAssignment.id).toBe("test-assign-1");
        expect(testAssignment.type).toBe("quiz");
    });

    it("Submission type should be properly structured", () => {
        const testSubmission: Submission = {
            id: "test-sub-1",
            assignmentId: "assign-1",
            studentId: "student-1",
            studentName: "Test Student",
            submittedAt: "2025-12-20T10:00:00",
            status: "submitted",
        };
        expect(testSubmission.id).toBe("test-sub-1");
        expect(testSubmission.status).toBe("submitted");
    });
});
