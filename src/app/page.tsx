import { ChatInterface } from "@/components/ChatInterface";
import { ExternalLink } from "lucide-react";
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      <main className="flex-1 flex flex-col p-4 md:p-6 overflow-hidden">
          <ChatInterface />
      </main>
      <footer className="py-4 px-6 text-center text-sm text-muted-foreground border-t">
        © {new Date().getFullYear()} Chohan Space. For direct inquiries, please{" "}
        <Link href="https://thechohan.space/contact" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline-offset-4 hover:underline">
          contact us<ExternalLink className="inline-block h-3 w-3 ml-1" />
        </Link>.
      </footer>
    </div>
  );
}
