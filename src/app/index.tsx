import { Redirect } from 'expo-router';
import { useDemoSession } from '@/features/auth/session';
import { destination } from '@/features/auth/session-state';
export default function Index() { const { session } = useDemoSession(); return <Redirect href={destination(session)} />; }
