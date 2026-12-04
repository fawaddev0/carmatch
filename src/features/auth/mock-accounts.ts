import type { ContactDetails, DemoIdentity, UserRole } from './session-state';

export type MockAccount = { identity: DemoIdentity & { id: string }; role: UserRole; details: ContactDetails; label: string };

export const mockAccounts: MockAccount[] = [
  { identity: { id: 'alex', fullName: 'Alex Carter', email: 'alex@example.com' }, role: 'seller', details: { phone: '+923001110001', address: 'Lahore', city: 'Lahore' }, label: 'Continue with Alex S' },
  { identity: { id: 'williams', fullName: 'Williams Khan', email: 'williams@example.com' }, role: 'buyer', details: { phone: '+923001110003', address: 'Lahore' }, label: 'Continue with Williams B' },
];
