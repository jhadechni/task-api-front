import React from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center">
                <span className="text-white text-xl">📝</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Notes</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-8 py-12">
          {children}
        </div>
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <p className="text-center text-gray-600 text-sm">
            © 2024 Notes Board built with ❤️ by jhadechni
          </p>
        </div>
      </footer>
    </div>
  );
};
