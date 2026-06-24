export interface User {
  id: number;
  userUUId: string;
  userUniqueId: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  bio: string;
  qrCodeSecret: string;
  qrCodeImageUri: string;
  qrCodeImage: string;
  imageUrl: string;
  roleName: string;
  permissions: string;
  usingMfa: string;
  isEnabled: string;
  accountNonExpired: string;
  accountNonLocked: string;
  loginAttempts: string;
  lastLogin: string;
  createdAt: string;
  updatedAt: string;
  access_token?: string;
  refresh_token?: string;
}


