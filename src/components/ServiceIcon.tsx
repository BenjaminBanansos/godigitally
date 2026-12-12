import {
  Palette,
  Code2,
  TrendingUp,
  Share2,
  ShoppingBag,
  Headphones,
} from 'lucide-react';
import type { ServiceItem } from '@/lib/site-data';

const ICON_MAP = {
  palette: Palette,
  code: Code2,
  trending: TrendingUp,
  share: Share2,
  shopping: ShoppingBag,
  headphones: Headphones,
} as const;

export default function ServiceIcon({
  name,
  className = 'h-6 w-6',
}: {
  name: ServiceItem['iconName'];
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
