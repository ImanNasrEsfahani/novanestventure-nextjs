import Profile from '@/components/profile/Profile';


export default function Page({ params }) {

  const { lang } = params;

  return (
    <Profile slug={slug} />
  );
}
