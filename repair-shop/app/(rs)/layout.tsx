import { Header } from "@/components/Header";
export default function RsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-7xl mx-auto w-full">
      <Header />
      <div className="px-4 py-2">{children}</div>
    </div>
  );
}
