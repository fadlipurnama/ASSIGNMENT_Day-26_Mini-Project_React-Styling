import AuthForm from "@/components/organisms/AuthForm";
import { loginSchema } from "@/lib/auth-schemas";

const fields = [
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
    autoComplete: "email",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    autoComplete: "current-password",
  },
];

function LoginForm({ onSubmit, serverError, notice }) {
  return (
    <AuthForm
      schema={loginSchema}
      fields={fields}
      title="Welcome back"
      description="Sign in to continue learning."
      submitLabel="Sign in"
      submittingLabel="Signing in..."
      onSubmit={onSubmit}
      serverError={serverError}
      notice={notice}
      alternateText="New to eduCode?"
      alternateLinkLabel="Create an account"
      alternateLinkTo="/register"
    />
  );
}

export default LoginForm;
