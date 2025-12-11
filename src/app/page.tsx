import { redirect } from 'next/navigation';

export default function Home() {
  // Redirects the base route to the login page
  redirect('/login');
}