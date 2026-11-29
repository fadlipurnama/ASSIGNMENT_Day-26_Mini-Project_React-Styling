import { ArrowLeft } from "lucide-react";
import { Link, Navigate, Outlet } from "react-router-dom";
import { useCurrentProfile } from "@/hooks/useCurrentProfile";

function Brand({ inverse = false, className = "" }) {
  return (
    <Link
      to="/"
      aria-label="eduCode home"
      className={`inline-flex w-fit items-center ${className}`}
    >
      {inverse ? (
        <img
          src="/assets/images/logo-darkmode.png"
          alt="eduCode"
          className="w-36 object-contain"
        />
      ) : (
        <>
          <img
            src="/assets/images/logo-lightmode.png"
            alt="eduCode"
            className="w-36 object-contain dark:hidden"
          />
          <img
            src="/assets/images/logo-darkmode.png"
            alt="eduCode"
            className="hidden w-36 object-contain dark:block"
          />
        </>
      )}
    </Link>
  );
}

function AuthLayout() {
  const { isPending, isSuccess } = useCurrentProfile();

  if (isPending) {
    return (
      <main className="min-h-screen justify-center items-center">
        <p role="status" className="text-sm text-muted-foreground">
          Checking your session...
        </p>
      </main>
    );
  }

  if (isSuccess) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="grid bg-background min-h-screen lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <aside className="relative hidden min-h-full overflow-hidden bg-linear-to-br from-primary via-primary/85 to-primary/50 text-primary-foreground lg:flex">
        <div className="relative z-10 flex w-full flex-col justify-between p-10 xl:p-14">
          <Brand inverse className="rounded-md bg-primary-foreground/10 p-2" />
          <div className="max-w-lg">
            <p className="mb-4 text-sm font-medium tracking-wide text-primary-foreground/75">
              Learn at your own pace
            </p>
            <h1 className="text-4xl leading-tight font-bold tracking-tight xl:text-5xl">
              Make your next skill your next opportunity.
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-primary-foreground/80">
              Find practical courses and keep building toward the work you
              want to do.
            </p>
          </div>
          <p className="text-sm text-primary-foreground/65">
            Learn. Build. Grow.
          </p>
        </div>
      </aside>

      <section className="flex mi flex-col px-5 py-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between gap-4">
          <Brand className="lg:hidden" />
          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to home
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </section>
    </main>
  );
}

export default AuthLayout;
