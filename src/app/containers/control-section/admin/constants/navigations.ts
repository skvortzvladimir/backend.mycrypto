import type { ResourceOptions } from 'adminjs';

export type NavigationType = {
  name: string,
  icon: string,
};

export const navigations: Record<string, ResourceOptions["navigation"]> = {
  exchangerSectionNavigation: {
    name: 'Обменники',
    icon: 'Archive',
  },
  userSectionNavigation: {
    name: 'Юзеры',
    icon: 'Archive',
  },
};