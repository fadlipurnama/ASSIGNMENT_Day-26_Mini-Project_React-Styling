import { Button } from "@/components/atoms/button";
import { cn } from "cn";
import { X } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import UserProfile from "./UserProfile";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { getAuthErrorMessage, logoutWithEmail } from "@/services/auth-service";
import { CURRENT_PROFILE_QUERY_KEY, useCurrentProfile } from "@/hooks/useCurrentProfile";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  // { label: "About", href: "/about" },
  // { label: "Contact", href: "/contact" },
];

function NavMenu({
  isOpen,
  setIsOpen,
}) {
  const { data: user, isLoading, isSuccess } = useCurrentProfile();

  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [logoutError, setLogoutError] = useState("");
  const { mutateAsync: signOut, isPending: isLoggingOut } = useMutation({
    mutationFn: logoutWithEmail,
  });

  async function handleLogout() {
    setLogoutError("");

    try {
      await signOut();
      return true;
    } catch (error) {
      setLogoutError(
        getAuthErrorMessage(error, "Unable to sign out. Please try again."),
      );
      return false;
    } finally {
      await queryClient.invalidateQueries({
        queryKey: CURRENT_PROFILE_QUERY_KEY,
      });
    }
  }

  return (
    <div
      className={cn(
        "bg-background absolute top-0 left-0 w-full h-screen flex-col p-4 gap-2 shadow-lg z-50",
        isOpen ? "flex" : "hidden",
        "md:static md:h-auto md:w-auto md:flex md:flex-row md:shadow-none md:p-0 md:gap-6",
      )}
    >
      <div className="flex md:hidden w-full justify-end">
        <Button onClick={() => setIsOpen(false)} variant="ghost" size="icon-lg">
          <X className="size-6" />
        </Button>
      </div>
      <nav className="flex items-center w-full mb-4 md:m-0">
        <ul className="flex flex-col gap-2.5 md:flex-row md:gap-5">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label + href} className="inline-flex items-center gap-4">
              <NavLink
                to={href}
                end={href === "/"}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "font-medium text-foreground cursor-pointer py-2 px-3 hover:text-primary rounded-sm",
                    isActive &&
                      "text-primary md:border-b-2 md:border-b-primary",
                  )
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {!isSuccess && (
        <Button
          variant="default"
          size="lg"
          type="button"
          className="w-full md:w-min"
          onClick={() => {
            setIsOpen(false);
            navigate("/login");
          }}
        >
          {isLoading ? "Loading ...": "Login"}
        </Button>
      )}
      {isSuccess && user && (
        <UserProfile
          user={user}
          onLogout={handleLogout}
          isLoggingOut={isLoggingOut}
          logoutError={logoutError}
        />
      )}
    </div>
  );
}

export default NavMenu;
