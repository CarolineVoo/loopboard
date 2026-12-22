import "./RadioCard.css";
import Icon, { type IconName } from "../Icon/Icon";

interface RadioCardProps {
  title: string;
  description: string;
  icon?: IconName;
  name: string;
  // value: string;
  checked?: boolean;
  disabled?: boolean;
  iconClassName?: string;
  // onChange: (value: string) => void;
}

function RadioCard({
  title,
  description,
  icon,
  name,
  checked = false,
  disabled = false,
  iconClassName,
}: RadioCardProps) {
  return (
    <label className="radio-card">
      <input type="radio" name={name} disabled={disabled} />
      {icon && (
        <div className="icon">
          <Icon name={icon} size={32} className={iconClassName} />
        </div>
      )}
      <div className="content">
        <p className="title">{title}</p>
        <p className="description">{description}</p>
      </div>
      <span className="indicator" aria-hidden="true" />
    </label>
  );
}

export default RadioCard;
