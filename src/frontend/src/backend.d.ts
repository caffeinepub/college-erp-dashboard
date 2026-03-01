import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Course {
    id: Principal;
    title: string;
    facultyId: Principal;
    credits: bigint;
    semester: bigint;
    code: string;
    maxStudents?: bigint;
    department: string;
    enrolledCount: bigint;
}
export interface Faculty {
    id: Principal;
    status: boolean;
    joinDate: bigint;
    userId: Principal;
    designation: string;
    phone: string;
    department: string;
    teachingSubjects: Array<string>;
}
export interface Profile {
    id: Principal;
    status: boolean;
    userId: Principal;
    year: bigint;
    rollNumber: bigint;
    address: string;
    enrollmentDate: bigint;
    phone: string;
    department: string;
}
export interface User {
    id: Principal;
    password: string;
    name: string;
    role: Role;
    email: string;
}
export enum Role {
    Faculty = "Faculty",
    Student = "Student",
    Admin = "Admin"
}
export enum Status {
    Present = "Present",
    Late = "Late",
    Absent = "Absent"
}
export interface backendInterface {
    createCourse(id: Principal, title: string, code: string, department: string, credits: bigint, facultyId: Principal, semester: bigint, maxStudents: bigint | null): Promise<void>;
    createFacultyProfile(id: Principal, userId: Principal, teachingSubjects: Array<string>, department: string, designation: string, phone: string, joinDate: bigint): Promise<void>;
    createStudentProfile(userId: Principal, rollNumber: bigint, department: string, year: bigint, phone: string, address: string, enrollmentDate: bigint): Promise<void>;
    getCoursesForUser(): Promise<Array<Course>>;
    getFacultyByDepartment(department: string): Promise<Array<Faculty>>;
    getStudentProfilesByYear(year: bigint): Promise<Array<Profile>>;
    markAttendance(studentId: Principal, courseId: Principal, status: Status): Promise<void>;
    register(id: Principal, name: string, email: string, password: string, role: Role): Promise<void>;
    signIn(email: string, password: string): Promise<User>;
}
