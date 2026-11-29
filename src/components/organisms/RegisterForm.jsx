import AuthForm from "@/components/organisms/AuthForm";
import { registerSchema } from "@/lib/auth-schemas";

const fields = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    placeholder: "Your name",
    autoComplete: "name",
  },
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
    placeholder: "At least 8 characters",
    autoComplete: "new-password",
  },
  {
    name: "confirmPassword",
    label: "Confirm password",
    type: "password",
    placeholder: "Enter your password again",
    autoComplete: "new-password",
  },
];

function RegisterForm({ onSubmit, serverError }) {
  async function handleRegister(values) {
    await onSubmit({
      name: values.name,
      email: values.email,
      password: values.password,
    });
  }

  return (
    <AuthForm
      schema={registerSchema}
      fields={fields}
      title="Create your account"
      description="A few details and you’ll be ready to start learning."
      submitLabel="Create account"
      submittingLabel="Creating account..."
      onSubmit={handleRegister}
      serverError={serverError}
      alternateText="Already have an account?"
      alternateLinkLabel="Sign in"
      alternateLinkTo="/login"
    />
  );
}

export default RegisterForm;
