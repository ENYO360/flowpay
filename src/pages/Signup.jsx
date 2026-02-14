import { Link } from "react-router-dom";
import AuthLayout from "../components/signup-login/AuthLayout";
import InputField from "../components/signup-login/InputField";
import PasswordField from "../components/signup-login/PasswordField";
import SelectField from "../components/signup-login/SelectField";
import Button from "../components/home/Button";

export default function Signup() {
    return (
        <AuthLayout>
            <h2 className="text-center text-[20px] mb-6 tracking-wide">
                CREATE YOUR ACCOUNT
            </h2>

            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
                <InputField label="First name" />
                <InputField label="Last name" />
            </div>

            <InputField label="Brand name" />
            <InputField label="Email address" type="email" />

            <SelectField label="Country">
                <option>Nigeria</option>
                <option>United States</option>
            </SelectField>

            {/* Phone */}
            <div className="mb-5">
                <label className="block text-[18px] mb-2">Phone number</label>
                <div className="flex gap-2">
                    <select className="bg-[#D9D9D9] text-black rounded-md px-3 py-2 w-24">
                        <option>+234</option>
                    </select>
                    <input
                        className="flex-1 min-w-0 bg-[#D9D9D9] text-black rounded-md px-3 py-2" />
                </div>
            </div>

            <PasswordField label="New password" />
            <PasswordField label="Confirm password" />

            {/* Radio */}
            <div className="mb-5 text-sm">
                <p className="mb-3">What stage is your brand?</p>

                <label className="flex items-start gap-2 mb-2">
                    <input type="radio" name="stage" />
                    <span>
                        Start up phase
                        <p className="text-xs text-gray-400">
                            My brand is less than 6 months old
                        </p>
                    </span>
                </label>

                <label className="flex items-start gap-2">
                    <input type="radio" name="stage" />
                    <span>Already in the market for more than 6 months</span>
                </label>
            </div>

            {/* Terms */}
            <div className="flex items-center gap-2 mb-6 text-xs">
                <input type="checkbox" />
                <span>
                    Agree to <span className="text-accentt">terms & condition</span>
                </span>
            </div>

            <Button className="w-full bg-accentt hover:bg-orange-600 text-white py-2 rounded-md">
                Create my account
            </Button>

            <p className="text-center text-xs mt-4">
                Do you have an account already?{" "}
                <Link to="/login" className="text-accentt cursor-pointer">
                    Sign in
                </Link>
            </p>

            <p className="text-left text-[12px] mt-6 text-gray-200">
                To fully understand more about how FlowPay works read more about our{" "}
                <span className="text-accentt">privacy policy.</span>
            </p>
        </AuthLayout>
    );
}
