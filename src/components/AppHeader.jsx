import Button from "@/components/Button";

export default function AppHeader({ userName, onLogout }) {
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <span className="font-display text-lg font-bold">Resume Builder</span>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-muted sm:inline">{userName}</span>
          <Button variant="outline" onClick={onLogout} className="px-4 py-2 text-sm">
            Log out
          </Button>
        </div>
      </div>
    </header>
  );
}