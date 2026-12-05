import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

function Home() {
  return (
    redirect('/login')
  );
}

export default Home;
