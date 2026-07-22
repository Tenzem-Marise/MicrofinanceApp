import MobileNav from "@/components/ui/MobileNav";
import Sidebar from "@/components/ui/Sidebar";
import Image from 'next/image'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const loggedIn = {firstName:'Marise', lastNmae:'Gandhi'};

  return (
   <main className="flex h-screen w-full font-inter">
    <Sidebar user={loggedIn} />

    {/* 2. Main content on the right */}
      <div className="flex size-full flex-col">
        <div className="root-layout">
          {/* Mobile nav will go here later */}
          <Image src="/icons/logo.svg" alt="logo" width={30} height={30}  />
          <div>
            <MobileNav user={loggedIn} />
          </div>
        </div>
        {children}
        </div>
    
   </main>
  );
}
