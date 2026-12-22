import HomeIcon from "../../../assets/icons/home.svg?react";
import HomeLightIcon from "../../../assets/icons/home--light.svg?react";
import HomeDarkIcon from "../../../assets/icons/home--dark.svg?react";
import SettingsIcon from "../../../assets/icons/settings.svg?react";
import SettingsLightIcon from "../../../assets/icons/settings--light.svg?react";
import SettingsDarkIcon from "../../../assets/icons/settings--dark.svg?react";
import StatsIcon from "../../../assets/icons/stats.svg?react";
import StatsLightIcon from "../../../assets/icons/stats--light.svg?react";
import StatsDarkIcon from "../../../assets/icons/stats--dark.svg?react";
import NavIcon from "../../../assets/icons/nav.svg?react";
import UploadIcon from "../../../assets/icons/upload.svg?react";
import ImageIcon from "../../../assets/icons/image.svg?react";
import QuestionIcon from "../../../assets/icons/question.svg?react";
import FileIcon from "../../../assets/icons/file.svg?react";
import FileDarkIcon from "../../../assets/icons/file--dark.svg?react";
import CrossDarkIcon from "../../../assets/icons/cross--dark.svg?react";
import SaveLightIcon from "../../../assets/icons/save--light.svg?react";
import DateDarkIcon from "../../../assets/icons/date--dark.svg?react";
import TimeDarkIcon from "../../../assets/icons/time--dark.svg?react";
import DeleteDarkIcon from "../../../assets/icons/delete--dark.svg?react";
import UsersDarkIcon from "../../../assets/icons/users--dark.svg?react";
import DesktopIcon from "../../../assets/icons/desktop.svg?react";
import DesktopLightIcon from "../../../assets/icons/desktop--light.svg?react";
import DesktopDarkIcon from "../../../assets/icons/desktop--dark.svg?react";

const icons = {
  home: HomeIcon,
  homeLight: HomeLightIcon,
  homeDark: HomeDarkIcon,
  settings: SettingsIcon,
  settingsLight: SettingsLightIcon,
  settingsDark: SettingsDarkIcon,
  stats: StatsIcon,
  statsLight: StatsLightIcon,
  statsDark: StatsDarkIcon,
  nav: NavIcon,
  upload: UploadIcon,
  image: ImageIcon,
  question: QuestionIcon,
  file: FileIcon,
  fileDark: FileDarkIcon,
  crossDark: CrossDarkIcon,
  saveLight: SaveLightIcon,
  dateDark: DateDarkIcon,
  timeDark: TimeDarkIcon,
  deleteDark: DeleteDarkIcon,
  usersDark: UsersDarkIcon,
  desktop: DesktopIcon,
  desktopLight: DesktopLightIcon,
  desktopDark: DesktopDarkIcon
}

export type IconName = keyof typeof icons;

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
};

function Icon({
  name,
  size = 24,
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
      className={className}
    />
  )

}

export default Icon;