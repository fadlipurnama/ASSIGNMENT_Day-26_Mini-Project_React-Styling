import { AlertCircle, ArrowLeft, RefreshCw, SearchX } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/atoms/button";

function CollectionStatusView({
  items = [],
  isLoading = false,
  isFetching = false,
  isError = false,
  error,
  onRetry,
  backTo,
  backText = "Back to courses",
  loadingText = "Loading data...",
  fetchingText = "Updating data...",
  errorTitle = "We couldn’t load the data",
  errorText = "Please check your connection and try again.",
  emptyTitle = "No items found",
  emptyText = "No courses match your current filters.",
  renderSkeleton,
  renderItems,
}) {
  const errorMessage =
    typeof error === "string" ? error : (error?.message ?? errorText);

  if (isLoading) {
    return (
      <>
        <p role="status" className="sr-only">
          {loadingText}
        </p>
        {renderSkeleton ? renderSkeleton() : null}
      </>
    );
  }

  if (isError) {
    return (
      <section
        role="alert"
        className="container flex flex-col items-center justify-center py-12 text-center min-h-[60vh]"
      >
        <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <AlertCircle aria-hidden="true" className="size-7" />
        </div>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
          {errorTitle}
        </h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          {errorMessage}
        </p>
        {(onRetry || backTo) && (
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {onRetry && (
              <Button type="button" onClick={onRetry}>
                <RefreshCw aria-hidden="true" />
                Try again
              </Button>
            )}
            {backTo && (
              <Button
                type="button"
                variant="outline"
                nativeButton={false}
                render={<Link to={backTo} />}
              >
                <ArrowLeft aria-hidden="true" />
                {backText}
              </Button>
            )}
          </div>
        )}
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="container min-h-[60vh] flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <SearchX aria-hidden="true" className="size-7" />
        </div>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
          {emptyTitle}
        </h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          {emptyText}
        </p>
        {backTo && (
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              type="button"
              variant="outline"
              nativeButton={false}
              render={<Link to={backTo} />}
            >
              <ArrowLeft aria-hidden="true" />
              {backText}
            </Button>
          </div>
        )}
      </section>
    );
  }

  return (
    <>
      {isFetching && (
        <p role="status" className="sr-only">
          {fetchingText}
        </p>
      )}
      {renderItems ? renderItems(items) : null}
    </>
  );
}

export default CollectionStatusView;
