import { X, Calendar, Clock } from 'lucide-react';
import { useState } from 'react';

interface TimeTrackingModalProps {
  onClose: () => void;
}

const TimeTrackingModal = ({ onClose }: TimeTrackingModalProps) => {
  const [date, setDate] = useState('Dec 20, 2020');
  const [time, setTime] = useState('2:00 PM');
  const [description, setDescription] = useState('');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-bg-sidebar rounded-2xl max-w-lg w-full shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-8 border-b border-border">
          <h2 className="text-xl font-bold text-text-main">Time Tracking</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Illustration */}
          <div className="flex justify-center mb-6">
            <div className="relative w-48 h-40 flex items-center justify-center">
              <div className="text-6xl">⏱️</div>
              <div className="absolute top-0 right-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">
                ✓
              </div>
            </div>
          </div>

          {/* Time Summary */}
          <div className="text-center">
            <div className="text-3xl font-bold text-text-main mb-1">1d 3h 25m logged</div>
            <div className="text-sm text-text-secondary">Original Estimate 3d 8h</div>
          </div>

          {/* Time Spent */}
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-text-secondary mb-2">Time spent</p>
            <p className="text-lg font-semibold text-text-main">1w 4d 6h 40m</p>
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-main mb-2">Date</label>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-text-secondary" />
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-main mb-2">Time</label>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-text-secondary" />
                <input
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Work Description */}
          <div>
            <label className="block text-sm font-medium text-text-main mb-2">Work Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add some description of the task"
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary resize-none"
              rows={4}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-border rounded-lg font-medium text-text-secondary hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition"
            >
              Add Time
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeTrackingModal;
