'use client';

const buttonVariants = {
  primary: 'bg-blue-500 text-white font-medium rounded px-4 py-2 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer',
  secondary: 'bg-gray-200 text-gray-800 font-medium rounded px-4 py-2 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 cursor-pointer',
  tertiary: 'bg-yellow-500 text-yellow-900 font-medium rounded px-4 py-2 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 cursor-pointer',
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'tertiary';
}

const Button = ({ children, ...props }: ButtonProps) => {
  return (
    <button
        {...props}
        className={buttonVariants[props.variant || 'primary']}
    >
      {children}
    </button>
  );
}

export default Button;