import "./Icon.css";
import IconCheckmark from "../../../assets/icons/checkmark.svg?react";
import IconCross from "../../../assets/icons/cross.svg?react";
import IconDate from "../../../assets/icons/date.svg?react";
import IconDelete from "../../../assets/icons/delete.svg?react";
import IconDesktop from "../../../assets/icons/desktop.svg?react";
import IconEye from "../../../assets/icons/eye.svg?react";
import IconFile from "../../../assets/icons/file.svg?react";
import IconFinger from "../../../assets/icons/finger.svg?react";
import IconFullMode from "../../../assets/icons/full-mode.svg?react";
import IconHome from "../../../assets/icons/home.svg?react";
import IconImage from "../../../assets/icons/image.svg?react";
import IconImageMountain from "../../../assets/icons/image-mountain.svg?react";
import IconLoop from "../../../assets/icons/loop.svg?react";
import IconNav from "../../../assets/icons/nav.svg?react";
import IconPlay from "../../../assets/icons/play.svg?react";
import IconQuestion from "../../../assets/icons/question.svg?react";
import IconSave from "../../../assets/icons/save.svg?react";
import IconSettings from "../../../assets/icons/settings.svg?react";
import IconStats from "../../../assets/icons/stats.svg?react";
import IconStreaming from "../../../assets/icons/streaming.svg?react";
import IconTime from "../../../assets/icons/time.svg?react";
import IconUpload from "../../../assets/icons/upload.svg?react";
import IconUsers from "../../../assets/icons/users.svg?react";
import IconArrowRight from "../../../assets/icons/arrow-right.svg?react";
import IconArrowLeft from "../../../assets/icons/arrow-left.svg?react";

const icons = {
  checkmark: IconCheckmark,
  cross: IconCross,
  date: IconDate,
  delete: IconDelete,
  desktop: IconDesktop,
  eye: IconEye,
  file: IconFile,
  finger: IconFinger,
  fullMode: IconFullMode,
  home: IconHome,
  image: IconImage,
  imageMountain: IconImageMountain,
  loop: IconLoop,
  nav: IconNav,
  play: IconPlay,
  question: IconQuestion,
  save: IconSave,
  settings: IconSettings,
  stats: IconStats,
  streaming: IconStreaming,
  time: IconTime,
  upload: IconUpload,
  users: IconUsers,
  arrowRight: IconArrowRight,
  arrowLeft: IconArrowLeft
};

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
  className = "",
}: IconProps) {
  const SvgIcon = icons[name];

  if (!SvgIcon) {
    console.warn(`Icon "${name}" not found.`);
    return null;
  }

  return (
    <SvgIcon
      width={size}
      height={size}
      className={`icon-color-${color} ${className}`.trim()}
    />
  );
}

export default Icon;
