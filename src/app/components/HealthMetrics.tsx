import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Heart, Droplet, TrendingUp } from 'lucide-react';

type BP = { day: string; systolic: number; diastolic: number };
type Glucose = { day: string; value: number };

export function HealthMetrics() {
  const [bpData, setBpData] = useState<BP[]>([]);
  const [glucoseData, setGlucoseData] = useState<Glucose[]>([]);

  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [glucose, setGlucose] = useState('');
  const [date, setDate] = useState('');

  // LOAD
  useEffect(() => {
    const data = localStorage.getItem('health');
    if (data) {
      const parsed = JSON.parse(data);
      setBpData(parsed.bp || []);
      setGlucoseData(parsed.glucose || []);
    }
  }, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem(
      'health',
      JSON.stringify({ bp: bpData, glucose: glucoseData })
    );
  }, [bpData, glucoseData]);

  // ➕ ADD / UPDATE DATA
  const addData = () => {
    if (!systolic || !diastolic || !glucose) return;

    const day = date
      ? new Date(date).toLocaleDateString('vi-VN', {
          day: '2-digit',
          month: '2-digit',
        })
      : new Date().toLocaleDateString('vi-VN', {
          day: '2-digit',
          month: '2-digit',
        });

    const exists = bpData.find((d) => d.day === day);

    if (exists) {
      // UPDATE
      setBpData(
        bpData.map((d) =>
          d.day === day
            ? { ...d, systolic: +systolic, diastolic: +diastolic }
            : d
        )
      );

      setGlucoseData(
        glucoseData.map((d) =>
          d.day === day ? { ...d, value: +glucose } : d
        )
      );
    } else {
      // ADD
      setBpData([
        ...bpData,
        { day, systolic: +systolic, diastolic: +diastolic },
      ]);

      setGlucoseData([
        ...glucoseData,
        { day, value: +glucose },
      ]);
    }

    setSystolic('');
    setDiastolic('');
    setGlucose('');
    setDate('');
  };

  // 📊 CURRENT
  const latestBP = bpData[bpData.length - 1];
  const latestGlucose = glucoseData[glucoseData.length - 1];

  // 📈 AVERAGE
  const avgBP =
    bpData.length > 0
      ? Math.round(
          bpData.reduce((sum, i) => sum + i.systolic, 0) / bpData.length
        )
      : 0;

  const avgGlucose =
    glucoseData.length > 0
      ? Math.round(
          glucoseData.reduce((sum, i) => sum + i.value, 0) /
            glucoseData.length
        )
      : 0;

  // ⚠️ ALERT
  const isHighBP = latestBP?.systolic > 140;
  const isHighGlucose = latestGlucose?.value > 110;

  // 📆 COUNT DAYS
  const totalDays = bpData.length;

  // 🧠 ADVICE
  const getAdvice = () => {
    if (isHighBP) return 'Huyết áp cao, nên giảm muối và nghỉ ngơi.';
    if (isHighGlucose) return 'Đường huyết cao, hạn chế đồ ngọt.';
    return 'Chỉ số ổn định, tiếp tục duy trì 👍';
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-3xl mb-2">Theo dõi sức khỏe</h1>
        <p className="text-gray-500">
          {totalDays === 0 && "Chưa có dữ liệu"}
          {totalDays === 1 && "Dữ liệu 1 ngày"}
          {totalDays > 1 && `Dữ liệu ${totalDays} ngày qua`}
        </p>
      </div>

      {/* FORM */}
      <div className="bg-white p-4 rounded-2xl mb-6 border">
        <h3 className="mb-3">Nhập dữ liệu</h3>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 w-full mb-2"
        />

        <input
          placeholder="Tâm thu"
          value={systolic}
          onChange={(e) => setSystolic(e.target.value)}
          className="border p-2 w-full mb-2"
        />

        <input
          placeholder="Tâm trương"
          value={diastolic}
          onChange={(e) => setDiastolic(e.target.value)}
          className="border p-2 w-full mb-2"
        />

        <input
          placeholder="Đường huyết"
          value={glucose}
          onChange={(e) => setGlucose(e.target.value)}
          className="border p-2 w-full mb-2"
        />

        <button
          onClick={addData}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          Lưu dữ liệu
        </button>
      </div>

      {/* CURRENT */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className={`p-4 rounded-2xl ${isHighBP ? 'bg-red-100' : 'bg-green-100'}`}>
          <div>Huyết áp</div>
          <div className="text-2xl">
            {latestBP ? `${latestBP.systolic}/${latestBP.diastolic}` : '--'}
          </div>
        </div>

        <div className={`p-4 rounded-2xl ${isHighGlucose ? 'bg-red-100' : 'bg-blue-100'}`}>
          <div>Đường huyết</div>
          <div className="text-2xl">
            {latestGlucose ? latestGlucose.value : '--'}
          </div>
        </div>
      </div>

      {/* CHART BP */}
      <div className="bg-white p-4 rounded-2xl mb-4">
        <h3>Huyết áp</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={bpData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line dataKey="systolic" stroke="#dc2626" />
            <Line dataKey="diastolic" stroke="#2563eb" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* CHART GLUCOSE */}
      <div className="bg-white p-4 rounded-2xl mb-4">
        <h3>Đường huyết</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={glucoseData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line dataKey="value" stroke="#2563eb" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* AVG */}
      <div className="bg-white p-4 rounded-2xl mb-4">
        <p>Trung bình huyết áp: {avgBP}</p>
        <p>Trung bình đường huyết: {avgGlucose}</p>
      </div>

      {/* ADVICE */}
      <div className="bg-green-100 p-4 rounded-2xl">
        <TrendingUp className="inline mr-2" />
        {getAdvice()}
      </div>
    </div>
  );
}