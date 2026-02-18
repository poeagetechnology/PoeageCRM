import React, { useState } from "react";
import {
  PhoneVerification,
  AboutYourself,
  AboutCompany,
  InviteTeamMembers,
  SignupSuccess,
} from "../components/Auth";

type SignupStep =
  | "phone-verification"
  | "about-yourself"
  | "about-company"
  | "invite-team"
  | "success";

interface SignupData {
  email: string;
  password: string;
  phone: string;
  code: string;
  serviceUse: string;
  description: string;
  question: string;
  companyName: string;
  businessDirection: string;
  teamSize: string;
  teamMembers: string[];
}

interface SignUpProps {
  onSignupComplete: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ onSignupComplete }) => {
  const [currentStep, setCurrentStep] =
    useState<SignupStep>("phone-verification");
  const [signupData, setSignupData] = useState<Partial<SignupData>>({});

  const handlePhoneVerificationNext = (data: {
    email: string;
    password: string;
    phone: string;
    code: string;
  }) => {
    setSignupData({ ...signupData, ...data });
    setCurrentStep("about-yourself");
  };

  const handleAboutYourselfNext = (data: {
    serviceUse: string;
    description: string;
    question: string;
  }) => {
    setSignupData({ ...signupData, ...data });
    setCurrentStep("about-company");
  };

  const handleAboutCompanyNext = (data: {
    companyName: string;
    businessDirection: string;
    teamSize: string;
  }) => {
    setSignupData({ ...signupData, ...data });
    setCurrentStep("invite-team");
  };

  const handleInviteTeamNext = (data: { teamMembers: string[] }) => {
    setSignupData({ ...signupData, ...data });
    setCurrentStep("success");
  };

  const handleContinueClick = () => {
    // Save signup data if needed
    console.log("Signup complete with data:", signupData);
    onSignupComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-6">
      <div className="flex gap-12 max-w-6xl w-full">
        {/* Left Side - Illustration */}
        <div className="hidden lg:flex flex-1 items-center justify-center">
          <div className="text-center space-y-6">
            <div className="w-80 h-80 bg-gradient-to-br from-primary/10 to-primary/20 rounded-3xl shadow-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">📝</div>
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-text-main">
                    Create Account
                  </p>
                  <p className="text-sm text-text-secondary">
                    Join thousands of users
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 max-w-md">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            {/* Progress Indicator */}
            <div className="flex items-center justify-between mb-8">
              {[
                "phone-verification",
                "about-yourself",
                "about-company",
                "invite-team",
                "success",
              ].map((step, index) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                      currentStep === step ||
                      index <
                        [
                          "phone-verification",
                          "about-yourself",
                          "about-company",
                          "invite-team",
                          "success",
                        ].indexOf(currentStep)
                        ? "bg-primary text-white"
                        : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {index + 1}
                  </div>
                  {index < 4 && (
                    <div
                      className={`w-8 h-1 mx-2 transition-all ${
                        index <
                        [
                          "phone-verification",
                          "about-yourself",
                          "about-company",
                          "invite-team",
                          "success",
                        ].indexOf(currentStep)
                          ? "bg-primary"
                          : "bg-gray-200"
                      }`}
                    ></div>
                  )}
                </div>
              ))}
            </div>

            {/* Forms */}
            {currentStep === "phone-verification" && (
              <PhoneVerification onNext={handlePhoneVerificationNext} />
            )}

            {currentStep === "about-yourself" && (
              <AboutYourself onNext={handleAboutYourselfNext} />
            )}

            {currentStep === "about-company" && (
              <AboutCompany onNext={handleAboutCompanyNext} />
            )}

            {currentStep === "invite-team" && (
              <InviteTeamMembers onNext={handleInviteTeamNext} />
            )}

            {currentStep === "success" && (
              <SignupSuccess onContinue={handleContinueClick} />
            )}
          </div>

          {/* Sign In Link */}
          {currentStep !== "success" && (
            <p className="text-center text-text-secondary mt-6">
              Already have an account?{" "}
              <a
                href="#"
                className="text-primary font-semibold hover:text-primary/80"
              >
                Sign In
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignUp;
