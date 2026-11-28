import "./globals.css";

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
        <body
            className="relative min-h-screen bg-[#080b12] text-slate-100 antialiased"
        >
        {/* AURORA */}
        <div className="bg-aurora pointer-events-none"></div>

        {/* CONTEÚDO */}
        <div className="relative z-10">
            {children}
        </div>
        </body>
        </html>
    );
}