export type ThemeType = 'prestige' | 'fresh' | 'trust' | 'warm' | 'bold';

export interface ThemeConfig {
  name: string;
  id: ThemeType;
  fonts: {
    heading: string;
    body: string;
  };
  styles: {
    borderRadius: 'sharp' | 'medium' | 'rounded';
    shadow: 'hard' | 'soft' | 'glow';
    button: 'filled' | 'outline' | 'pill';
    heroLayout: 'split' | 'centered' | 'minimal';
  };
}

export const themes: ThemeConfig[] = [
  {
    id: 'prestige',
    name: 'Prestige',
    fonts: { heading: 'font-cormorant', body: 'font-dmsans' },
    styles: { borderRadius: 'sharp', shadow: 'soft', button: 'filled', heroLayout: 'split' },
  },
  {
    id: 'fresh',
    name: 'Fresh',
    fonts: { heading: 'font-nunito', body: 'font-inter' },
    styles: { borderRadius: 'rounded', shadow: 'glow', button: 'pill', heroLayout: 'centered' },
  },
  {
    id: 'trust',
    name: 'Trust',
    fonts: { heading: 'font-merriweather', body: 'font-opensans' },
    styles: { borderRadius: 'medium', shadow: 'hard', button: 'outline', heroLayout: 'minimal' },
  },
  {
    id: 'warm',
    name: 'Warm',
    fonts: { heading: 'font-playfair', body: 'font-lato' },
    styles: { borderRadius: 'medium', shadow: 'soft', button: 'filled', heroLayout: 'centered' },
  },
  {
    id: 'bold',
    name: 'Bold',
    fonts: { heading: 'font-space', body: 'font-inter' },
    styles: { borderRadius: 'sharp', shadow: 'hard', button: 'filled', heroLayout: 'split' },
  },
];
