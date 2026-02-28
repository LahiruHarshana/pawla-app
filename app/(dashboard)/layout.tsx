import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#0F172A]">
            <Sidebar />
            <div className="md:ml-[260px] transition-all duration-300">
                <TopBar />
                <main className="p-4 md:p-6 pb-24 md:pb-6 page-transition">
                    {children}
                </main>
            </div>
        </div>
    );
}
