import type { DefaultSession } from "next-auth";
import type { UserRole } from "@/lib/tms-enums";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: UserRole;
      organizationId: string;
    };
  }

  interface User {
    role: UserRole;
    organizationId: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: UserRole;
    organizationId?: string;
  }
}
