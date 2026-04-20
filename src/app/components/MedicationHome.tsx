import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, CheckCircle2, Bell, AlertCircle } from 'lucide-react';

interface Medication {
  id: string;
  name: string;
  dosage: string;
  time: string;
  taken: boolean;
  urgent: boolean;
  instructions: string;
}

export function MedicationHome() {
  // 🧠 State
  const [medications, setMedications] = useState<Medication[]>([]);
  const [selectedMed, setSelectedMed] = useState<Medication | null>(null);

  // 📥 Load dữ liệu
  useEffect(() => {
    const data = localStorage.getItem("medications");
    if (data) setMedications(JSON.parse(data));
  }, []);

  // 💾 Lưu dữ liệu
  useEffect(() => {
    localStorage.setItem("medications", JSON.stringify(medications));
  }, [medications]);

  // ✅ Toggle uống thuốc
  const toggleMedication = (id: string) => {
    setMedications(prev =>
      prev.map(med =>
        med.id === id ? { ...med, taken: !med.taken } : med
      )
    );
  };

  // ➕ Thêm thuốc
  const addMedication = () => {
    const name = prompt("Tên thuốc?");
    const dosage = prompt("Liều lượng?");
    const time = prompt("Giờ uống? (VD: 08:00)");
    const instructions = prompt("Hướng dẫn?");

    if (!name || !time) return;

    const newMed: Medication = {
      id: Date.now().toString(),
      name,
      dosage: dosage || "",
      time,
      taken: false,
      urgent: false,
      instructions: instructions || "",
    };

    setMedications([...medications, newMed]);
  };

  // ❌ Xóa thuốc
  const deleteMedication = (id: string) => {
    setMedications(medications.filter(m => m.id !== id));
  };

  const currentTime = new Date().toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <>
      <div className="p-6">
        {/* Header */}
        <div className="mb-4">
          <h1 className="text-3xl mb-2">Lịch uống thuốc</h1>
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-5 h-5" />
            <span className="text-lg">{currentTime}</span>
          </div>
          <p className="text-gray-500 mt-1">Thứ Bảy, 11 tháng 4, 2026</p>
        </div>

        {/* ➕ Nút thêm */}
        <button
          onClick={addMedication}
          className="mb-6 bg-blue-600 text-white px-4 py-2 rounded-xl"
        >
          + Thêm thuốc
        </button>

        {/* Medication List */}
        <div className="space-y-4">
          {medications.map((med) => (
            <motion.div
              key={med.id}
              layout
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedMed(med)}
              className={`bg-white rounded-2xl p-6 shadow-sm border-2 cursor-pointer transition-all ${
                med.taken
                  ? 'border-green-200 bg-green-50/30'
                  : med.urgent
                  ? 'border-red-200 bg-red-50/30'
                  : 'border-gray-100'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl">{med.name}</h3>
                    {med.urgent && !med.taken && (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                      >
                        <Bell className="w-5 h-5 text-red-500" />
                      </motion.div>
                    )}
                  </div>
                  <p className="text-lg text-gray-600">{med.dosage}</p>
                </div>

                <div className="text-right">
                  <div className="text-2xl mb-1">{med.time}</div>
                  {med.taken ? (
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="text-sm">Đã uống</span>
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500">Chưa uống</div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <AlertCircle className="w-4 h-4" />
                <span className="text-base">{med.instructions}</span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMedication(med.id);
                }}
                className={`w-full py-4 rounded-xl transition-all text-lg ${
                  med.taken
                    ? 'bg-gray-200 text-gray-600'
                    : 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                }`}
              >
                {med.taken ? 'Đánh dấu chưa uống' : 'Đánh dấu đã uống'}
              </button>

              {/* ❌ Nút xóa */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteMedication(med.id);
                }}
                className="mt-3 text-red-500 text-sm"
              >
                Xóa
              </button>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-6 bg-white rounded-2xl p-6 border-2 border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-lg text-gray-600">Tiến độ hôm nay</span>
            <span className="text-2xl">
              {medications.filter(m => m.taken).length}/{medications.length}
            </span>
          </div>
          <div className="mt-4 h-3 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${
                  medications.length === 0
                    ? 0
                    : (medications.filter(m => m.taken).length / medications.length) * 100
                }%`,
              }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
            />
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedMed && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setSelectedMed(null)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 z-50 max-w-md mx-auto"
            >
              <h2 className="text-2xl mb-6">{selectedMed.name}</h2>

              <button
                onClick={() => setSelectedMed(null)}
                className="w-full py-4 bg-gray-100 rounded-xl text-lg"
              >
                Đóng
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}