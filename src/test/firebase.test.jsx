import { describe, expect, it } from "vitest";
import { firebaseErrorMessage } from "../lib/firebase";

describe("Firebase error messages", () => {
  it("explains disabled email/password authentication", () => {
    expect(firebaseErrorMessage({ code: "auth/operation-not-allowed" })).toContain(
      "Enable it in Firebase Authentication settings",
    );
  });

  it("explains rules-denied requests without hiding the failure", () => {
    expect(firebaseErrorMessage({ code: "permission-denied" })).toContain(
      "Check that the latest Firestore and Storage rules are deployed.",
    );
  });
});
