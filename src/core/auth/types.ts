import { Role } from "@/core/roles";

/**
 * Permitted role identifier variants emitted by the backend token generator.
 */
export type RoleIdentifier = Role | Lowercase<Role> | Uppercase<Role>;

/**
 * Roles that correspond to user type discriminators.
 */
export const APP_USER_ROLES = [
  Role.TEACHER,
  Role.STUDENT,
  Role.OFFICER,
  Role.STAFF,
] as const;

/**
 * Normalised user types available within the application session token.
 */
export type AppUserType = (typeof APP_USER_ROLES)[number];

/**
 * Reference to the polymorphic entity mapped to an `auth.users` record.
 */
export interface SessionEntityReference {
  readonly id: string;
  readonly kind: AppUserType;
}

/**
 * Common claims shared by all user types.
 */
interface CommonSessionClaims extends Record<string, unknown> {
  readonly sub: string;
  readonly username: string;
  readonly email?: string | null;
  readonly roles?: readonly RoleIdentifier[];
  readonly permissions?: readonly string[];
  readonly tenantId?: string | null;
  readonly emailVerified?: boolean;
  readonly metadata?: Record<string, unknown>;
  readonly status?: string | null;
  readonly entity: SessionEntityReference;
}

/**
 * Optional profile data exposed for teachers.
 */
export interface TeacherProfileClaims {
  readonly displayName: string;
  readonly givenName?: string;
  readonly familyName?: string;
  readonly shortName?: string;
  readonly departmentId?: string;
  readonly designationId?: string;
}

/**
 * Optional profile data exposed for students.
 */
export interface StudentProfileClaims {
  readonly displayName: string;
  readonly regNo?: string;
  readonly admissionYear?: number;
  readonly sessionId?: string;
  readonly departmentProgramOfferedId?: string;
  readonly programSectionId?: string;
}

/**
 * Optional profile data exposed for officers.
 */
export interface OfficerProfileClaims {
  readonly displayName: string;
  readonly givenName?: string;
  readonly familyName?: string;
  readonly userStatusId?: string;
}

/**
 * Optional profile data exposed for staff members.
 */
export interface StaffProfileClaims {
  readonly displayName: string;
  readonly givenName?: string;
  readonly familyName?: string;
  readonly userStatusId?: string;
}

/**
 * Discriminated profile union for all supported user types.
 */
export type SessionProfileClaims =
  | TeacherProfileClaims
  | StudentProfileClaims
  | OfficerProfileClaims
  | StaffProfileClaims;

/**
 * Session claims emitted when the authenticated user is a teacher.
 */
export interface TeacherSessionClaims extends CommonSessionClaims {
  readonly userType: "teacher";
  readonly profile?: TeacherProfileClaims;
}

/**
 * Session claims emitted when the authenticated user is a student.
 */
export interface StudentSessionClaims extends CommonSessionClaims {
  readonly userType: "student";
  readonly profile?: StudentProfileClaims;
}

/**
 * Session claims emitted when the authenticated user is an officer.
 */
export interface OfficerSessionClaims extends CommonSessionClaims {
  readonly userType: "officer";
  readonly profile?: OfficerProfileClaims;
}

/**
 * Session claims emitted when the authenticated user is a staff member.
 */
export interface StaffSessionClaims extends CommonSessionClaims {
  readonly userType: "staff";
  readonly profile?: StaffProfileClaims;
}

/**
 * Shape of custom session claims embedded within the Supertokens access token.
 */
export type AppSessionClaims =
  | TeacherSessionClaims
  | StudentSessionClaims
  | OfficerSessionClaims
  | StaffSessionClaims;
