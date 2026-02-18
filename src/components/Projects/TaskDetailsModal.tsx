import { X, Edit2, FileText, Download } from 'lucide-react';
import { useState } from 'react';

interface Attachment {
  id: string;
  name: string;
  type: string;
  uploadedDate: string;
  thumbnail?: string;
}

interface TaskDetailsModalProps {
  taskName: string;
  taskId: string;
  description: string;
  onClose: () => void;
  onTimeTrackingClick?: () => void;
}

const TaskDetailsModal = ({
  taskName,
  taskId,
  description,
  onClose,
  onTimeTrackingClick
}: TaskDetailsModalProps) => {
  const [activeTab, setActiveTab] = useState<'details' | 'attachments'>('details');

  // Mock attachments
  const mockAttachments: Attachment[] = [
    {
      id: 'att1',
      name: 'site-screening.png',
      type: 'image',
      uploadedDate: 'Sep 15, 2020 | 12:32 AM',
      thumbnail: '🖼️'
    },
    {
      id: 'att2',
      name: 'wireframes.png',
      type: 'image',
      uploadedDate: 'Sep 15, 2020 | 12:32 AM',
      thumbnail: '📐'
    },
    {
      id: 'att3',
      name: 'feedback.txt',
      type: 'document',
      uploadedDate: 'Sep 15, 2020 | 12:32 AM',
      thumbnail: '📄'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-bg-sidebar rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-lg">
        {/* Header */}
        <div className="flex items-start justify-between p-8 border-b border-border sticky top-0 bg-bg-sidebar">
          <div>
            <div className="text-sm text-text-secondary mb-2">{taskId}</div>
            <h2 className="text-2xl font-bold text-text-main">{taskName}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border px-8">
          <button
            onClick={() => setActiveTab('details')}
            className={`px-4 py-4 font-medium text-sm transition border-b-2 ${
              activeTab === 'details'
                ? 'text-primary border-primary'
                : 'text-text-secondary border-transparent hover:text-text-main'
            }`}
          >
            Task Details
          </button>
          <button
            onClick={() => setActiveTab('attachments')}
            className={`px-4 py-4 font-medium text-sm transition border-b-2 ${
              activeTab === 'attachments'
                ? 'text-primary border-primary'
                : 'text-text-secondary border-transparent hover:text-text-main'
            }`}
          >
            Task Attachments ({mockAttachments.length})
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          {activeTab === 'details' && (
            <div className="grid grid-cols-3 gap-8">
              {/* Left Column - Description */}
              <div className="col-span-2 space-y-6">
                <div>
                  <h3 className="font-semibold text-text-main mb-2">Task Description</h3>
                  <p className="text-text-secondary leading-relaxed">{description}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg font-medium text-text-secondary hover:bg-gray-50 transition">
                    <Edit2 className="w-4 h-4" />
                    Edit Task
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg font-medium text-text-secondary hover:bg-gray-50 transition">
                    <FileText className="w-4 h-4" />
                    Add Note
                  </button>
                </div>
              </div>

              {/* Right Column - Task Info */}
              <div className="bg-gray-50 rounded-xl p-6 h-fit space-y-6">
                <h3 className="font-semibold text-text-main">Task Info</h3>

                <div>
                  <p className="text-xs text-text-secondary mb-2">Reporter</p>
                  <p className="text-sm font-medium text-text-main">Evan Yates</p>
                </div>

                <div>
                  <p className="text-xs text-text-secondary mb-2">Assigned</p>
                  <p className="text-sm font-medium text-text-main">Blake Silva</p>
                </div>

                <div>
                  <p className="text-xs text-text-secondary mb-2">Priority</p>
                  <div className="flex items-center gap-1 text-sm font-medium text-text-main">
                    <span>↑</span> Medium
                  </div>
                </div>

                <div>
                  <p className="text-xs text-text-secondary mb-2">Time tracking</p>
                  <button
                    onClick={onTimeTrackingClick}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    1d 3h 25m logged
                  </button>
                  <p className="text-xs text-text-secondary mt-1">Original Estimate 3d 8h</p>
                </div>

                <div>
                  <p className="text-xs text-text-secondary mb-2">Dead Line</p>
                  <p className="text-sm font-medium text-text-main">Feb 23, 2020</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'attachments' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockAttachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="border-2 border-dashed border-border rounded-lg p-6 hover:bg-gray-50 transition cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="text-3xl">{attachment.thumbnail}</div>
                      <button className="p-2 hover:bg-gray-200 rounded-lg transition">
                        <Download className="w-4 h-4 text-text-secondary" />
                      </button>
                    </div>
                    <h4 className="font-medium text-text-main text-sm mb-1">{attachment.name}</h4>
                    <p className="text-xs text-text-secondary">{attachment.uploadedDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Activity */}
          {activeTab === 'details' && (
            <div className="mt-8 pt-8 border-t border-border">
              <h3 className="font-semibold text-text-main mb-4">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-linear-to-r from-orange-400 to-orange-600 flex items-center justify-center text-white shrink-0">
                    O
                  </div>
                  <div>
                    <p className="font-medium text-text-main">Oscar Holloway</p>
                    <p className="text-sm text-text-secondary">UI/UX Designer</p>
                    <p className="text-sm text-text-secondary mt-1">Updated the status of Mind Map task to in-progress</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-linear-to-r from-pink-400 to-pink-600 flex items-center justify-center text-white shrink-0">
                    E
                  </div>
                  <div>
                    <p className="font-medium text-text-main">Emily Tyler</p>
                    <p className="text-sm text-text-secondary">Copywriter</p>
                    <p className="text-sm text-text-secondary mt-1">Attached files to Mind Map task</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetailsModal;
