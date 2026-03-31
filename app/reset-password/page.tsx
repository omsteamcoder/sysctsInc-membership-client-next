import ResetPasswordPage from "./resetClient";

export default async function ResetPasswordWrapper({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  const token =
    typeof params.token === "string" ? params.token : undefined;

  return <ResetPasswordPage token={token} />;
}