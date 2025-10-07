import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

export function Card({ children }: CardProps) {
  return (
    <div className="w-64 h-40 bg-blue-500 text-white flex items-center justify-center rounded-lg shadow-lg">
      {children}
    </div>
  );
}

export function AnimationContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center min-h-screen min-w-screen bg-gray-100 ${className}`}
    >
      {children}
    </div>
  );
}
