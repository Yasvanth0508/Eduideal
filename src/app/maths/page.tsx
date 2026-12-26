import { redirect } from "next/navigation";
import { HOME } from "@/maths/chapters/relations-and-functions";

/** There is one chapter so far. */
export default function MathsPage() {
  redirect(HOME);
}
