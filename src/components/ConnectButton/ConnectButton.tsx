import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { LuMessageCircle, LuX } from 'react-icons/lu';
import { PROFILE } from '../../content/profile';
import { useScrollStop } from '../../hooks/useScrollStop';
import { ContactIcon } from '../ContactIcon/ContactIcon';
import { cx } from '../../utils/classNames';
import styles from './ConnectButton.module.css';

const QUICK_CONTACT_IDS = new Set(['email', 'whatsapp', 'phone', 'linkedin', 'github']);

export function ConnectButton() {
  const isScrolling = useScrollStop(300, 0);
  const [isOpen, setIsOpen] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const quickContacts = PROFILE.contacts.filter((contact) => QUICK_CONTACT_IDS.has(contact.id));
  const isHidden = isScrolling && !isOpen && !isFocusedWithin;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className={cx(styles.root, isHidden && styles.hidden)}
      onFocusCapture={() => {
        setIsFocusedWithin(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocusedWithin(false);
        }
      }}
    >
      <AnimatePresence>
        {isOpen && (
          <m.div
            id="connect-popover"
            className={styles.popover}
            role="group"
            aria-label="Quick contact channels"
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {quickContacts.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.isExternal ? '_blank' : undefined}
                rel={item.isExternal ? 'noopener noreferrer' : undefined}
                className={styles.channelBtn}
                aria-label={`${item.label}: ${item.value}`}
                title={`${item.label}: ${item.value}`}
                onClick={() => {
                  setIsOpen(false);
                }}
              >
                <ContactIcon id={item.id} className={styles.channelIcon} />
              </a>
            ))}
          </m.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-controls="connect-popover"
        onClick={() => {
          setIsOpen((prev) => !prev);
        }}
      >
        {isOpen ? (
          <LuX className={styles.triggerIcon} aria-hidden="true" />
        ) : (
          <LuMessageCircle className={styles.triggerIcon} aria-hidden="true" />
        )}
        <span>{isOpen ? 'Close' : "Let's connect"}</span>
      </button>
    </div>
  );
}
