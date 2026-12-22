import type { IconName } from "../Icon/Icon";
import Icon from "../Icon/Icon";
import "./Button.css";

interface ButtonProps {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
  icon?: IconName
  className?: string;
}
function Button({
  children,
  type = "button",
  onClick,
  disabled = false,
  variant = "primary",
  icon,
  className = "",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${className}`}
    >
      {icon && <Icon name={icon} size={16} color="inherit" />}
      {children}
    </button>
  );
}

export default Button;
