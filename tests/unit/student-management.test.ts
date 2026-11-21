import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createStudentSchema,
  updateStudentSchema,
  studentSubjectSchema,
  resetPasswordSchema,
  setActiveSchema,
  deleteStudentSchema,
  registerNumberSchema,
  passwordSchema,
} from "../../src/features/students/schemas";

describe("Student Management Validation Schemas", () => {
  const validUUID = "123e4567-e89b-42d3-a456-426614174000";
  const validUUID2 = "987fcdeb-51a2-43f7-9876-543210987654";

  describe("Register Number & Password Schemas", () => {
    it("should accept valid alphanumeric and hyphen register numbers", () => {
      const validRegs = ["212224040265", "REG_123", "STU-456-ABC"];
      for (const reg of validRegs) {
        const result = registerNumberSchema.safeParse(reg);
        assert.equal(result.success, true);
      }
    });

    it("should reject register numbers that are too short or contain special characters", () => {
      const invalidRegs = ["ab", "reg#123", "reg 123", ""];
      for (const reg of invalidRegs) {
        const result = registerNumberSchema.safeParse(reg);
        assert.equal(result.success, false);
      }
    });

    it("should enforce password bounds between 8 and 72 characters", () => {
      assert.equal(passwordSchema.safeParse("1234567").success, false); // 7 chars
      assert.equal(passwordSchema.safeParse("12345678").success, true); // 8 chars
      assert.equal(passwordSchema.safeParse("a".repeat(72)).success, true); // 72 chars
      assert.equal(passwordSchema.safeParse("a".repeat(73)).success, false); // 73 chars
    });
  });

  describe("createStudentSchema", () => {
    it("should validate a complete student creation payload", () => {
      const payload = {
        name: "Kishore Kumar",
        email: "Kishore@Example.com",
        registerNumber: "212224040265",
        classId: validUUID,
        password: "SecurePassword123!",
        subjectIds: [validUUID, validUUID2],
      };

      const result = createStudentSchema.safeParse(payload);
      assert.equal(result.success, true);
      if (result.success) {
        // Verifies email lowercasing
        assert.equal(result.data.email, "kishore@example.com");
        assert.equal(result.data.subjectIds.length, 2);
      }
    });

    it("should default subjectIds to an empty array when omitted", () => {
      const payload = {
        name: "Student Name",
        email: "student@example.com",
        registerNumber: "REG12345",
        classId: validUUID,
        password: "password123",
      };

      const result = createStudentSchema.safeParse(payload);
      assert.equal(result.success, true);
      if (result.success) {
        assert.deepEqual(result.data.subjectIds, []);
      }
    });

    it("should reject invalid email, non-UUID classId, or empty name", () => {
      assert.equal(
        createStudentSchema.safeParse({
          name: "",
          email: "not-an-email",
          registerNumber: "REG123",
          classId: "not-a-uuid",
          password: "password123",
        }).success,
        false
      );
    });
  });

  describe("updateStudentSchema", () => {
    it("should validate updating student name and register number", () => {
      const result = updateStudentSchema.safeParse({
        studentId: validUUID,
        name: "Updated Name",
        registerNumber: "REG_UPDATED_01",
      });
      assert.equal(result.success, true);
    });

    it("should reject update if studentId is not a valid UUID", () => {
      const result = updateStudentSchema.safeParse({
        studentId: "invalid-id",
        name: "Updated Name",
        registerNumber: "REG_01",
      });
      assert.equal(result.success, false);
    });
  });

  describe("studentSubjectSchema & setActiveSchema", () => {
    it("should validate subject access assignment payload", () => {
      const result = studentSubjectSchema.safeParse({
        studentId: validUUID,
        subjectId: validUUID2,
      });
      assert.equal(result.success, true);
    });

    it("should validate active status toggle", () => {
      const result = setActiveSchema.safeParse({
        studentId: validUUID,
        active: false,
      });
      assert.equal(result.success, true);
      if (result.success) {
        assert.equal(result.data.active, false);
      }
    });
  });

  describe("deleteStudentSchema", () => {
    it("should validate student deletion with confirmation register number", () => {
      const result = deleteStudentSchema.safeParse({
        studentId: validUUID,
        confirmRegisterNumber: "212224040265",
      });
      assert.equal(result.success, true);
    });

    it("should reject deletion if confirmation register number is empty", () => {
      const result = deleteStudentSchema.safeParse({
        studentId: validUUID,
        confirmRegisterNumber: "   ",
      });
      assert.equal(result.success, false);
    });
  });

  describe("Subject Access Control Verification", () => {
    it("should export requireSubjectAccess from authorization session module", async () => {
      const { requireSubjectAccess } = await import(
        "../../src/server/authorization/session.js"
      );
      assert.equal(typeof requireSubjectAccess, "function");
    });
  });
});
