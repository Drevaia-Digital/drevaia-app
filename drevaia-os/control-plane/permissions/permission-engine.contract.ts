import { PermissionEngine } from "./permission-engine.ts";
import type { PermissionDefinition } from "../types/permission.ts";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

const engine = new PermissionEngine();

const permissions: PermissionDefinition[] = [
  {
    id: "content-read",
    resource: "content",
    action: "read",
  },
  {
    id: "content-write",
    resource: "content",
    action: "write",
  },
  {
    id: "instagram-publish",
    resource: "social",
    action: "publish",
    scope: "instagram",
  },
];

const allowedRead = engine.evaluate({
  actorId: "agent:test",
  resource: "content",
  action: "read",
  permissions,
});

assert(
  allowedRead.allowed === true,
  "Matching permission should be allowed.",
);

assert(
  allowedRead.matchedPermissionId === "content-read",
  "Matched permission ID should be returned.",
);

const deniedDelete = engine.evaluate({
  actorId: "agent:test",
  resource: "content",
  action: "delete",
  permissions,
});

assert(
  deniedDelete.allowed === false,
  "Missing permission should be denied.",
);

assert(
  deniedDelete.matchedPermissionId === undefined,
  "Denied operation must not report a matched permission.",
);

const allowedInstagram = engine.evaluate({
  actorId: "agent:test",
  resource: "social",
  action: "publish",
  scope: "instagram",
  permissions,
});

assert(
  allowedInstagram.allowed === true,
  "Matching scoped permission should be allowed.",
);

assert(
  allowedInstagram.matchedPermissionId === "instagram-publish",
  "Scoped permission ID should be returned.",
);

const deniedFacebook = engine.evaluate({
  actorId: "agent:test",
  resource: "social",
  action: "publish",
  scope: "facebook",
  permissions,
});

assert(
  deniedFacebook.allowed === false,
  "Wrong scope should be denied.",
);

const deniedUnscoped = engine.evaluate({
  actorId: "agent:test",
  resource: "social",
  action: "publish",
  permissions,
});

assert(
  deniedUnscoped.allowed === false,
  "Scoped permission must not grant unscoped access.",
);

console.log(
  "DREVAIA OS Permission Engine v0.1 contract test: PASS",
);
