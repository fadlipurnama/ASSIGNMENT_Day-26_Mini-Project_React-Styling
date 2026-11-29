import { Menu } from "@base-ui/react/menu";
import { ChevronDown, LoaderCircle, LogOut } from "lucide-react";

function UserProfile({
  user,
  onLogout,
  isLoggingOut = false,
  logoutError = "",
}) {
  if (!user) return null;

  const name = user.profile?.full_name?.trim();
  const email = user.email ?? "";
  const displayName = name || email;
  const initials = name
    ? name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join("")
        .toUpperCase()
    : email.charAt(0).toUpperCase();

  return (
    <div className="relative">
      <Menu.Root>
        <Menu.Trigger
          disabled={isLoggingOut}
          aria-label={
            isLoggingOut
              ? "Signing out"
              : `Open profile menu for ${displayName}`
          }
          className="inline-flex max-w-56 items-center gap-2 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {user.profile?.avatar_url ? (
              <img
                src={user.profile.avatar_url}
                alt=""
                aria-hidden="true"
                className="size-full object-cover"
              />
            ) : (
              initials || "U"
            )}
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="max-w-36 truncate text-sm font-semibold text-foreground">
              {displayName}
            </span>
            {name && (
              <span className="max-w-36 truncate text-xs text-muted-foreground">
                {email}
              </span>
            )}
          </span>
          {isLoggingOut ? (
            <LoaderCircle
              aria-hidden="true"
              className="size-4 shrink-0 animate-spin text-muted-foreground"
            />
          ) : (
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground"
            />
          )}
        </Menu.Trigger>

        <Menu.Portal>
          <Menu.Positioner align="end" sideOffset={8} className="z-60">
            <Menu.Popup className="min-w-64 rounded-xl border bg-popover p-2 text-popover-foreground shadow-lg outline-none">
              <div className="border-b border-border px-3 py-2">
                <p className="truncate text-sm font-semibold">{displayName}</p>
                <p className="truncate text-xs text-muted-foreground">{email}</p>
              </div>
              <Menu.Item
                disabled={isLoggingOut}
                onClick={onLogout}
                aria-busy={isLoggingOut}
                className="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:bg-destructive/10 data-highlighted:bg-destructive/10 data-disabled:cursor-not-allowed data-disabled:pointer-events-none data-disabled:opacity-60"
              >
                {isLoggingOut ? (
                  <LoaderCircle
                    aria-hidden="true"
                    className="size-4 animate-spin"
                  />
                ) : (
                  <LogOut aria-hidden="true" className="size-4" />
                )}
                {isLoggingOut ? "Logging out..." : "Logout"}
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>

      {logoutError && (
        <p
          role="alert"
          className="absolute top-full right-0 z-70 mt-2 w-64 rounded-lg border border-destructive/30 bg-card px-3 py-2 text-xs text-destructive shadow-md"
        >
          {logoutError}
        </p>
      )}
    </div>
  );
}

export default UserProfile;
