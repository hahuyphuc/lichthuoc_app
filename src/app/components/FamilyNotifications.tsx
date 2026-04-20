import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, MessageCircle, Bell, CheckCircle, User, Send } from 'lucide-react';

interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  phone: string;
  notificationsEnabled: boolean;
  avatar?: string;
}

interface Notification {
  id: string;
  type: 'medication' | 'health' | 'alert';
  message: string;
  time: string;
  sent: boolean;
}

export function FamilyNotifications() {
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([
    {
      id: '1',
      name: 'Nguyễn Văn An',
      relation: 'Con trai',
      phone: '0912 345 678',
      notificationsEnabled: true,
    },
    {
      id: '2',
      name: 'Nguyễn Thị Bình',
      relation: 'Con gái',
      phone: '0987 654 321',
      notificationsEnabled: true,
    },
    {
      id: '3',
      name: 'Trần Văn Cường',
      relation: 'Cháu',
      phone: '0901 234 567',
      notificationsEnabled: false,
    },
  ]);

  const [notifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'medication',
      message: 'Đã uống thuốc Metformin 500mg lúc 08:00',
      time: '08:05',
      sent: true,
    },
    {
      id: '2',
      type: 'alert',
      message: 'Nhắc nhở: Chưa uống thuốc Amlodipine 5mg',
      time: '12:15',
      sent: true,
    },
    {
      id: '3',
      type: 'health',
      message: 'Huyết áp: 127/82 mmHg - Bình thường',
      time: '07:30',
      sent: true,
    },
  ]);

  const toggleNotifications = (id: string) => {
    setFamilyMembers(prev =>
      prev.map(member =>
        member.id === id
          ? { ...member, notificationsEnabled: !member.notificationsEnabled }
          : member
      )
    );
  };

  const sendEmergencyAlert = () => {
    alert('Đã gửi tin nhắn khẩn cấp đến tất cả người thân!');
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Người thân</h1>
        <p className="text-gray-500 text-lg">Kết nối với gia đình</p>
      </div>

      {/* Emergency Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={sendEmergencyAlert}
        className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl p-6 shadow-lg shadow-red-200 mb-6"
      >
        <div className="flex items-center justify-center gap-3">
          <Bell className="w-8 h-8" />
          <span className="text-2xl">Gọi khẩn cấp</span>
        </div>
      </motion.button>

      {/* Family Members */}
      <div className="mb-8">
        <h2 className="text-xl mb-4 text-gray-700">Danh sách người thân</h2>
        <div className="space-y-3">
          {familyMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl p-5 border-2 border-gray-100"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                    <User className="w-7 h-7 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl mb-1">{member.name}</h3>
                    <p className="text-gray-600 mb-1">{member.relation}</p>
                    <p className="text-gray-500">{member.phone}</p>
                  </div>
                </div>

                <button
                  onClick={() => toggleNotifications(member.id)}
                  className={`p-2 rounded-xl transition-colors ${
                    member.notificationsEnabled
                      ? 'bg-green-100 text-green-600'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  <Bell className="w-6 h-6" />
                </button>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl">
                  <Phone className="w-5 h-5" />
                  <span className="text-base">Gọi điện</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-600 text-white rounded-xl">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-base">Nhắn tin</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Notifications */}
      <div>
        <h2 className="text-xl mb-4 text-gray-700">Thông báo đã gửi</h2>
        <div className="space-y-3">
          {notifications.map((notification) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-5 border-2 border-gray-100"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  notification.type === 'medication'
                    ? 'bg-blue-100'
                    : notification.type === 'health'
                    ? 'bg-green-100'
                    : 'bg-red-100'
                }`}>
                  {notification.type === 'medication' ? (
                    <CheckCircle className={`w-6 h-6 ${
                      notification.type === 'medication' ? 'text-blue-600' : ''
                    }`} />
                  ) : notification.type === 'health' ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : (
                    <Bell className="w-6 h-6 text-red-600" />
                  )}
                </div>

                <div className="flex-1">
                  <p className="text-lg mb-2">{notification.message}</p>
                  <div className="flex items-center gap-2 text-gray-500">
                    <span className="text-sm">{notification.time}</span>
                    {notification.sent && (
                      <>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Send className="w-4 h-4" />
                          <span className="text-sm">Đã gửi</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Settings Info */}
      <div className="mt-6 bg-blue-50 rounded-2xl p-5 border-2 border-blue-200">
        <h3 className="text-lg mb-2 text-blue-900">Thông tin</h3>
        <p className="text-blue-800 leading-relaxed">
          Người thân sẽ nhận thông báo khi bạn uống thuốc đúng giờ hoặc bỏ lỡ lịch uống thuốc. Bật/tắt thông báo cho từng người bằng biểu tượng chuông.
        </p>
      </div>
    </div>
  );
}
