import TerminalInterface from "@/components/terminal/terminal-interface";

export default function TerminalPage() {
  return (
    <div className="flex h-[calc(100vh-10rem)] flex-col gap-6">
      <h1 className="text-3xl font-bold tracking-tight">Remote Terminal</h1>
      <TerminalInterface />
    </div>
  );
}
