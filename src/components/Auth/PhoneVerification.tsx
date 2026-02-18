import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PhoneVerificationProps {
  onNext: (data: {
    email: string;
    password: string;
    phone: string;
    code: string;
  }) => void;
}

const PhoneVerification: React.FC<PhoneVerificationProps> = ({ onNext }) => {
  const [countryCode, setCountryCode] = useState("+1");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState(["", "", "", ""]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleCodeChange = (index: number, value: string) => {
    if (/^\d?$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join("");
    if (fullCode.length === 4) {
      onNext({
        email,
        password,
        phone: `${countryCode} ${phone}`,
        code: fullCode,
      });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-main mb-2">
          Valid your phone
        </h1>
        <p className="text-text-secondary">
          Enter the verification code sent to your phone
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Mobile Number */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Mobile Number
          </label>
          <div className="flex gap-3">
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="px-4 py-3 border border-border rounded-lg bg-white text-text-main focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="+1">+1</option>
              <option value="+44">+44</option>
              <option value="+91">+91</option>
              <option value="+86">+86</option>
            </select>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="345 567-23-56"
              className="flex-1 px-4 py-3 border border-border rounded-lg text-text-main placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        {/* Verification Code */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-4">
            Code from SMS
          </label>
          <div className="flex gap-3">
            {code.map((digit, index) => (
              <input
                key={index}
                type="text"
                value={digit}
                onChange={(e) => handleCodeChange(index, e.target.value)}
                maxLength={1}
                className="w-16 h-16 px-4 py-2 border border-border rounded-lg text-center text-2xl font-semibold text-text-main focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            ))}
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="youremail@gmail.com"
            className="w-full px-4 py-3 border border-border rounded-lg text-text-main placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Create Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-border rounded-lg text-text-main placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-main"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={code.join("").length !== 4}
          className="w-full mt-8 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-semibold"
        >
          Continue
        </button>
      </form>
    </div>
  );
};

export default PhoneVerification;
