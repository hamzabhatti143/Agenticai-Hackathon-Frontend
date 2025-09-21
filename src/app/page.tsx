import ChatUI from "@/components/ChatUI";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="w-full flex justify-around gap-4 rounded-xl bg-gradient-to-r from-[#001f3f] via-[#0047ab] to-[#001f3f] p-6">
      <Sidebar />
      <ChatUI />
    </div>
  );
}
