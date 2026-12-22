import Dashboard from "@/lib/components/Profile";

export const metadata = { title: "My profile", robots: { index: false } };

export default function ProfilePage() {
  return <main className="wrap reading max-w-3xl"><Dashboard/></main>;
}
