import { redirect } from "next/navigation";

export const metadata = {
  title: "Digital Check-in | Numa",
  description: "Your check-in was successful.",
};

export default function HomePage() {
  redirect("/oci-complete");
}
