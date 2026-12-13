import { PROFILE } from '../content/profile';

export function getResumeLink(): { href: string; isExternal: boolean } {
  if (PROFILE.externalResumeUrl && PROFILE.externalResumeUrl.trim().length > 0) {
    return {
      href: PROFILE.externalResumeUrl.trim(),
      isExternal: true,
    };
  }

  const baseUrl = import.meta.env.BASE_URL;
  const cleanPath = PROFILE.localResumePath.replace(/^\/+/, '');
  return {
    href: `${baseUrl}${cleanPath}`,
    isExternal: false,
  };
}
