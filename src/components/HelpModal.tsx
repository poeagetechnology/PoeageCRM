import { X } from 'lucide-react';

interface HelpModalProps {
  onClose: () => void;
}

const HelpModal = ({ onClose }: HelpModalProps) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 relative animate-in fade-in zoom-in duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <h2 className="text-xl font-bold text-text-main mb-6">Need some Help?</h2>

        {/* Illustration */}
        <div className="flex justify-center mb-6">
          <div className="relative w-64 h-48">
            {/* Simple illustration using CSS */}
            <div className="absolute top-8 left-12 w-16 h-20 bg-gray-400 rounded-t-full"></div>
            <div className="absolute top-20 left-8 w-24 h-16 bg-gray-300 rounded-lg"></div>
            <div className="absolute top-16 right-12 w-32 h-24 bg-gray-700 rounded-lg"></div>
            <div className="absolute top-20 right-16 w-2 h-2 bg-white rounded-full"></div>
            <div className="absolute bottom-12 left-8 w-12 h-16 bg-gray-200 rounded"></div>
            <div className="absolute bottom-12 left-4 w-4 h-12 bg-gray-300"></div>
            <div className="absolute bottom-16 right-8 w-16 h-1 bg-gray-300"></div>
            <div className="absolute bottom-20 right-12 w-12 h-1 bg-gray-300"></div>
            <div className="absolute bottom-24 right-16 w-8 h-1 bg-gray-300"></div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-text-secondary text-center mb-6">
          Describe your question and our specialists will answer you within 24 hours.
        </p>

        {/* Form */}
        <form className="space-y-4">
          {/* Request Subject */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Request Subject
            </label>
            <select className="w-full px-4 py-3 rounded-lg border border-border text-sm text-text-main focus:outline-none focus:border-primary transition-colors bg-white">
              <option>Technical difficulties</option>
              <option>Billing question</option>
              <option>Feature request</option>
              <option>General inquiry</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Description
            </label>
            <textarea
              placeholder="Add some description of the request"
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-border text-sm text-text-main placeholder:text-text-secondary focus:outline-none focus:border-primary transition-colors resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-primary text-white rounded-lg text-sm font-semibold hover:shadow-lg hover:-translate-y-px transition-all"
          >
            Send Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default HelpModal;
