import type { ComponentType } from 'react';
import { DiAws, DiVisualstudio } from 'react-icons/di';
import { FaSlack } from 'react-icons/fa6';
import {
  LuClock,
  LuFlaskConical,
  LuGitBranch,
  LuServer,
  LuSparkles,
  LuTerminal,
} from 'react-icons/lu';
import {
  SiAngular,
  SiBootstrap,
  SiClaudecode,
  SiCss,
  SiCursor,
  SiExpo,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiJsonwebtokens,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import type { TechIconKey } from '../../content/types';
import { cx } from '../../utils/classNames';
import styles from './TechIcon.module.css';

interface TechMeta {
  Icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  brandColor: string;
}

const TECH_ICON_MAP: Record<TechIconKey, TechMeta> = {
  nodejs: { Icon: SiNodedotjs, brandColor: '#339933' },
  express: { Icon: SiExpress, brandColor: 'var(--color-brand-invert)' },
  rest: { Icon: LuServer, brandColor: 'var(--color-accent)' },
  jwt: { Icon: SiJsonwebtokens, brandColor: '#d63aff' },
  cron: { Icon: LuClock, brandColor: '#556dff' },
  awsS3: { Icon: DiAws, brandColor: '#ff9900' },
  react: { Icon: SiReact, brandColor: '#0ea5e9' },
  reactNative: { Icon: SiReact, brandColor: '#38bdf8' },
  angular: { Icon: SiAngular, brandColor: '#dd0031' },
  typescript: { Icon: SiTypescript, brandColor: '#3178c6' },
  javascript: { Icon: SiJavascript, brandColor: '#eab308' },
  html5: { Icon: SiHtml5, brandColor: '#e34f26' },
  css3: { Icon: SiCss, brandColor: '#1572b6' },
  tailwind: { Icon: SiTailwindcss, brandColor: '#06b6d4' },
  bootstrap: { Icon: SiBootstrap, brandColor: '#7952b3' },
  expo: { Icon: SiExpo, brandColor: 'var(--color-brand-invert)' },
  mongodb: { Icon: SiMongodb, brandColor: '#47a248' },
  git: { Icon: SiGit, brandColor: '#f05032' },
  github: { Icon: SiGithub, brandColor: 'var(--color-brand-invert)' },
  cicd: { Icon: LuGitBranch, brandColor: '#556dff' },
  testing: { Icon: LuFlaskConical, brandColor: '#10b981' },
  jira: { Icon: SiJira, brandColor: '#0052cc' },
  slack: { Icon: FaSlack, brandColor: '#e01e5a' },
  vscode: { Icon: DiVisualstudio, brandColor: '#007acc' },
  cursor: { Icon: SiCursor, brandColor: 'var(--color-brand-invert)' },
  claude: { Icon: SiClaudecode, brandColor: '#d97757' },
  codex: { Icon: LuTerminal, brandColor: '#10a37f' },
  antigravity: { Icon: LuSparkles, brandColor: 'var(--color-accent)' },
};

interface TechIconProps {
  iconKey: TechIconKey;
  monochrome?: boolean;
  size?: 'sm' | 'md';
}

export function TechIcon({ iconKey, monochrome = false, size = 'sm' }: TechIconProps) {
  const { Icon, brandColor } = TECH_ICON_MAP[iconKey];

  return (
    <span
      className={cx(
        styles.wrapper,
        size === 'md' ? styles.md : styles.sm,
        monochrome && styles.monochrome,
      )}
      style={monochrome ? undefined : { color: brandColor }}
      aria-hidden={true}
    >
      <Icon className={styles.svg} aria-hidden={true} />
    </span>
  );
}
