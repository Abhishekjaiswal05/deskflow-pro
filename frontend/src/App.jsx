import { Toaster } from "react-hot-toast";

import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 
    via-slate-900 to-slate-800 text-white px-3 py-4 md:p-6"
    >
      {/* Toasts */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1e293b",
            color: "#fff",
            border: "1px solid #334155",
          },
        }}
      />

      <Dashboard />

    </div>
  );
}

export default App;