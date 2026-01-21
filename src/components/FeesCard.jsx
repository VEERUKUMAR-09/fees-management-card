import React from "react";
import { Printer, Edit3, Sparkles, TrendingUp } from "lucide-react";

const FeesCard = ({ data = {} }) => {
  // Default values agar data nahi aaya
  const defaultData = {
    id: 534,
    amount: 2000,
    payment_mode: "Cash",
    total_fee: 20000,
    due_fee: 10000,
    student_name: "Veeru Kumar",
    enrollment_number: "INF1124R082",
    course: "Fullstack",
    class: "REGULAR",
    phone_number: "0000000000",
    fee_submit_date: "16 September 2025",
    user_name: "Deepak",
    remark: "",
  };

  const feeData = { ...defaultData, ...data };
  const paymentProgress = (feeData.amount / feeData.total_fee) * 100;

  return (
    <div className="relative group">
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500 animate-pulse"></div>

      {/* Main Card */}
      <div className="relative bg-white/80 backdrop-blur-xl w-full max-w-2xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden transform transition-all duration-500 hover:scale-[1.02] hover:shadow-purple-500/50">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-400/20 to-indigo-400/20 rounded-full blur-3xl"></div>

        {/* Header with Gradient */}
        <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-6">
          <div className="absolute inset-0 bg-black/10"></div>

          <div className="relative flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="text-yellow-300 animate-pulse" size={16} />
                <p className="text-[10px] tracking-widest text-white/80 uppercase font-bold">
                  Amount Paid
                </p>
              </div>
              <p className="text-5xl font-black text-white tracking-tight drop-shadow-lg">
                ₹{feeData.amount.toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-white/70 font-semibold mt-1">
                of ₹{feeData.total_fee.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button className="group/btn flex items-center gap-1.5 px-3 py-2 text-[10px] tracking-wide font-bold rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white hover:text-purple-600 transition-all duration-300 border border-white/30 hover:scale-110 shadow-lg">
                <Printer
                  size={12}
                  className="group-hover/btn:rotate-12 transition-transform"
                />
                PRINT
              </button>
              <button className="group/btn flex items-center gap-1.5 px-3 py-2 text-[10px] tracking-wide font-bold rounded-xl bg-white text-purple-600 hover:bg-gradient-to-r hover:from-yellow-400 hover:to-orange-400 hover:text-white transition-all duration-300 shadow-lg hover:scale-110 hover:shadow-yellow-400/50">
                <Edit3
                  size={12}
                  className="group-hover/btn:rotate-12 transition-transform"
                />
                UPDATE
              </button>
            </div>
          </div>

          {/* Progress Bar with Animation */}
          <div className="relative mb-3">
            <div className="w-full bg-white/20 backdrop-blur-sm rounded-full h-3 overflow-hidden border border-white/30">
              <div
                className="relative h-3 rounded-full bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 transition-all duration-1000 shadow-lg"
                style={{ width: `${paymentProgress}%` }}
              >
                <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
              </div>
            </div>
            <div className="flex justify-between items-center mt-1">
              <p className="text-[10px] text-white/90 font-bold flex items-center gap-1">
                <TrendingUp size={12} className="animate-bounce" />
                {paymentProgress.toFixed(0)}% Complete
              </p>
              <p className="text-[10px] text-white/90 font-bold">
                {100 - paymentProgress.toFixed(0)}% Remaining
              </p>
            </div>
          </div>

          {/* Meta Tags */}
          <div className="relative flex flex-wrap gap-2">
            <span className="px-3 py-1 text-[9px] tracking-wider font-bold bg-white/20 backdrop-blur-sm text-white rounded-full border border-white/30">
              📅 {feeData.fee_submit_date}
            </span>
            <span className="px-3 py-1 text-[9px] tracking-wider font-bold bg-white/20 backdrop-blur-sm text-white rounded-full border border-white/30">
              🎫 #{feeData.id}
            </span>
            <span className="px-3 py-1 text-[9px] tracking-wider font-bold bg-white/20 backdrop-blur-sm text-white rounded-full border border-white/30">
              💵 {feeData.payment_mode}
            </span>
          </div>
        </div>

        {/* Student Details */}
        <div className="relative p-6 bg-gradient-to-br from-white/50 to-white/30 backdrop-blur-sm">
          <h3 className="text-[10px] tracking-widest uppercase text-purple-600 font-black mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full animate-pulse"></span>
            Student Details
          </h3>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <Info label="Enrollment" value={feeData.enrollment_number} />
            <Info label="Name" value={feeData.student_name} highlight />
            <Info label="Course" value={feeData.course} />
            <Info label="Class" value={feeData.class} />
            <Info label="Phone" value={feeData.phone_number} />
            <Info label="Payment Mode" value={feeData.payment_mode} />
            <Info label="Submitted By" value={feeData.user_name} />
          </div>

          {/* Remark Section */}
          {feeData.remark && (
            <div className="mb-4 p-3 bg-yellow-50/50 backdrop-blur-sm rounded-xl border border-yellow-200/50">
              <p className="text-[9px] tracking-widest uppercase text-yellow-700 font-black mb-1">
                Remark
              </p>
              <p className="text-xs text-yellow-900 font-semibold">
                {feeData.remark}
              </p>
            </div>
          )}

          {/* Financial Summary */}
          <div className="relative bg-gradient-to-br from-white/60 to-white/40 backdrop-blur-xl rounded-2xl p-4 border border-white/40 shadow-xl overflow-hidden group/summary hover:shadow-2xl transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover/summary:opacity-100 transition-opacity duration-300"></div>

            <div className="relative grid grid-cols-3 gap-3 text-center">
              <div className="transform transition-all duration-300 hover:scale-110">
                <p className="text-[9px] text-gray-600 uppercase tracking-wider font-black mb-1">
                  Total
                </p>
                <p className="text-base font-black bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
                  ₹{feeData.total_fee.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="transform transition-all duration-300 hover:scale-110">
                <p className="text-[9px] text-green-600 uppercase tracking-wider font-black mb-1">
                  Paid
                </p>
                <p className="text-base font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  ₹{feeData.amount.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="transform transition-all duration-300 hover:scale-110 relative">
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                <p className="text-[9px] text-red-600 uppercase tracking-wider font-black mb-1">
                  Due
                </p>
                <p className="text-base font-black bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
                  ₹{feeData.due_fee.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600"></div>
      </div>
    </div>
  );
};

const Info = ({ label, value, highlight }) => (
  <div className="group/info transform transition-all duration-300 hover:scale-105">
    <p className="text-[9px] tracking-widest uppercase text-gray-500 font-black mb-1">
      {label}
    </p>
    <p
      className={`${
        highlight
          ? "text-sm font-black tracking-wide bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent uppercase"
          : "text-xs font-bold tracking-wide text-gray-700"
      } group-hover/info:scale-105 transition-transform`}
    >
      {value}
    </p>
  </div>
);

export default FeesCard;
