"use client";

import { useSession } from "@/modules/auth/queries/use-session";
import type { FC } from "react";
import DeleteAccount from "../rows/delete-account";
import PasswordUpdate from "../rows/password-update";
import UnifiedProfileForm from "../fullProfile/form";
import SectionHeading from "@/modules/landing/components/section-heading";

interface ProfileTemplateProps {}

const ProfileTemplate: FC<ProfileTemplateProps> = () => {
  const { customer } = useSession();

  return (
    <div className="space-y-6 my-6">
      <h2 className="text-xl font-semibold">Profile details</h2>
      <UnifiedProfileForm />

      {["local", "wordpress"].includes(customer?.provider || "") && (
        <PasswordUpdate />
      )}

      {/* Delete account section */}
      <DeleteAccount />
    </div>
  );
};

export default ProfileTemplate;
