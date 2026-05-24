import { ModalNames } from "./modal";

export const DashboardCards = [
  {
    title: 'Blogs Management',
    value: 0,
    icon: 'fas fa-blog fa-4x',
    link: '/admin/blogs',
    isModel:  false
  },
  {
    title: 'Users Management',
    value: 1,
    icon: 'fas fa-user-gear fa-4x',
    link: '/admin/users',
    isModel:  false
  },
  {
    title: 'Settings Management',
    value: 2,
    icon: 'fas fa-screwdriver-wrench fa-4x',
    link: '/admin/settings',
    isModel:  false
  }
];


export const SettingCards = [
  {
    title: 'Update Owener Details',
    value: 0,
    icon: 'fas fa-user-secret fa-4x',
    link: '',
    isModel:  true,
    modalName: ModalNames.owner
  }
];
