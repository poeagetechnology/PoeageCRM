import React from "react";

interface SignupSuccessProps {
  onContinue: () => void;
}

const SignupSuccess: React.FC<SignupSuccessProps> = ({ onContinue }) => {
  return (
    <div className="space-y-8 text-center">
      {/* Illustration */}
      <div className="flex justify-center p-8">
        <div className="text-center space-y-6">
          <div className="text-7xl">🎉</div>
          <p className="text-xs text-text-secondary uppercase tracking-wider">
            Registration complete
          </p>
        </div>
      </div>

      {/* Message */}
      <div>
        <h1 className="text-4xl font-bold text-text-main mb-4">
          You are successfully registered!
        </h1>
        <p className="text-text-secondary text-lg">
          Your account has been created and is ready to use
        </p>
      </div>

      {/* Continue Button */}
      <button
        onClick={onContinue}
        className="w-full px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold mt-8"
      >
        Go to Dashboard
      </button>
    </div>
  );
};

export default SignupSuccess;
