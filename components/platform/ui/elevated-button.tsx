import React from 'react';

interface ElevatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  color: string;
  icon?: React.ReactNode;
}

export const ElevatedButton = ({ 
  children, 
  color, 
  icon, 
  className = '', 
  ...props 
}: ElevatedButtonProps) => {
  
  const dynamicStyle = {
    '--btn-color': color,
    '--btn-hover': `color-mix(in srgb, ${color} 92%, black)`,
    '--btn-shadow': `color-mix(in srgb, ${color} 85%, black)`,
  } as React.CSSProperties;

  return (
    <button
      style={dynamicStyle}
      className={`
        flex items-center justify-center gap-2 
        px-4 py-2 
        text-white font-bold text-xs uppercase tracking-wider
        rounded-xl
        transition-all duration-200 cursor-pointer
        transform hover:-translate-y-[1px]
        border-none outline-none
        
        /* Colores dinámicos */
        bg-[var(--btn-color)]
        hover:bg-[var(--btn-hover)]
        
        /* Efecto de elevación (sombra sólida) */
        shadow-[0_4px_0_0_var(--btn-shadow)]
        hover:shadow-[0_2px_0_0_var(--btn-shadow)]
        active:shadow-none
        active:translate-y-[2px]
        
        brightness-100 hover:brightness-100
        
        ${className}
      `.trim()}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
};