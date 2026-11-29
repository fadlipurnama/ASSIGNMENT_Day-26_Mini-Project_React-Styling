import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import LoginForm from "@/components/organisms/LoginForm";
import { CURRENT_PROFILE_QUERY_KEY } from "@/hooks/useCurrentProfile";
import {
  getAuthErrorMessage,
  loginWithEmail,
} from "@/services/auth-service";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const [serverError, setServerError] = useState("");

  async function handleLogin(credentials) {
    setServerError("");

    try {
      await loginWithEmail(credentials);
      await queryClient.invalidateQueries({
        queryKey: CURRENT_PROFILE_QUERY_KEY,
      });
      navigate("/", { replace: true });
    } catch (error) {
      setServerError(
        getAuthErrorMessage(
          error,
          "We couldn't sign you in. Check your email and password.",
        ),
      );
    }
  }

  return (
    <LoginForm
      onSubmit={handleLogin}
      serverError={serverError}
      notice={location.state?.notice}
    />
  );
}

export default LoginPage;
