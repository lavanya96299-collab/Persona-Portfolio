import {
  Coffee,
  Database,
  Code2,
  Palette,
  Braces,
  Leaf,
} from 'lucide-react';

export default function SkillIcon({ id }) {
  switch (id) {
    case 'java':
      return <Coffee size={24} aria-hidden="true" />;
    case 'sql':
      return <Database size={24} aria-hidden="true" />;
    case 'html':
      return <Code2 size={24} aria-hidden="true" />;
    case 'css':
      return <Palette size={24} aria-hidden="true" />;
    case 'javascript':
      return <Braces size={24} aria-hidden="true" />;
    case 'mongodb':
      return <Leaf size={24} aria-hidden="true" />;
    default:
      return <Code2 size={24} aria-hidden="true" />;
  }
}
