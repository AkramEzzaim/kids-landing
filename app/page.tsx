import { redirect } from "next/navigation";

// Site entry. The homepage is not built yet, so send visitors to the first
// real page. Replace this with the homepage when it exists.
export default function Home() {
  redirect("/adults/speaking-club");
}
