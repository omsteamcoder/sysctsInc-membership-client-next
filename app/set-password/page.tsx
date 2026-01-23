import SetPasswordPage from "./setClient"

export default function SetPasswordPageWrapper({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const token = typeof searchParams.token === "string" ? searchParams.token : undefined;
  const userId = typeof searchParams.userId === "string" ? searchParams.userId : undefined;

  return <SetPasswordPage token={token} userId={userId} />;
}