import { ChatLayout } from '@/components/chat-layout';
import { cookies } from 'next/headers';

export default function Home() {
  const layout = cookies().get("react-resizable-panels:layout");
  const defaultLayout = layout ? JSON.parse(layout.value) : undefined;
  
  return (
    <main className="h-screen w-full">
      <ChatLayout defaultLayout={defaultLayout} />
    </main>
  );
}
