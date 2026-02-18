import { Edit2, MapPin, Calendar } from "lucide-react";

const ProfileInfo = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 space-y-6 sticky top-8">
      {/* Profile Header */}
      <div className="flex flex-col items-center gap-3 pb-6 border-b border-border">
        <div className="relative">
          <img
            src="https://i.pravatar.cc/150?u=evan"
            alt="Evan Yates"
            className="w-24 h-24 rounded-full object-cover"
          />
          <button className="absolute bottom-0 right-0 bg-white p-2 rounded-lg border border-border shadow-sm hover:shadow-md transition-shadow">
            <Edit2 size={16} className="text-primary" />
          </button>
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-text-main">Evan Yates</h2>
          <p className="text-sm text-text-secondary">UI/UX Designer</p>
        </div>
      </div>

      {/* Main Info Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-text-main">Main info</h3>

        <div>
          <label className="text-xs font-semibold text-text-secondary uppercase block mb-2">
            Position
          </label>
          <p className="text-sm text-text-main">UI/UX Designer</p>
        </div>

        <div>
          <label className="text-xs font-semibold text-text-secondary uppercase block mb-2">
            Company
          </label>
          <p className="text-sm text-text-main">Cadabra</p>
        </div>

        <div>
          <label className="text-xs font-semibold text-text-secondary uppercase block mb-2">
            Location
          </label>
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-text-secondary" />
            <p className="text-sm text-text-main">NYC, New York, USA</p>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-text-secondary uppercase block mb-2">
            Birthday Date
          </label>
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-text-secondary" />
            <p className="text-sm text-text-main">May 19, 1996</p>
          </div>
        </div>
      </div>

      {/* Contact Info Section */}
      <div className="pt-6 border-t border-border space-y-4">
        <h3 className="text-sm font-semibold text-text-main">Contact Info</h3>

        <div>
          <label className="text-xs font-semibold text-text-secondary uppercase block mb-2">
            Email
          </label>
          <p className="text-sm text-text-main">evanyates@gmail.com</p>
        </div>

        <div>
          <label className="text-xs font-semibold text-text-secondary uppercase block mb-2">
            Mobile Number
          </label>
          <p className="text-sm text-text-main">+1 675 346 23 10</p>
        </div>

        <div>
          <label className="text-xs font-semibold text-text-secondary uppercase block mb-2">
            Skype
          </label>
          <p className="text-sm text-text-main">Evan 2256</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileInfo;
