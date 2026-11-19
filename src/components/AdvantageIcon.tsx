import {
  Award,
  BookOpen,
  Compass,
  Heart,
  Layers,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';

interface AdvantageIconProps {
  iconKey: string;
  className?: string;
}

export function AdvantageIcon({ iconKey, className = 'w-5 h-5' }: AdvantageIconProps) {
  switch (iconKey) {
    case 'book-open':
      return <BookOpen className={className} strokeWidth={1.75} />;
    case 'compass':
      return <Compass className={className} strokeWidth={1.75} />;
    case 'heart':
      return <Heart className={className} strokeWidth={1.75} />;
    case 'sun':
      return <Sun className={className} strokeWidth={1.75} />;
    case 'layers':
      return <Layers className={className} strokeWidth={1.75} />;
    case 'shield-check':
      return <ShieldCheck className={className} strokeWidth={1.75} />;
    case 'award':
      return <Award className={className} strokeWidth={1.75} />;
    case 'users':
      return <Users className={className} strokeWidth={1.75} />;
    default:
      return <Sparkles className={className} strokeWidth={1.75} />;
  }
}
