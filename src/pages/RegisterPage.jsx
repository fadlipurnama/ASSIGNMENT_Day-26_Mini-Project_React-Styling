import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import RegisterForm from "@/components/organisms/RegisterForm";
import { CURRENT_PROFILE_QUERY_KEY } from "@/hooks/useCurrentProfile";
import {
  getAuthErrorMessage,
  registerWithEmail,
} from "@/services/auth-service";

function RegisterPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [serverError, setServerError] = useState("");

  async function handleRegister(account) {
    setServerError("");

    try {
      await registerWithEmail(account);
      await queryClient.invalidateQueries({
        queryKey: CURRENT_PROFILE_QUERY_KEY,
      });
      if (queryClient.getQueryData(CURRENT_PROFILE_QUERY_KEY)) {
        navigate("/", { replace: true });
        return;
      }

      navigate("/login", {
        replace: true,
        state: { notice: "Your account has been created. You can sign in now." },
      });
    } catch (error) {
      setServerError(
        getAuthErrorMessage(
          error,
          "We couldn't create your account. Please try again.",
        ),
      );
    }
  }

  return <RegisterForm onSubmit={handleRegister} serverError={serverError} />;
}

export default RegisterPage;
