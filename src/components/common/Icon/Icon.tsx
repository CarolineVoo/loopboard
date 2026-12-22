import HomeIcon from "../../../assets/icons/home.svg?react";
import SettingsIcon from "../../../assets/icons/settings.svg?react";
import StatsIcon from "../../../assets/icons/stats.svg?react";
import NavIcon from "../../../assets/icons/nav.svg?react";
import UploadIcon from "../../../assets/icons/upload.svg?react";
import ImageIcon from "../../../assets/icons/image.svg?react";
import QuestionIcon from "../../../assets/icons/question.svg?react";
import FileIcon from "../../../assets/icons/file.svg?react";
import CrossIcon from "../../../assets/icons/cross.svg?react";
import SaveIcon from "../../../assets/icons/save.svg?react";
import DateIcon from "../../../assets/icons/date.svg?react";
import TimeIcon from "../../../assets/icons/time.svg?react";
import DeleteIcon from "../../../assets/icons/delete.svg?react";
import UsersIcon from "../../../assets/icons/users.svg?react";
import DesktopIcon from "../../../assets/icons/desktop.svg?react";
import "./Icon.css";

const icons = {
  home: HomeIcon,
  settings: SettingsIcon,
  stats: StatsIcon,
  nav: NavIcon,
  upload: UploadIcon,
  image: ImageIcon,
  question: QuestionIcon,
  file: FileIcon,
  cross: CrossIcon,
  save: SaveIcon,
  date: DateIcon,
  time: TimeIcon,
  delete: DeleteIcon,
  users: UsersIcon,
  desktop: DesktopIcon
}

export type IconName = keyof typeof icons;
export type IconColor = "primary" | "muted" | "inverse" | "inherit";

type IconProps = {
  name: IconName;
  size?: number;
  color?: IconColor;
  className?: string;
};

function Icon({
  name,
  size = 24,
  color = "primary",
  className = ""
}: IconProps) {
  const SvgIcon = icons[name];

  if(!SvgIcon) {
    console.warn(`Icon "${name}" not found.`)
    return;
  }

  return(
    <SvgIcon
      width={size}
      height={size}
      className={`icon-color-${color} ${className}`.trim()}
    />
  )

}

export default Icon;
