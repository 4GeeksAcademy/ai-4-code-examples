import { Suspense } from "react";
import UserProfileRoute from "./UserProfileRoute";

type UserPageProps = {
  params: Promise<{ user_name: string }>;
};

export default async function UserPage({ params }: UserPageProps) {
  return (
    <Suspense fallback={<div role="status">Loading user profile…</div>}>
      <UserProfileRoute params={params} />
    </Suspense>
  );
}
