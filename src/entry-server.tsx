import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { PROFILE } from './content/profile';
import { SKILL_CATEGORIES } from './content/skills';

export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

export function getSeoMetadata() {
  return {
    title: PROFILE.seoTitle,
    description: PROFILE.seoDescription,
    name: PROFILE.name,
    roleLine: PROFILE.roleLine,
    location: PROFILE.location,
    email: PROFILE.contacts.find((contact) => contact.id === 'email')?.value,
    sameAs: PROFILE.sameAs,
    skills: SKILL_CATEGORIES.flatMap((category) => category.skills.map((skill) => skill.name)),
  };
}
