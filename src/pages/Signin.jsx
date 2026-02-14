import { Link } from "react-router-dom";
import AuthLayout from "../components/signup-login/AuthLayout";
import InputField from "../components/signup-login/InputField";
import PasswordField from "../components/signup-login/PasswordField";
import Button from "../components/home/Button";

export default function Login() {
  return (
    <AuthLayout>
      <h2 className="text-center text-lg mb-8">Sign in</h2>

      <InputField label="Email address" type="email" />
      <PasswordField label="New password" />
      <PasswordField label="Confirm password" />

      <Button className="w-full bg-accentt hover:bg-orange-700 text-white py-2 rounded-md mt-4">
        Sign In
      </Button>

      <div className="text-center text-xs mt-5 space-y-2">
        <p>
          New to FlowPay?{" "}
          <Link to="/signup" className="text-accentt cursor-pointer">
            Sign up
          </Link>
        </p>

        <p className="text-gray-200 cursor-pointer">
          Forgot your password?
        </p>
      </div>
    </AuthLayout>
  );
}
