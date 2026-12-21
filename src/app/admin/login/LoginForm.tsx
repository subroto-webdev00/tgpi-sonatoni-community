"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ADMIN_HOME_PATH,
  loginAdmin,
  type AdminLoginFailure,
} from "@/lib/auth/admin-auth";
import {
  AlertCircleIcon,
  EyeOffIcon,
  LockIcon,
  SpinnerIcon,
  UserIcon,
} from "@/components/admin/auth-icons";
import { Button } from "@/components/ui/button";
import { EyeIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

type FieldErrors = { username?: string; password?: string };

const FAILURE_MESSAGES: Record<AdminLoginFailure, string> = {
  invalid_credentials: "Wrong email or password. Please try again.",
  rate_limited: "Too many attempts. Please wait a few minutes and try again.",
  server_error: "Sign-in is currently unavailable. Please try again later.",
  network_error: "Network error. Please check your connection and try again.",
};

function validate(username: string, password: string): FieldErrors {
  const errors: FieldErrors = {};
      const u = username.trim();
    if (!u) errors.username = "Email is required.";
  if (!password) errors.password = "Password is required.";
  return errors;
}

const labelClass = "mb-1.5 block text-sm font-medium text-foreground";
const iconLeft =
  "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-lg text-primary-400";

function inputClass(hasError: boolean, paddingRight: string) {
  return cn(
    "block h-12 w-full rounded-control border bg-surface pl-11 text-base text-foreground shadow-soft transition placeholder:text-muted/60 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:bg-primary-50",
    paddingRight,
    hasError
      ? "border-red-500 focus:border-red-500 focus:ring-red-100"
      : "border-border hover:border-primary-300 focus:border-primary-500 focus:ring-primary-100",
  );
}

export default function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleBlur(field: keyof FieldErrors) {
    const all = validate(username, password);
    setErrors((prev) => ({ ...prev, [field]: all[field] }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    setFormError(null);
    const fieldErrors = validate(username, password);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setLoading(true);
    const result = await loginAdmin({ username: username.trim(), password });

    if (result.ok) {
      router.replace(ADMIN_HOME_PATH);
      router.refresh();
      return; // keep the loading state while navigating
    }

    setPassword(""); // never keep a rejected password in the form
    setFormError(FAILURE_MESSAGES[result.reason]);
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
      {formError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-control border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircleIcon className="mt-0.5 size-4.5 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      {/* Username */}
      <div>
        <label htmlFor="admin-username" className={labelClass}>
          Email
        </label>
        <div className="relative">
          <span className={iconLeft}>
            <UserIcon />
          </span>
          <input
            id="admin-username"
            name="username"
            type="email"
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="Enter your email"
            value={username}
            disabled={loading}
            onChange={(e) => {
              setUsername(e.target.value);
              if (errors.username) setErrors((p) => ({ ...p, username: undefined }));
            }}
            onBlur={() => handleBlur("username")}
            aria-invalid={!!errors.username}
            aria-describedby={errors.username ? "admin-username-error" : undefined}
            className={inputClass(!!errors.username, "pr-4")}
          />
        </div>
        {errors.username && (
          <p id="admin-username-error" className="mt-1.5 text-sm text-red-600">
            {errors.username}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <label htmlFor="admin-password" className={labelClass}>
          Password
        </label>
        <div className="relative">
          <span className={iconLeft}>
            <LockIcon />
          </span>
          <input
            id="admin-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            disabled={loading}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
            }}
            onBlur={() => handleBlur("password")}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "admin-password-error" : undefined}
            className={inputClass(!!errors.password, "pr-12")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            disabled={loading}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-control text-lg text-primary-400 transition-colors hover:text-primary-700 disabled:pointer-events-none"
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </div>
        {errors.password && (
          <p id="admin-password-error" className="mt-1.5 text-sm text-red-600">
            {errors.password}
          </p>
        )}
      </div>

      {/*
        "Remember me" is intentionally omitted: it depends on the session
        strategy (long-lived vs. short-lived cookie) that is not decided yet.
        Add it once the backend supports it.
      */}

      <Button
        type="submit"
        size="md"
        fullWidth
        disabled={loading}
        className="h-12 shadow-card"
      >
        {loading && <SpinnerIcon className="size-4" />}
        {loading ? "Signing in…" : "Sign In"}
      </Button>
    </form>
  );
}
