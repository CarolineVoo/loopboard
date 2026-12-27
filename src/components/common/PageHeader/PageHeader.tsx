import Button from "../Button/Button";
import Icon, { type IconName } from "../Icon/Icon";
import "./PageHeader.css";

interface PageHeaderProps {
  title: string;
  iconType: "home" | "desktop" | "settings" | "stats";
  ingress?: string;
  buttonText?: string;
  buttonIcon?: IconName;
  onClick?: () => void;
}

function PageHeader({
  title,
  iconType,
  ingress,
  buttonText,
  buttonIcon,
  onClick,
}: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="icon">
        <Icon name={iconType} size={35} />
      </div>
      <span className="title">
        <h1>{title}</h1>
        {ingress && <p className="ingress">{ingress}</p>}
      </span>

      {buttonText && (
        <Button onClick={onClick} className="btn-page-header">
          {buttonIcon && <Icon name={buttonIcon} size={18} color="inverse" />}
          {buttonText}
        </Button>
      )}
    </div>
  );
}

export default PageHeader;
