import Icon from "../Icon/Icon";
import "./PageHeader.css";

interface PageHeaderProps {
  title: string;
  iconType: "desktop" | "settings" | "stats";
  ingress?: string;
}

function PageHeader({ title, iconType, ingress }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="icon">
        <Icon name={iconType} size={35} />
      </div>
      <span className="title">
        <h1>{title}</h1>
        {ingress && <p className="ingress">{ingress}</p>}
      </span>
    </div>
  );
}

export default PageHeader;
