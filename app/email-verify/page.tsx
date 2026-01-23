import EmailVerifyPage from "./emailClient";

// This is a Server Component by default
export default function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const token =
    typeof searchParams.token === "string" ? searchParams.token : undefined;

  return <EmailVerifyPage token={token} />;
}
