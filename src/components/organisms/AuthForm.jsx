import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Button } from "@/components/atoms/button";
import { Input } from "@/components/atoms/input";
import FormField from "@/components/molecules/FormField";
import PasswordInput from "@/components/molecules/PasswordInput";

function AuthForm({
  schema,
  fields,
  title,
  description,
  submitLabel,
  submittingLabel,
  onSubmit,
  serverError,
  notice,
  alternateText,
  alternateLinkLabel,
  alternateLinkTo,
}) {
  const defaultValues = Object.fromEntries(
    fields.map((field) => [field.name, ""]),
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </div>

      {notice && (
        <p
          role="status"
          className="rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-foreground"
        >
          {notice}
        </p>
      )}
      {serverError && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {serverError}
        </p>
      )}

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        {fields.map((field) => {
          const error = errors[field.name]?.message;
          const inputProps = {
            ...register(field.name),
            id: field.name,
            placeholder: field.placeholder,
            autoComplete: field.autoComplete,
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? `${field.name}-error` : undefined,
          };

          return (
            <FormField
              key={field.name}
              id={field.name}
              label={field.label}
              error={error}
            >
              {field.type === "password" ? (
                <PasswordInput {...inputProps} />
              ) : (
                <Input
                  type={field.type}
                  className="h-11 rounded-xl bg-background px-3"
                  {...inputProps}
                />
              )}
            </FormField>
          );
        })}

        <Button
          type="submit"
          size="lg"
          className="w-full rounded-xl"
          disabled={isSubmitting}
        >
          {isSubmitting && (
            <LoaderCircle
              aria-hidden="true"
              className="size-4 animate-spin"
            />
          )}
          {isSubmitting ? submittingLabel : submitLabel}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        {alternateText}{" "}
        <Link
          to={alternateLinkTo}
          className="font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {alternateLinkLabel}
        </Link>
      </p>
    </div>
  );
}

export default AuthForm;
