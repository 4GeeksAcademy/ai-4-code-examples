import UserProfile from "@/components/UserPages/UserProfile";

type UserProfileRouteProps = {
  params: Promise<{ user_name: string }>;
};

export default async function UserProfileRoute({
  params,
}: UserProfileRouteProps) {
  const { user_name: userName } = await params;
  return <UserProfile userName={userName} />;
}
