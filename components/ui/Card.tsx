import { cn } from "@/lib/utils";

interface CardProps {
  children:  React.ReactNode;
  className?: string;
  onClick?:  () => void;
  hoverable?: boolean;
}

export function Card({ children, className, onClick, hoverable = false }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-2xl border border-slate-200 bg-white p-4 shadow-sm",
        hoverable && "cursor-pointer transition hover:border-blue-300 hover:shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
}

// Sub-components for structured card layout
Card.Header = function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mb-3 border-b border-slate-100 pb-3", className)}>{children}</div>;
};

Card.Body = function CardBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("text-slate-700", className)}>{children}</div>;
};

Card.Footer = function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mt-3 border-t border-slate-100 pt-3", className)}>{children}</div>;
};