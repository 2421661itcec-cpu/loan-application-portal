type CardProps = {
    title: string;
    subtitle?: string;
    children: React.ReactNode;
  };
  
  function Card({ title, subtitle, children }: CardProps) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-8">
  
        <h2 className="text-4xl font-bold text-slate-900">
          {title}
        </h2>
  
        {subtitle && (
          <p className="text-gray-500 mt-2 mb-8">
            {subtitle}
          </p>
        )}
  
        {children}
  
      </div>
    );
  }
  
  export default Card;