import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-container-padding py-10">
      <SignUp />
    </main>
  );
}
