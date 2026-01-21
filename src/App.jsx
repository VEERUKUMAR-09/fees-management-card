import FeesCard from "./components/FeesCard";

function App() {
  const myData = {
    id: 534,
    amount: 2000,
    payment_mode: "Cash",
    total_fee: 20000,
    due_fee: 10000,
    student_name: "veeru kumar",
    enrollment_number: "INF1124R082",
    course: "fullstack",
    class: "REGULAR",
    phone_number: "0000000000",
    fee_submit_date: "16 September 2025",
    user_name: "Deepak",
    remark: "",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-6">
      <FeesCard data={myData} />
    </div>
  );
}

export default App;
