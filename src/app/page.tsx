
import { redirect } from "next/navigation";

export const instant = false;

function Home() {
  return (
    redirect("/home")
  );
}

export default Home;
