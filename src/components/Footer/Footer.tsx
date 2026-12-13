import { LuArrowUp, LuDownload } from 'react-icons/lu';
import { PROFILE } from '../../content/profile';
import { getResumeLink } from '../../utils/resumeUrl';
import { cx } from '../../utils/classNames';
import styles from './Footer.module.css';

export function Footer() {
  const resume = getResumeLink();

  return (
    <footer className={styles.footer}>
      <div className={cx('container', styles.inner)}>
        <p className={styles.copyright}>
          {PROFILE.name} &middot; {PROFILE.roleLine} &middot; {PROFILE.location}
        </p>

        <div className={styles.links}>
          <a
            href={resume.href}
            className={styles.link}
            download={resume.isExternal ? undefined : 'Ganga_Gopi_Resume.pdf'}
            target={resume.isExternal ? '_blank' : undefined}
            rel={resume.isExternal ? 'noopener noreferrer' : undefined}
          >
            <LuDownload className={styles.icon} aria-hidden="true" />
            <span>Download resume</span>
          </a>

          <a href="#top" className={styles.link}>
            <LuArrowUp className={styles.icon} aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
